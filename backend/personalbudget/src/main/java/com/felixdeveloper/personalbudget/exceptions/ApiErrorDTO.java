package com.felixdeveloper.personalbudget.exceptions;

import java.time.Instant;

public class ApiErrorDTO {
    private int status;
    private String message;
    private Instant timestamp;

    public ApiErrorDTO() {
        this.timestamp = Instant.now();
    }

    public ApiErrorDTO(int status, String message) {
        this.status = status;
        this.message = message;
        this.timestamp = Instant.now();
    }

    public int getStatus() {
        return status;
    }

    public void setStatus(int status) {
        this.status = status;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Instant getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(Instant timestamp) {
        this.timestamp = timestamp;
    }
}
