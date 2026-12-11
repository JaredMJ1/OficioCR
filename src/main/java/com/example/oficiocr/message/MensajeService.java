package com.example.oficiocr.message;

import com.example.oficiocr.conversation.Conversacion;
import com.example.oficiocr.conversation.ConversacionRepository;
import com.example.oficiocr.conversation.ConversacionParticipante;
import com.example.oficiocr.conversation.ConversacionParticipanteRepository;
import com.example.oficiocr.notification.Notificacion;
import com.example.oficiocr.notification.NotificacionRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class MensajeService {

    private final MensajeRepository mensajeRepository;
    private final ConversacionRepository conversacionRepository;
    private final ConversacionParticipanteRepository participanteRepository;
    private final NotificacionRepository notificacionRepository;

    public MensajeService(
            MensajeRepository mensajeRepository,
            ConversacionRepository conversacionRepository,
            ConversacionParticipanteRepository participanteRepository,
            NotificacionRepository notificacionRepository
    ) {
        this.mensajeRepository = mensajeRepository;
        this.conversacionRepository = conversacionRepository;
        this.participanteRepository = participanteRepository;
        this.notificacionRepository = notificacionRepository;
    }

    public List<Mensaje> obtenerPorConversacion(
            Long conversacionId,
            Long usuarioId
    ) {
        validarParticipante(conversacionId, usuarioId);

        return mensajeRepository
                .findByConversacionIdAndActivoTrueOrderByEnviadoEnAsc(
                        conversacionId
                );
    }

    @Transactional
    public Mensaje enviar(Mensaje mensaje, Long usuarioId) {

        if (mensaje.getContenido() == null ||
                mensaje.getContenido().isBlank()) {
            throw new IllegalArgumentException(
                    "El mensaje no puede estar vacío"
            );
        }

        if (mensaje.getConversacionId() == null) {
            throw new IllegalArgumentException(
                    "Debe indicar la conversación"
            );
        }

        Conversacion conversacion = conversacionRepository
                .findById(mensaje.getConversacionId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "La conversación no existe"
                ));

        if (!Boolean.TRUE.equals(conversacion.getActivo())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "La conversación está inactiva"
            );
        }

        validarParticipante(mensaje.getConversacionId(), usuarioId);

        mensaje.setRemitenteId(usuarioId);
        mensaje.setActivo(true);

        Mensaje mensajeGuardado = mensajeRepository.save(mensaje);

        List<ConversacionParticipante> participantes =
                participanteRepository.findByConversacionId(
                        mensaje.getConversacionId()
                );

        for (ConversacionParticipante participante : participantes) {

            if (Boolean.TRUE.equals(participante.getActivo())
                    && !participante.getUsuarioId().equals(usuarioId)) {

                Notificacion notificacion = new Notificacion();

                notificacion.setUsuarioId(participante.getUsuarioId());
                notificacion.setMensajeId(mensajeGuardado.getId());
                notificacion.setTipo("MENSAJE");

                notificacion.setContenido(
                        "Tienes un nuevo mensaje en la conversación #"
                                + mensaje.getConversacionId()
                );

                notificacion.setLeida(false);
                notificacion.setActivo(true);

                notificacionRepository.save(notificacion);
            }
        }

        return mensajeGuardado;
    }

    private void validarParticipante(
            Long conversacionId,
            Long usuarioId
    ) {
        boolean esParticipante =
                participanteRepository
                        .existsByConversacionIdAndUsuarioIdAndActivoTrue(
                                conversacionId,
                                usuarioId
                        );

        if (!esParticipante) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "No perteneces a esta conversación"
            );
        }
    }
}
