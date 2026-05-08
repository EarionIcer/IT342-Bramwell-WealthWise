package edu.cit.bramwell.wealthwise.controller;

import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import edu.cit.bramwell.wealthwise.dto.UserProfileResponse;
import edu.cit.bramwell.wealthwise.entity.User;
import edu.cit.bramwell.wealthwise.repository.UserRepository;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {
    private final UserRepository userRepository;

    @GetMapping("/me")
    public ResponseEntity<?> getProfile(@RequestParam String email) {
        Optional<User> userOptional = userRepository.findByEmail(email);

        if (userOptional.isEmpty()) {
            return ResponseEntity.status(404).body("User not found");
        }

        User user = userOptional.get();

        UserProfileResponse response = new UserProfileResponse(
                user.getUserId(),
                user.getEmail(),
                user.getUsername()
        );

        return ResponseEntity.ok(response);
    }
}