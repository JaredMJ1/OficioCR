
package com.example.oficiocr.controllers;

import com.example.oficiocr.model.Usuario;
import com.example.oficiocr.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/usuarios")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioRepository usuarioRepository;

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public List<Map<String, Object>> listarUsuarios() {

        return usuarioRepository.findAll()
                .stream()
                .filter(usuario -> usuario.getRol_id() == 2)
                .filter(usuario -> Boolean.TRUE.equals(usuario.getActivo()))
                .map(usuario -> Map.<String, Object>of(
                        "id", usuario.getId(),
                        "nombre", usuario.getNombre()
                ))
                .toList();
    }
}
