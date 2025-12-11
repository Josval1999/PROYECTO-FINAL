package com.proyecto.analitica.repository;

import com.proyecto.analitica.entity.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, Integer> {

    List<Producto> findByNombreContainingIgnoreCase(String nombre);

    List<Producto> findByCodigoContainingIgnoreCase(String codigo);
}
