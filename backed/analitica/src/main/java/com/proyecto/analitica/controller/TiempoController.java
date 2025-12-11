package com.proyecto.analitica.controller;

import com.proyecto.analitica.entity.Tiempo;
import com.proyecto.analitica.repository.TiempoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/tiempos")
public class TiempoController {

    private final TiempoRepository repo;

    public TiempoController(TiempoRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Tiempo> listar() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public Tiempo obtener(@PathVariable Integer id) {
        return repo.findById(id).orElse(null);
    }

    // /tiempos/anio?valor=2024
    @GetMapping("/anio")
    public List<Tiempo> porAnio(@RequestParam("valor") Integer anio) {
        return repo.findByAnio(anio);
    }

    // /tiempos/mes?valor=11
    @GetMapping("/mes")
    public List<Tiempo> porMes(@RequestParam("valor") Integer mes) {
        return repo.findByMes(mes);
    }
}
