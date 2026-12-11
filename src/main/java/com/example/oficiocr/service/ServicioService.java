package com.example.oficiocr.service;

import com.example.oficiocr.model.Servicio;
import com.example.oficiocr.repository.ServicioRepository;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@Slf4j
public class ServicioService {

    private final ServicioRepository servicioRepository;

    public ServicioService(ServicioRepository servicioRepository) {
        this.servicioRepository = servicioRepository;
    }

    public List<Servicio> findAll() {
        return servicioRepository.findAll();
    }

    public Optional<Servicio> findByServicio(Long id) {
        log.info("Buscando servicio por Id {}", id);
        return servicioRepository.findById(id);
    }

    public Servicio create(Servicio servicio) {
        servicio.setId(null);
        servicio.setActivo(true);

        return servicioRepository.save(servicio);
    }

    @Transactional
    public Optional<Servicio> update(Long id, Servicio datos) {
        return servicioRepository.findById(id).map(servicio -> {
            servicio.setCategoriaId(datos.getCategoriaId());
            servicio.setNombre(datos.getNombre());
            servicio.setDescripcion(datos.getDescripcion());
            servicio.setPrecio(datos.getPrecio());
            servicio.setZona(datos.getZona());

            return servicioRepository.save(servicio);
        });
    }

    @Transactional
    public boolean delete(Long id) {
        Optional<Servicio> servicioO = servicioRepository.findById(id);

        if (servicioO.isEmpty()) {
            return false;
        }

        Servicio servicio = servicioO.get();
        servicio.setActivo(false);

        servicioRepository.save(servicio);
        return true;
    }
}
