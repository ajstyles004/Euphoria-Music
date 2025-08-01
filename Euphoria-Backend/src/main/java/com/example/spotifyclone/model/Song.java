// File: src/main/java/com/example/spotifyclone/model/Song.java

package com.example.spotifyclone.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "songs")
public class Song {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String artist;
    private String album;
    private Long durationSeconds;
    private String source_type;
    private String filePath;

    // Kept your LONGTEXT definition for large album art strings
    @Column(columnDefinition="LONGTEXT")
    private String albumArtUrl;

    // Added the relationship to the User entity for the "Liked Songs" feature
    @ManyToMany(mappedBy = "likedSongs")
    @JsonIgnore // Prevents infinite loops when converting to JSON
    private Set<User> likedByUsers = new HashSet<>();

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getArtist() { return artist; }
    public void setArtist(String artist) { this.artist = artist; }
    public String getAlbum() { return album; }
    public void setAlbum(String album) { this.album = album; }
    public Long getDurationSeconds() { return durationSeconds; }
    public void setDurationSeconds(Long duration) { this.durationSeconds = duration; }
    public String getSource_type() { return source_type; }
    public void setSource_type(String sourceType) { this.source_type = sourceType; }
    public String getFilePath() { return filePath; }
    public void setFilePath(String filePath) { this.filePath = filePath; }
    public String getAlbumArtUrl() { return albumArtUrl; }
    public void setAlbumArtUrl(String albumArtUrl) { this.albumArtUrl = albumArtUrl; }

    // New getters and setters for the likedByUsers relationship
    public Set<User> getLikedByUsers() { return likedByUsers; }
    public void setLikedByUsers(Set<User> likedByUsers) { this.likedByUsers = likedByUsers; }
}