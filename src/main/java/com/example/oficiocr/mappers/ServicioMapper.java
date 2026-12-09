package com.example.oficiocr.mappers;

import com.example.oficiocr.dto.ServicioDTO;
import com.example.oficiocr.model.Servicio;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ServicioMapper {

    ServicioDTO toDto(Servicio servicio);

    List<ServicioDTO> toDtoList(List<Servicio> servicios);

    Servicio toEntity(ServicioDTO servicioDTO);

}
