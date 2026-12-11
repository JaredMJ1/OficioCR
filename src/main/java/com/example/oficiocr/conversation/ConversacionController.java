
package com.example.oficiocr.conversation;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/conversaciones")
public class ConversacionController {

    private final ConversacionService conversacionService;

    public ConversacionController(
            ConversacionService conversacionService
    ) {
        this.conversacionService = conversacionService;
    }

    @GetMapping
    public List<Conversacion> obtenerActivas(
            @AuthenticationPrincipal Jwt jwt
    ) {
        Number usuarioId = jwt.getClaim("usuarioId");

        if (usuarioId == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "No se pudo identificar al usuario"
            );
        }

        return conversacionService.obtenerPorUsuario(
                usuarioId.longValue()
        );
    }

    @PostMapping
    public Conversacion crear(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam Long trabajadorId
    ) {
        Number usuarioId = jwt.getClaim("usuarioId");

        if (usuarioId == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "No se pudo identificar al usuario"
            );
        }

        return conversacionService.crearConversacion(
                usuarioId.longValue(),
                trabajadorId
        );
    }
}
