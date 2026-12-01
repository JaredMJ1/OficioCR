package com.example.oficiocr.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.OffsetDateTime;

@Entity
@Table
@Getter
@Setter
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nombre;
    @Column(unique = true, nullable = false)
    private int rol_id;
    @Column(nullable = false)
    private String correo;
    @Column(nullable = false)
    private String password_hash;
    @Column(unique = true, nullable = false)
    private String telefono;
    @Column(nullable = false)
    Boolean activo;
    @Column(name = "creado_en", nullable = false,updatable = false)
    OffsetDateTime creadoEn;
    @Column(name = "actualizado_en", nullable = false,updatable = false)
    OffsetDateTime actualizadoEn;

    @PrePersist
    protected void onCreate() {
        OffsetDateTime ahora = OffsetDateTime.now();
        creadoEn = ahora;
        actualizadoEn = ahora;
    }

    @PreUpdate
    protected void onUpdate() {
        actualizadoEn = OffsetDateTime.now();
    }
}
