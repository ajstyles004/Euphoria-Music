package com.example.spotifyclone.controller;

import com.example.spotifyclone.service.SpotifyService;
import com.example.spotifyclone.service.YoutubeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.view.RedirectView;

@RestController
@RequestMapping("/api/spotify")
public class SpotifyController {

    @Autowired
    private SpotifyService spotifyService;
    
    @Autowired
    private YoutubeService youtubeService;

    @GetMapping("/search")
    public String search(@RequestParam String q) {
        return spotifyService.search(q);
    }
    
    @GetMapping("/new-releases")
    public String getNewReleases() {
        return spotifyService.getNewReleases();
    }

    @GetMapping("/album/{id}")
    public String getAlbum(@PathVariable String id) {
        return spotifyService.getAlbum(id);
    }
    
    @GetMapping("/stream/{songTitle}/{artistName}")
    public RedirectView getStreamUrl(@PathVariable String songTitle, @PathVariable String artistName) {
        String url = youtubeService.getAudioUrl(songTitle, artistName);
        if (url != null) {
            return new RedirectView(url);
        }
        return new RedirectView("https://www.youtube.com/watch?v=dQw4w9WgXcQ"); // Fallback
    }
}