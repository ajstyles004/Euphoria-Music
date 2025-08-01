package com.example.spotifyclone.service;

import org.springframework.stereotype.Service;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.concurrent.TimeUnit;

@Service
public class YoutubeService {

    public String getAudioUrl(String songTitle, String artistName) {
        try {
            String query = songTitle + " " + artistName;
            ProcessBuilder processBuilder = new ProcessBuilder(
                "yt-dlp",
                "--get-url",
                "--format", "bestaudio",
                "ytsearch1:\"" + query + "\""
            );
            
            processBuilder.redirectErrorStream(true);
            Process process = processBuilder.start();

            BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
            String url = reader.readLine();

            boolean finished = process.waitFor(15, TimeUnit.SECONDS);
            if (!finished) {
                process.destroy();
                throw new RuntimeException("yt-dlp script timed out.");
            }

            return url;
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
}