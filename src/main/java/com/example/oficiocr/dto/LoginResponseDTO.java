package com.example.oficiocr.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public record LoginResponseDTO(
        @JsonProperty("access_token") String access_token,
        @JsonProperty("refresh_token") String refresh_token,
        @JsonProperty("token_type") String token_type,
        @JsonProperty("expires_in") long expires_in
) {
}
