package com.example.oficiocr.dto;

import java.math.BigDecimal;

public record ServicioDTO(
        Long id,
        Long trabajadorId,
        Long categoriaId,
        String nombre,
        String descripcion,
        BigDecimal precio,
        String zona,
        Boolean activo
) {
}
