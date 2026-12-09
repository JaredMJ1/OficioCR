package com.example.oficiocr.controllers;

import com.example.oficiocr.dto.SolicitudDTO;
import com.example.oficiocr.mappers.SolicitudMapper;
import com.example.oficiocr.model.Solicitud;
import com.example.oficiocr.service.SolicitudService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/v1/solicitudes")
@Slf4j
public class SolicitudController {

    private final SolicitudService solicitudService;
    private final SolicitudMapper solicitudMapper;

    public SolicitudController(
            SolicitudService solicitudService,
            SolicitudMapper solicitudMapper
    ) {
        this.solicitudService = solicitudService;
        this.solicitudMapper = solicitudMapper;
    }

    @GetMapping
    public List<SolicitudDTO> findAll() {
        log.info("Iniciando lista de solicitudes");
        return solicitudMapper.toDtoList(solicitudService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SolicitudDTO> findById(@PathVariable Long id) {
        log.info("Iniciando solicitud por id: {}", id);

        return ResponseEntity.of(
                solicitudService.findBySolicitud(id)
                        .map(solicitudMapper::toDto)
        );
    }

    @PostMapping
    public ResponseEntity<SolicitudDTO> create(
            @RequestBody SolicitudDTO solicitudDTO
    ) {
        Solicitud creada = solicitudService.create(
                solicitudMapper.toEntity(solicitudDTO)
        );

        URI uri = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(creada.getId())
                .toUri();

        return ResponseEntity
                .created(uri)
                .body(solicitudMapper.toDto(creada));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SolicitudDTO> update(
            @PathVariable Long id,
            @RequestBody SolicitudDTO solicitudDTO
    ) {
        return ResponseEntity.of(
                solicitudService.update(
                        id,
                        solicitudMapper.toEntity(solicitudDTO)
                ).map(solicitudMapper::toDto)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        log.info("Eliminando solicitud por id: {}", id);

        return solicitudService.delete(id)
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }
}
