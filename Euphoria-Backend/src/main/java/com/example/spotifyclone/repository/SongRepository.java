package com.example.spotifyclone.repository;

import com.example.spotifyclone.model.Song;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SongRepository extends JpaRepository<Song, Long> {
    // JpaRepository provides all basic CRUD operations (save, findById, findAll, etc.)
}
