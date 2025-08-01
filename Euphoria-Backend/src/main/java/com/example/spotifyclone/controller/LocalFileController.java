package com.example.spotifyclone.controller;

import com.example.spotifyclone.model.Song;
import com.example.spotifyclone.repository.SongRepository;
import com.example.spotifyclone.service.FileStorageService;
import org.jaudiotagger.audio.AudioFile;
import org.jaudiotagger.audio.AudioFileIO;
import org.jaudiotagger.tag.FieldKey;
import org.jaudiotagger.tag.Tag;
import org.jaudiotagger.tag.images.Artwork;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Base64;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/local")
public class LocalFileController {

    @Autowired
    private SongRepository songRepository;

    @Autowired
    private FileStorageService fileStorageService;

    @GetMapping("/songs")
    public List<Song> getAllLocalSongs() {
        return songRepository.findAll();
    }
    
    // FIX: Changed return type to ResponseEntity to handle errors gracefully
    @PostMapping("/upload")
    public ResponseEntity<?> uploadSong(@RequestParam("audioFile") MultipartFile file) {
        // FIX: Wrapped the entire logic in a try-catch block for robust error handling
        try {
            String filePathString = fileStorageService.storeFile(file);
            File savedFile = new File(filePathString);
            Song newSong = new Song();
            newSong.setFilePath(filePathString);
            newSong.setSource_type("LOCAL");

            try {
                AudioFile audioFile = AudioFileIO.read(savedFile);
                Tag tag = audioFile.getTag();

                if (tag != null) {
                    newSong.setTitle(tag.getFirst(FieldKey.TITLE) != null && !tag.getFirst(FieldKey.TITLE).isEmpty() ? tag.getFirst(FieldKey.TITLE) : savedFile.getName());
                    newSong.setArtist(tag.getFirst(FieldKey.ARTIST) != null && !tag.getFirst(FieldKey.ARTIST).isEmpty() ? tag.getFirst(FieldKey.ARTIST) : "Unknown Artist");
                    newSong.setAlbum(tag.getFirst(FieldKey.ALBUM) != null && !tag.getFirst(FieldKey.ALBUM).isEmpty() ? tag.getFirst(FieldKey.ALBUM) : "Unknown Album");

                    final Artwork artwork = tag.getFirstArtwork();
                    if (artwork != null) {
                        byte[] imageData = artwork.getBinaryData();
                        String mimeType = artwork.getMimeType();
                        String base64Image = "data:" + mimeType + ";base64," + Base64.getEncoder().encodeToString(imageData);
                        newSong.setAlbumArtUrl(base64Image);
                    }
                } else {
                    // Set defaults if no tags exist
                    newSong.setTitle(savedFile.getName()); // Use filename as a better default
                    newSong.setArtist("Unknown Artist");
                    newSong.setAlbum("Unknown Album");
                }
                newSong.setDurationSeconds((long) audioFile.getAudioHeader().getTrackLength());
            } catch (Exception e) {
                // This catch handles errors during metadata extraction (JAudioTagger)
                // We'll still save the song, but with default values
                System.err.println("Could not read audio metadata. Saving with defaults. Error: " + e.getMessage());
                newSong.setTitle(savedFile.getName());
                newSong.setArtist("Unknown Artist");
                newSong.setAlbum("Unknown Album");
                newSong.setDurationSeconds(0L);
            }

            Song savedSong = songRepository.save(newSong);
            return ResponseEntity.ok(savedSong);

        } catch (Exception e) {
            // This catch handles critical errors, like failing to save the file itself
            System.err.println("Critical error during file upload: " + e.getMessage());
            // Return a structured error message that the frontend can display
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Upload failed: " + e.getMessage()));
        }
    }

    @GetMapping("/stream/{songId}")
    public ResponseEntity<Resource> streamLocalSong(@PathVariable Long songId) {
        Song song = songRepository.findById(songId).orElseThrow(() -> new RuntimeException("Song not found"));
        try {
            Path filePath = Paths.get(song.getFilePath());
            Resource resource = new UrlResource(filePath.toUri());
            if (resource.exists() && resource.isReadable()) {
                // FIX: Correctly determine MIME type for broader compatibility
                String mimeType = Files.probeContentType(filePath);
                if (mimeType == null) {
                    mimeType = "audio/mpeg"; // Fallback for safety
                }
                return ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(mimeType))
                        .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
                        .body(resource);
            } else {
                throw new RuntimeException("Could not read the file.");
            }
        } catch (Exception e) {
            throw new RuntimeException("Error: " + e.getMessage());
        }
    }

    @DeleteMapping("/songs/{songId}")
    public ResponseEntity<?> deleteSong(@PathVariable Long songId) {
        return songRepository.findById(songId).map(song -> {
            try {
                Path filePath = Paths.get(song.getFilePath());
                Files.deleteIfExists(filePath);
                songRepository.delete(song);
                return ResponseEntity.ok().build();
            } catch (Exception e) {
                System.err.println("Error deleting song file: " + e.getMessage());
                return ResponseEntity.status(500).body("Error deleting song file.");
            }
        }).orElse(ResponseEntity.notFound().build());
    }
}