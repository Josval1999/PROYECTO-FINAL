package com.proyecto.analitica.repository;

import com.proyecto.analitica.entity.Cliente;
import com.proyecto.analitica.dto.ClientesPorCiudad;
import com.proyecto.analitica.dto.ClientesPorGenero;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ClienteRepository extends JpaRepository<Cliente, Integer> {

    // 1) clientes agrupados por ciudad
    @Query("SELECT c.ciudad AS ciudad, COUNT(c) AS total " +
           "FROM Cliente c " +
           "GROUP BY c.ciudad " +
           "ORDER BY c.ciudad")
    List<ClientesPorCiudad> contarClientesPorCiudad();

    // 2) clientes agrupados por genero
    @Query("SELECT c.genero AS genero, COUNT(c) AS total " +
           "FROM Cliente c " +
           "GROUP BY c.genero")
    List<ClientesPorGenero> contarClientesPorGenero();

    // 3) clientes registrados desde una fecha
    List<Cliente> findByFechaRegistroAfter(LocalDate fecha);
}
