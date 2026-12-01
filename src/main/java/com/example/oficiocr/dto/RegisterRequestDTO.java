package com.example.oficiocr.dto;

public record RegisterRequestDTO (
        String nombre,
        String password,
        int rol_id,
        String correo,
        String telefono,
        Boolean activo
) { }
