package com.example.oficiocr.controllers;

import com.example.oficiocr.dto.ServicioDTO;
import com.example.oficiocr.mappers.ServicioMapper;
import com.example.oficiocr.model.Servicio;
import com.example.oficiocr.service.ServicioService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/v1/servicios")
@Slf4j
public class ServicioController {

    private final ServicioService servicioService;
    private final ServicioMapper servicioMapper;

    public ServicioController(
            ServicioService servicioService,
            ServicioMapper servicioMapper
    ) {
        this.servicioService = servicioService;
        this.servicioMapper = servicioMapper;
    }

    @GetMapping
    public List<ServicioDTO> findAll() {
        log.info("Iniciando lista de servicios");
        return servicioMapper.toDtoList(servicioService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ServicioDTO> findById(@PathVariable Long id) {
        log.info("Iniciando servicio por id: {}", id);

        return ResponseEntity.of(
                servicioService.findByServicio(id)
                        .map(servicioMapper::toDto)
        );
    }

    @PostMapping
    public ResponseEntity<ServicioDTO> create(
            @RequestBody ServicioDTO servicioDTO
    ) {
        Servicio creado = servicioService.create(
                servicioMapper.toEntity(servicioDTO)
        );

        URI uri = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(creado.getId())
                .toUri();

        return ResponseEntity
                .created(uri)
                .body(servicioMapper.toDto(creado));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ServicioDTO> update(
            @PathVariable Long id,
            @RequestBody ServicioDTO servicioDTO
    ) {
        return ResponseEntity.of(
                servicioService.update(
                        id,
                        servicioMapper.toEntity(servicioDTO)
                ).map(servicioMapper::toDto)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        log.info("Eliminando servicio por id: {}", id);

        return servicioService.delete(id)
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }
}
