package com.proyecto.analitica.service;

import com.proyecto.analitica.dto.ClientesPorCiudad;
import com.proyecto.analitica.dto.ClientesPorGenero;
import com.proyecto.analitica.entity.Cliente;
import com.proyecto.analitica.repository.ClienteRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ClienteService {

    private final ClienteRepository repo;

    public ClienteService(ClienteRepository repo) {
        this.repo = repo;
    }

    public List<Cliente> listarTodos() {
        return repo.findAll();
    }

    public List<ClientesPorCiudad> estadisticaPorCiudad() {
        return repo.contarClientesPorCiudad();
    }

    public List<ClientesPorGenero> estadisticaPorGenero() {
        return repo.contarClientesPorGenero();
    }

    public List<Cliente> listarDesde(LocalDate fecha) {
        return repo.findByFechaRegistroAfter(fecha);
    }
}
