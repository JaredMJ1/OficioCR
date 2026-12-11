package com.example.oficiocr.controllers;

import com.example.oficiocr.model.Solicitud;
import com.example.oficiocr.service.SolicitudService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/solicitudes")
public class SolicitudController {

    private final SolicitudService solicitudService;

    public SolicitudController(SolicitudService solicitudService) {
        this.solicitudService = solicitudService;
    }

    @GetMapping
    public ResponseEntity<List<Solicitud>> obtenerTodas() {
        return ResponseEntity.ok(solicitudService.obtenerTodas());
    }

    @GetMapping("/activas")
    public ResponseEntity<List<Solicitud>> obtenerActivas() {
        return ResponseEntity.ok(solicitudService.obtenerActivas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Solicitud> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(solicitudService.obtenerPorId(id));
    }

    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<List<Solicitud>> obtenerPorCliente(
            @PathVariable Long clienteId) {
        return ResponseEntity.ok(
                solicitudService.obtenerPorCliente(clienteId));
    }

    @GetMapping("/servicio/{servicioId}")
    public ResponseEntity<List<Solicitud>> obtenerPorServicio(
            @PathVariable Long servicioId) {
        return ResponseEntity.ok(
                solicitudService.obtenerPorServicio(servicioId));
    }

    @GetMapping("/estado/{estadoSolicitudId}")
    public ResponseEntity<List<Solicitud>> obtenerPorEstado(
            @PathVariable Long estadoSolicitudId) {
        return ResponseEntity.ok(
                solicitudService.obtenerPorEstado(estadoSolicitudId));
    }

    @PostMapping
    public ResponseEntity<Solicitud> registrar(
            @RequestBody Solicitud solicitud) {
        Solicitud nueva = solicitudService.registrar(solicitud);
        return ResponseEntity.status(HttpStatus.CREATED).body(nueva);
    }

    @PatchMapping("/{id}/estado")
    public ResponseEntity<Solicitud> actualizarEstado(
            @PathVariable Long id,
            @RequestParam Long estadoSolicitudId) {
        return ResponseEntity.ok(
                solicitudService.actualizarEstado(id, estadoSolicitudId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> desactivar(@PathVariable Long id) {
        solicitudService.desactivar(id);
        return ResponseEntity.noContent().build();

    }
}
