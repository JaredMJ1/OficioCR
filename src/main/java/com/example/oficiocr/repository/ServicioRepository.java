package com.example.oficiocr.repository;

import com.example.oficiocr.model.Servicio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ServicioRepository extends JpaRepository<Servicio, Long> {


    @Override
    List<Servicio> findAll();

    @Override
    Optional<Servicio> findById(Long id);
    List<Servicio> findByActivoTrue();

}
