package com.example.oficiocr.service;

import com.example.oficiocr.model.Solicitud;
import com.example.oficiocr.repository.SolicitudRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SolicitudService {

    private final SolicitudRepository solicitudRepository;

    public SolicitudService(SolicitudRepository solicitudRepository) {
        this.solicitudRepository = solicitudRepository;
    }

    public List<Solicitud> obtenerTodas() {
        return solicitudRepository.findAll();
    }

    public List<Solicitud> obtenerActivas() {
        return solicitudRepository.findByActivoTrue();
    }

    public Solicitud obtenerPorId(Long id) {
        return solicitudRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "No se encontró la solicitud con ID: " + id
                        ));
    }

    public List<Solicitud> obtenerPorCliente(Long clienteId) {
        return solicitudRepository
                .findByClienteIdAndActivoTrueOrderByCreadoEnDesc(clienteId);
    }

    public List<Solicitud> obtenerPorServicio(Long servicioId) {
        return solicitudRepository.findByServicioId(servicioId);
    }

    public List<Solicitud> obtenerPorEstado(Long estadoSolicitudId) {
        return solicitudRepository.findByEstadoSolicitudId(estadoSolicitudId);
    }

    @Transactional
    public Solicitud registrar(Solicitud solicitud) {

        if (solicitud.getClienteId() == null ||
                solicitud.getServicioId() == null ||
                solicitud.getEstadoSolicitudId() == null ||
                solicitud.getDescripcion() == null ||
                solicitud.getDescripcion().isBlank() ||
                solicitud.getDireccion() == null ||
                solicitud.getDireccion().isBlank() ||
                solicitud.getFechaSolicitada() == null) {

            throw new IllegalArgumentException(
                    "Todos los campos obligatorios deben completarse"
            );
        }

        solicitud.setActivo(true);

        return solicitudRepository.save(solicitud);
    }

    @Transactional
    public Solicitud actualizarEstado(Long id, Long estadoSolicitudId) {

        if (estadoSolicitudId == null) {
            throw new IllegalArgumentException(
                    "Debe indicar el estado de la solicitud"
            );
        }

        Solicitud solicitud = obtenerPorId(id);
        solicitud.setEstadoSolicitudId(estadoSolicitudId);

        return solicitudRepository.save(solicitud);
    }

    @Transactional
    public void desactivar(Long id) {
        Solicitud solicitud = obtenerPorId(id);
        solicitud.setActivo(false);
        solicitudRepository.save(solicitud);
    }
}
