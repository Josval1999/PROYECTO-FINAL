package com.proyecto.analitica.controller;

import com.proyecto.analitica.entity.Producto;
import com.proyecto.analitica.repository.ProductoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/productos")
@CrossOrigin(origins = "http://localhost:4200")
public class ProductoController {

    private final ProductoRepository repo;

    public ProductoController(ProductoRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Producto> listar() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public Producto obtener(@PathVariable Integer id) {
        return repo.findById(id).orElse(null);
    }

    // /productos/buscar?nombre=cam
    @GetMapping("/buscar")
    public List<Producto> buscarPorNombre(@RequestParam("nombre") String nombre) {
        return repo.findByNombreContainingIgnoreCase(nombre);
    }

    // /productos/buscar-codigo?codigo=P00
    @GetMapping("/buscar-codigo")
    public List<Producto> buscarPorCodigo(@RequestParam("codigo") String codigo) {
        return repo.findByCodigoContainingIgnoreCase(codigo);
    }
}
