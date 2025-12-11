package com.proyecto.analitica.controller;

import com.proyecto.analitica.entity.ClienteIn;
import com.proyecto.analitica.repository.ClienteInRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/staging/clientes")
@CrossOrigin(origins = "http://localhost:4200")
public class ClienteInController {

    private final ClienteInRepository repo;

    public ClienteInController(ClienteInRepository repo) {
        this.repo = repo;
    }

    // GET todos
    @GetMapping
    public List<ClienteIn> listar() {
        return repo.findAll();
    }

    // GET uno
    @GetMapping("/{idCliente}")
    public ResponseEntity<ClienteIn> obtener(@PathVariable Integer idCliente) {
        return repo.findById(idCliente)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST crear
    @PostMapping
    public ResponseEntity<ClienteIn> crear(@RequestBody ClienteIn body) {
        if (body.getIdCliente() == null) {
            return ResponseEntity.badRequest().build();
        }
        if (repo.existsById(body.getIdCliente())) {
            // ya existe -> puedes devolver 409 o actualizar; aquí devuelvo 409
            return ResponseEntity.status(409).build();
        }
        ClienteIn guardado = repo.save(body);
        return ResponseEntity.ok(guardado);
    }

    // PUT actualizar (id por path)
    @PutMapping("/{idCliente}")
    public ResponseEntity<ClienteIn> actualizar(@PathVariable Integer idCliente,
                                                @RequestBody ClienteIn body) {
        return repo.findById(idCliente)
                .map(db -> {
                    db.setNombre(body.getNombre());
                    db.setCiudad(body.getCiudad());
                    db.setEdad(body.getEdad());
                    db.setGenero(body.getGenero());
                    db.setFechaRegistro(body.getFechaRegistro());
                    ClienteIn guardado = repo.save(db);
                    return ResponseEntity.ok(guardado);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE
    @DeleteMapping("/{idCliente}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer idCliente) {
        if (!repo.existsById(idCliente)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(idCliente);
        return ResponseEntity.noContent().build();
    }

    // UPSERT opcional: si existe actualiza, si no crea
    @PutMapping("/upsert/{idCliente}")
    public ClienteIn upsert(@PathVariable Integer idCliente, @RequestBody ClienteIn body) {
        return repo.findById(idCliente)
                .map(db -> {
                    db.setNombre(body.getNombre());
                    db.setCiudad(body.getCiudad());
                    db.setEdad(body.getEdad());
                    db.setGenero(body.getGenero());
                    db.setFechaRegistro(body.getFechaRegistro());
                    return repo.save(db);
                })
                .orElseGet(() -> {
                    body.setIdCliente(idCliente);
                    return repo.save(body);
                });
    }
}
