
package com.example.oficiocr.dto;

import java.time.LocalDate;

public record SolicitudDTO(
        Long id,
        Long clienteId,
        Long servicioId,
        Long estadoSolicitudId,
        String descripcion,
        String direccion,
        LocalDate fechaSolicitada,
        Boolean activo
) {
}
