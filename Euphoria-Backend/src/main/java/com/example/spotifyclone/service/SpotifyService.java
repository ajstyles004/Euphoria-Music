package com.example.spotifyclone.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import com.fasterxml.jackson.databind.JsonNode;

import java.util.Base64;

@Service
public class SpotifyService {

    private final RestTemplate restTemplate;
    private final String clientId;
    private final String clientSecret;
    private String accessToken;

    public SpotifyService(RestTemplate restTemplate, @Value("${spotify.client.id}") String clientId, @Value("${spotify.client.secret}") String clientSecret) {
        this.restTemplate = restTemplate;
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.accessToken = getAccessToken();
    }

    private String getAccessToken() {
        String authUrl = "https://accounts.spotify.com/api/token";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);
        String auth = clientId + ":" + clientSecret;
        headers.set("Authorization", "Basic " + Base64.getEncoder().encodeToString(auth.getBytes()));

        MultiValueMap<String, String> map = new LinkedMultiValueMap<>();
        map.add("grant_type", "client_credentials");

        HttpEntity<MultiValueMap<String, String>> request = new HttpEntity<>(map, headers);
        ResponseEntity<JsonNode> response = restTemplate.postForEntity(authUrl, request, JsonNode.class);

        return response.getBody().get("access_token").asText();
    }

    private HttpHeaders getHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + this.accessToken);
        return headers;
    }

    private String makeApiCall(String url) {
        HttpEntity<String> entity = new HttpEntity<>(getHeaders());
        try {
            return restTemplate.exchange(url, HttpMethod.GET, entity, String.class).getBody();
        } catch (Exception e) {
            // Token might have expired, refresh it and retry once
            this.accessToken = getAccessToken();
            // Create a new entity with the refreshed token
            HttpEntity<String> refreshedEntity = new HttpEntity<>(getHeaders());
            return restTemplate.exchange(url, HttpMethod.GET, refreshedEntity, String.class).getBody();
        }
    }
    
    public String search(String query) {
        String url = "https://api.spotify.com/v1/search?q=" + query + "&type=track,artist,album&limit=10";
        return makeApiCall(url);
    }

    public String getNewReleases() {
        String url = "https://api.spotify.com/v1/browse/new-releases?limit=20";
        return makeApiCall(url);
    }

    public String getAlbum(String albumId) {
        String url = "https://api.spotify.com/v1/albums/" + albumId;
        return makeApiCall(url);
    }
}