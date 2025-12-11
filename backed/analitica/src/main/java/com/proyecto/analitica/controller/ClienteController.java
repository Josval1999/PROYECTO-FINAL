package com.proyecto.analitica.controller;

import com.proyecto.analitica.dto.ClientesPorCiudad;
import com.proyecto.analitica.dto.ClientesPorGenero;
import com.proyecto.analitica.entity.Cliente;
import com.proyecto.analitica.service.ClienteService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/clientes")
@CrossOrigin(origins = "http://localhost:4200")
public class ClienteController {

    private final ClienteService service;

    public ClienteController(ClienteService service) {
        this.service = service;
    }

    // GET http://localhost:8081/clientes
    @GetMapping
    public List<Cliente> listar() {
        return service.listarTodos();
    }

    // GET http://localhost:8081/clientes/estadisticas/ciudad
    @GetMapping("/estadisticas/ciudad")
    public List<ClientesPorCiudad> clientesPorCiudad() {
        return service.estadisticaPorCiudad();
    }

    // GET http://localhost:8081/clientes/estadisticas/genero
    @GetMapping("/estadisticas/genero")
    public List<ClientesPorGenero> clientesPorGenero() {
        return service.estadisticaPorGenero();
    }

    // GET http://localhost:8081/clientes/desde/2024-01-01
    @GetMapping("/desde/{fecha}")
    public List<Cliente> clientesDesde(
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fecha) {
        return service.listarDesde(fecha);
    }
}
