package com.proyecto.analitica.controller;

import com.proyecto.analitica.entity.ProductoIn;
import com.proyecto.analitica.repository.ProductoInRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/staging/productos")
@CrossOrigin(origins = "http://localhost:4200")
public class ProductoInController {

    private final ProductoInRepository repo;

    public ProductoInController(ProductoInRepository repo) {
        this.repo = repo;
    }

    // GET todos
    @GetMapping
    public List<ProductoIn> listar() {
        return repo.findAll();
    }

    // GET uno
    @GetMapping("/{idProducto}")
    public ResponseEntity<ProductoIn> obtener(@PathVariable Integer idProducto) {
        return repo.findById(idProducto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST crear
    @PostMapping
    public ResponseEntity<ProductoIn> crear(@RequestBody ProductoIn body) {
        if (body.getIdProducto() == null) {
            return ResponseEntity.badRequest().build();
        }
        if (repo.existsById(body.getIdProducto())) {
            // ya existe -> puedes regresar 409 o actualizar, aquí mando 409
            return ResponseEntity.status(409).build();
        }
        ProductoIn guardado = repo.save(body);
        return ResponseEntity.ok(guardado);
    }

    // PUT actualizar
    @PutMapping("/{idProducto}")
    public ResponseEntity<ProductoIn> actualizar(@PathVariable Integer idProducto,
                                                 @RequestBody ProductoIn body) {
        return repo.findById(idProducto)
                .map(db -> {
                    db.setCodigo(body.getCodigo());
                    db.setNombre(body.getNombre());
                    ProductoIn guardado = repo.save(db);
                    return ResponseEntity.ok(guardado);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE
    @DeleteMapping("/{idProducto}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer idProducto) {
        if (!repo.existsById(idProducto)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(idProducto);
        return ResponseEntity.noContent().build();
    }

    // UPSERT opcional: si existe actualiza, si no crea
    @PutMapping("/upsert/{idProducto}")
    public ProductoIn upsert(@PathVariable Integer idProducto,
                             @RequestBody ProductoIn body) {
        return repo.findById(idProducto)
                .map(db -> {
                    db.setCodigo(body.getCodigo());
                    db.setNombre(body.getNombre());
                    return repo.save(db);
                })
                .orElseGet(() -> {
                    body.setIdProducto(idProducto);
                    return repo.save(body);
                });
    }
}
