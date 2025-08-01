package com.example.spotifyclone.controller;

import com.example.spotifyclone.model.Playlist;
import com.example.spotifyclone.model.Song;
import com.example.spotifyclone.model.User;
import com.example.spotifyclone.repository.PlaylistRepository;
import com.example.spotifyclone.repository.SongRepository;
import com.example.spotifyclone.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
public class PlaylistController {
    @Autowired private UserRepository userRepository;
    @Autowired private SongRepository songRepository;
    @Autowired private PlaylistRepository playlistRepository;

    // --- Liked Songs Endpoints ---
    @GetMapping("/users/{userId}/liked-songs")
    public ResponseEntity<Set<Song>> getLikedSongs(@PathVariable Long userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(user.getLikedSongs());
    }

    @GetMapping("/users/{userId}/liked/ids")
    public ResponseEntity<Set<Long>> getLikedSongIds(@PathVariable Long userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Set<Long> ids = user.getLikedSongs().stream().map(Song::getId).collect(Collectors.toSet());
        return ResponseEntity.ok(ids);
    }

    @PostMapping("/songs/{songId}/like")
    public ResponseEntity<?> likeSong(@PathVariable Long songId, @RequestParam Long userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Song song = songRepository.findById(songId).orElseThrow(() -> new RuntimeException("Song not found"));
        user.getLikedSongs().add(song);
        userRepository.save(user);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/songs/{songId}/like")
    public ResponseEntity<?> unlikeSong(@PathVariable Long songId, @RequestParam Long userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Song song = songRepository.findById(songId).orElseThrow(() -> new RuntimeException("Song not found"));
        user.getLikedSongs().remove(song);
        userRepository.save(user);
        return ResponseEntity.ok().build();
    }

    // --- Playlist Endpoints ---
    @PostMapping("/playlists")
    public ResponseEntity<Playlist> createPlaylist(@RequestBody Map<String, Object> payload) {
        String name = (String) payload.get("name");
        Long userId = Long.valueOf(payload.get("userId").toString());
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Playlist playlist = new Playlist();
        playlist.setName(name);
        playlist.setUser(user);
        Playlist savedPlaylist = playlistRepository.save(playlist);
        return ResponseEntity.ok(savedPlaylist);
    }

    @GetMapping("/users/{userId}/playlists")
    public ResponseEntity<List<Playlist>> getUserPlaylists(@PathVariable Long userId) {
        return ResponseEntity.ok(playlistRepository.findByUserId(userId));
    }
    
    @GetMapping("/playlists/{playlistId}")
    public ResponseEntity<Playlist> getPlaylistById(@PathVariable Long playlistId) {
        Playlist playlist = playlistRepository.findById(playlistId).orElseThrow(() -> new RuntimeException("Playlist not found"));
        return ResponseEntity.ok(playlist);
    }

    @PostMapping("/playlists/{playlistId}/songs")
    public ResponseEntity<Playlist> addSongToPlaylist(@PathVariable Long playlistId, @RequestBody Map<String, Long> payload) {
        Long songId = payload.get("songId");
        Playlist playlist = playlistRepository.findById(playlistId).orElseThrow(() -> new RuntimeException("Playlist not found"));
        Song song = songRepository.findById(songId).orElseThrow(() -> new RuntimeException("Song not found"));
        if (!playlist.getSongs().contains(song)) {
            playlist.getSongs().add(song);
            playlistRepository.save(playlist);
        }
        return ResponseEntity.ok(playlist);
    }

    // NEW: Endpoint to delete a playlist
    @DeleteMapping("/playlists/{playlistId}")
    public ResponseEntity<?> deletePlaylist(@PathVariable Long playlistId) {
        if (!playlistRepository.existsById(playlistId)) {
            return ResponseEntity.notFound().build();
        }
        playlistRepository.deleteById(playlistId);
        return ResponseEntity.ok().build();
    }
}