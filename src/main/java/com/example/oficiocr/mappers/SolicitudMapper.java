package com.example.oficiocr.mappers;

import com.example.oficiocr.dto.SolicitudDTO;
import com.example.oficiocr.model.Solicitud;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface SolicitudMapper {

    SolicitudDTO toDto(Solicitud solicitud);

    List<SolicitudDTO> toDtoList(List<Solicitud> solicitudes);

    Solicitud toEntity(SolicitudDTO solicitudDTO);
}
