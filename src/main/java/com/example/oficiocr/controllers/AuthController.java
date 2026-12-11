
package com.example.oficiocr.controllers;

import com.example.oficiocr.dto.LoginRequestDTO;
import com.example.oficiocr.dto.LoginResponseDTO;
import com.example.oficiocr.dto.RegisterRequestDTO;
import com.example.oficiocr.service.AuthServices;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;


@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthServices authServices;

    @PostMapping("/login")
    public LoginResponseDTO login(
            @RequestBody LoginRequestDTO loginRequestDTO
    ) {
        return authServices.login(loginRequestDTO);
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public void register(@RequestBody RegisterRequestDTO request) {
        authServices.registrar(request);
    }

    // Endpoint temporal para pruebas locales
    @PutMapping("/cambiar-password-prueba/{usuarioId}")
    public ResponseEntity<Void> cambiarPasswordPrueba(
            @PathVariable Long usuarioId,
            @RequestBody Map<String, String> request
    ) {
        authServices.cambiarPasswordPrueba(
                usuarioId,
                request.get("password")
        );

        return ResponseEntity.noContent().build();
    }
}

    private final AuthServices authServices;

    @PostMapping("/login")
    public LoginResponseDTO login(@RequestBody LoginRequestDTO loginRequestDTO) {return authServices.login(loginRequestDTO);}
    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public void register(@RequestBody RegisterRequestDTO request) {authServices.registrar(request);}
}
