package com.example.oficiocr.message;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/mensajes")
public class MensajeController {

    private final MensajeService mensajeService;

    public MensajeController(MensajeService mensajeService) {
        this.mensajeService = mensajeService;
    }

    @GetMapping("/conversacion/{conversacionId}")
    public List<Mensaje> obtenerPorConversacion(
            @PathVariable Long conversacionId,
            @AuthenticationPrincipal Jwt jwt
    ) {
        Number usuarioId = jwt.getClaim("usuarioId");

        if (usuarioId == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "No se pudo identificar al usuario"
            );
        }

        return mensajeService.obtenerPorConversacion(
                conversacionId,
                usuarioId.longValue()
        );
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Mensaje enviar(
            @RequestBody Mensaje mensaje,
            @AuthenticationPrincipal Jwt jwt
    ) {
        Number usuarioId = jwt.getClaim("usuarioId");

        if (usuarioId == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "No se pudo identificar al usuario"
            );
        }

        return mensajeService.enviar(
                mensaje,
                usuarioId.longValue()
        );
    }
}
