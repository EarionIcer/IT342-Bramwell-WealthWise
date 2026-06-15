package edu.cit.bramwell.wealthwise.features.auth;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import edu.cit.bramwell.wealthwise.features.shared.exceptions.EmailAlreadyExistsException;
import edu.cit.bramwell.wealthwise.features.shared.exceptions.InvalidCredentialsException;
import edu.cit.bramwell.wealthwise.features.shared.exceptions.UsernameAlreadyExistsException;
import edu.cit.bramwell.wealthwise.features.shared.exceptions.WeakPasswordException;
import edu.cit.bramwell.wealthwise.features.shared.security.JwtUtil;
import edu.cit.bramwell.wealthwise.features.users.UserRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException();
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new UsernameAlreadyExistsException();
        }
        if (request.getPassword().length() < 6) {
            throw new WeakPasswordException();
        }

        User user = User.builder()
                .email(request.getEmail())
                .username(request.getUsername())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .build();

        userRepository.save(user);

        String token = JwtUtil.generateToken(user.getEmail());
        return new AuthResponse(token);
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(InvalidCredentialsException::new);

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new InvalidCredentialsException();
        }

        String token = JwtUtil.generateToken(user.getEmail());
        return new AuthResponse(token);
    }
}
