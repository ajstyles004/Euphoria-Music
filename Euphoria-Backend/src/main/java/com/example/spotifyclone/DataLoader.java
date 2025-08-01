package com.example.spotifyclone;

import com.example.spotifyclone.model.User;
import com.example.spotifyclone.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        // Create a default user if one doesn't exist
        if (userRepository.count() == 0) {
            User defaultUser = new User();
            defaultUser.setUsername("defaultUser");
            userRepository.save(defaultUser);
            System.out.println("Created default user with ID: 1");
        }
    }
}