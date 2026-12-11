package com.example.oficiocr.service;

import com.example.oficiocr.dto.LoginRequestDTO;
import com.example.oficiocr.dto.LoginResponseDTO;
import com.example.oficiocr.dto.RegisterRequestDTO;
import com.example.oficiocr.model.Rol;
import com.example.oficiocr.model.Usuario;
import com.example.oficiocr.repository.RolRepository;
import com.example.oficiocr.repository.UsuarioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Service
public class AuthServices {
    private final UsuarioRepository usuarioRepository;
    private final RolRepository rolRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtEncoder jwtEncoder;

    public AuthServices(
            UsuarioRepository usuarioRepository,
            RolRepository rolRepository,
            PasswordEncoder passwordEncoder,
            JwtEncoder jwtEncoder
    ) {
        this.usuarioRepository = usuarioRepository;
        this.rolRepository = rolRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtEncoder = jwtEncoder;
    }

    public LoginResponseDTO login(LoginRequestDTO request) {
        if (request == null || request.correo() == null || request.password() == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Usuario o contraseña incorrecto"
            );
        }

        Usuario usuario = usuarioRepository
                .findByCorreo(request.correo())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Usuario no existe"
                ));

        if (!passwordEncoder.matches(
                request.password(),
                usuario.getPassword_hash()
        )) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Usuario o contraseña incorrecto"
            );
        }

        Instant now = Instant.now();
        long duracion = 3600;

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("OficioCR")
                .subject(usuario.getNombre())
                .issuedAt(now)
                .expiresAt(now.plus(duracion, ChronoUnit.SECONDS))
                .claim("rol", String.valueOf(usuario.getRol_id()))
                .claim("usuarioId", usuario.getId())
                .build();

        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();

        String token = jwtEncoder.encode(
                JwtEncoderParameters.from(header, claims)
        ).getTokenValue();

        return new LoginResponseDTO(
                token,
                null,
                "Bearer",
                duracion
        );
    }

    public void registrar(RegisterRequestDTO request) {
        if (request == null || request.nombre() == null
                || request.password() == null || request.password().length() < 8
                || request.correo() == null || request.telefono() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Todos los campos son obligatorios"
            );
        }
        String correo = request.correo().trim();

        if (usuarioRepository.findByCorreo(correo).isPresent()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "El usuario ya existe"
            );
        }

        if (request.rol_id() != 2 && request.rol_id() != 3) {
        if (request.rol_id() != 1 && request.rol_id() != 2) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El rol seleccionado no es válido"
            );
        }

        Rol rol = rolRepository.findById((long) request.rol_id())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "El rol no existe"
                ));

        Usuario usuario = new Usuario();
        usuario.setNombre(request.nombre());
        usuario.setCorreo(request.correo());
        usuario.setPassword_hash(passwordEncoder.encode(request.password()));
        usuario.setTelefono(request.telefono());
        usuario.setRol_id(request.rol_id());
        usuario.setActivo(true);

        usuarioRepository.save(usuario);
    }

    // Método temporal para cambiar la contraseña de un usuario de prueba.
    public void cambiarPasswordPrueba(Long usuarioId, String nuevaPassword) {

        if (nuevaPassword == null || nuevaPassword.length() < 8) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "La contraseña debe tener al menos 8 caracteres"
            );
        }

        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Usuario no encontrado"
                ));

        usuario.setPassword_hash(passwordEncoder.encode(nuevaPassword));

        usuarioRepository.save(usuario);
    }
}
        usuarioRepository.save(usuario);
    }
}
