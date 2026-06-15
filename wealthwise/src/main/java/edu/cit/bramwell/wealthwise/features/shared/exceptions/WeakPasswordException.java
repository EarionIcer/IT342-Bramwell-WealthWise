package edu.cit.bramwell.wealthwise.features.shared.exceptions;

public class WeakPasswordException extends RuntimeException {
    public WeakPasswordException() {
        super("Password too weak. Must be at least 8 characters long and include a mix of letters, numbers, and special characters.");
    }
}
