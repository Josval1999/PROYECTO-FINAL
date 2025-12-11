package com.proyecto.analitica.repository;

import com.proyecto.analitica.entity.VentaIn;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VentaInRepository extends JpaRepository<VentaIn, Integer> {
    // CRUD básico sobre stg_ventas
}
