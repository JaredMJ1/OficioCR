package com.example.oficiocr.repository;

import com.example.oficiocr.model.Solicitud;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SolicitudRepository extends JpaRepository<Solicitud, Long> {

    List<Solicitud> findByClienteId(Long clienteId);

    List<Solicitud> findByClienteIdAndActivoTrueOrderByCreadoEnDesc(Long clienteId);

    List<Solicitud> findByServicioId(Long servicioId);

    List<Solicitud> findByEstadoSolicitudId(Long estadoSolicitudId);

    List<Solicitud> findByActivoTrue();
    @Override
    List<Solicitud> findAll();

    @Override
    Optional<Solicitud> findById(Long id);
}
