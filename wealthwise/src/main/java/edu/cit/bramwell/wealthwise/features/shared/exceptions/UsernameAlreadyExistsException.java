package edu.cit.bramwell.wealthwise.features.shared.exceptions;

public class UsernameAlreadyExistsException extends RuntimeException {
    public UsernameAlreadyExistsException() {
        super("Username already in use");
    }
}
