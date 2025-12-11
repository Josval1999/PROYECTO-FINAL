package com.proyecto.analitica.controller;

import com.proyecto.analitica.dto.*;
import com.proyecto.analitica.entity.Venta;
import com.proyecto.analitica.repository.VentaRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ventas")
@CrossOrigin(origins = "http://localhost:4200")
public class VentaController {

    private final VentaRepository repo;

    public VentaController(VentaRepository repo) {
        this.repo = repo;
    }

    // ===== CRUD BÁSICO SOBRE fct_ventas (solo lectura) =====

    @GetMapping
    public List<Venta> listar() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public Venta obtener(@PathVariable Integer id) {
        return repo.findById(id).orElse(null);
    }

    // ====== REPORTES / KPIs ======

    // 1) Total de ventas global
    // GET http://localhost:8081/ventas/total
    @GetMapping("/total")
    public Double totalVentas() {
        return repo.obtenerTotalVentas();
    }

    // 2) Ventas agrupadas por sucursal
    // GET http://localhost:8081/ventas/por-sucursal
    @GetMapping("/por-sucursal")
    public List<VentasPorSucursalDTO> ventasPorSucursal() {
        return repo.ventasPorSucursal();
    }

    // 3) Ventas agrupadas por producto
    // GET http://localhost:8081/ventas/por-producto
    @GetMapping("/por-producto")
    public List<VentasPorProductoDTO> ventasPorProducto() {
        return repo.ventasPorProducto();
    }

    // 4) Ventas por mes de un año
    // GET http://localhost:8081/ventas/por-mes?anio=2024
    @GetMapping("/por-mes")
    public List<VentasPorMesDTO> ventasPorMes(@RequestParam Integer anio) {
        return repo.ventasPorMes(anio);
    }

    // 5) Top N clientes por monto
    // GET http://localhost:8081/ventas/top-clientes        (usa límite 5 por defecto)
    // GET http://localhost:8081/ventas/top-clientes?limite=10
    @GetMapping("/top-clientes")
    public List<TopClientesDTO> topClientes(
            @RequestParam(defaultValue = "5") Integer limite) {
        return repo.topClientes(limite);
    }
}
