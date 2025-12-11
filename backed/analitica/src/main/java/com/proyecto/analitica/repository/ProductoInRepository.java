package com.proyecto.analitica.repository;

import com.proyecto.analitica.entity.ProductoIn;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductoInRepository extends JpaRepository<ProductoIn, Integer> {
    // por ahora sólo CRUD básico
}
