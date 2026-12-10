
package com.example.demo;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.demo.Modal.User;
import com.example.demo.Repository.UserRepository;

@SpringBootApplication
public class DemoApplication {

    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }

    @Bean
    CommandLineRunner createWarden(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {
            if (userRepository.findByUsername("warden1").isEmpty()) {

                User user = new User();
                user.setName("Warden");
                user.setUsername("warden1");
                user.setPassword(passwordEncoder.encode("test123"));
                user.setRole("WARDEN");

                userRepository.save(user);

                System.out.println("Warden account created successfully!");
            } else {
                System.out.println("Warden account already exists.");
            }
        };
    }
}
