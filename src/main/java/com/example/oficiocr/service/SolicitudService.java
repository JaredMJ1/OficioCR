package com.example.oficiocr.service;

import com.example.oficiocr.model.Solicitud;
import com.example.oficiocr.repository.SolicitudRepository;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@Slf4j
public class SolicitudService {

    private final SolicitudRepository solicitudRepository;

    public SolicitudService(SolicitudRepository solicitudRepository) {
        this.solicitudRepository = solicitudRepository;
    }

    public List<Solicitud> findAll() {
        return solicitudRepository.findAll();
    }

    public Optional<Solicitud> findBySolicitud(Long id) {
        log.info("Buscando solicitud por Id {}", id);
        return solicitudRepository.findById(id);
    }

    public Solicitud create(Solicitud solicitud) {
        solicitud.setId(null);
        solicitud.setActivo(true);

        return solicitudRepository.save(solicitud);
    }

    @Transactional
    public Optional<Solicitud> update(Long id, Solicitud datos) {
        return solicitudRepository.findById(id).map(solicitud -> {
            solicitud.setEstadoSolicitudId(datos.getEstadoSolicitudId());
            solicitud.setDescripcion(datos.getDescripcion());
            solicitud.setDireccion(datos.getDireccion());
            solicitud.setFechaSolicitada(datos.getFechaSolicitada());

            return solicitudRepository.save(solicitud);
        });
    }

    @Transactional
    public boolean delete(Long id) {
        Optional<Solicitud> solicitudO = solicitudRepository.findById(id);

        if (solicitudO.isEmpty()) {
            return false;
        }

        Solicitud solicitud = solicitudO.get();
        solicitud.setActivo(false);

        solicitudRepository.save(solicitud);
        return true;
    }
}
