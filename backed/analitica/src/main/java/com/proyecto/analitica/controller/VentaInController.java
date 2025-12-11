package com.proyecto.analitica.controller;

import com.proyecto.analitica.entity.VentaIn;
import com.proyecto.analitica.repository.VentaInRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/staging/ventas")
@CrossOrigin(origins = "http://localhost:4200")
public class VentaInController {

    private final VentaInRepository repo;

    public VentaInController(VentaInRepository repo) {
        this.repo = repo;
    }

    // GET todas
    @GetMapping
    public List<VentaIn> listar() {
        return repo.findAll();
    }

    // GET una
    @GetMapping("/{idVenta}")
    public ResponseEntity<VentaIn> obtener(@PathVariable Integer idVenta) {
        return repo.findById(idVenta)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST crear
    @PostMapping
    public ResponseEntity<VentaIn> crear(@RequestBody VentaIn body) {
        if (body.getIdVenta() == null) {
            return ResponseEntity.badRequest().build();
        }
        if (repo.existsById(body.getIdVenta())) {
            // ya existe ese id_venta
            return ResponseEntity.status(409).build();
        }
        VentaIn guardada = repo.save(body);
        return ResponseEntity.ok(guardada);
    }

    // PUT actualizar
    @PutMapping("/{idVenta}")
    public ResponseEntity<VentaIn> actualizar(@PathVariable Integer idVenta,
                                              @RequestBody VentaIn body) {
        return repo.findById(idVenta)
                .map(db -> {
                    db.setIdCliente(body.getIdCliente());
                    db.setProductoId(body.getProductoId());
                    db.setProductoNombre(body.getProductoNombre());
                    db.setCantidad(body.getCantidad());
                    db.setPrecioUnitario(body.getPrecioUnitario());
                    db.setFechaVenta(body.getFechaVenta());
                    db.setSucursal(body.getSucursal());
                    VentaIn guardada = repo.save(db);
                    return ResponseEntity.ok(guardada);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE
    @DeleteMapping("/{idVenta}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer idVenta) {
        if (!repo.existsById(idVenta)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(idVenta);
        return ResponseEntity.noContent().build();
    }

    // UPSERT opcional: si existe actualiza, si no crea
    @PutMapping("/upsert/{idVenta}")
    public VentaIn upsert(@PathVariable Integer idVenta, @RequestBody VentaIn body) {
        return repo.findById(idVenta)
                .map(db -> {
                    db.setIdCliente(body.getIdCliente());
                    db.setProductoId(body.getProductoId());
                    db.setProductoNombre(body.getProductoNombre());
                    db.setCantidad(body.getCantidad());
                    db.setPrecioUnitario(body.getPrecioUnitario());
                    db.setFechaVenta(body.getFechaVenta());
                    db.setSucursal(body.getSucursal());
                    return repo.save(db);
                })
                .orElseGet(() -> {
                    body.setIdVenta(idVenta);
                    return repo.save(body);
                });
    }
}
