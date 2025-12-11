package com.proyecto.analitica.repository;

import com.proyecto.analitica.entity.Tiempo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TiempoRepository extends JpaRepository<Tiempo, Integer> {

    List<Tiempo> findByAnio(Integer anio);

    List<Tiempo> findByMes(Integer mes);
}
