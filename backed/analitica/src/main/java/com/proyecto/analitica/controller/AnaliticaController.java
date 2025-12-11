package com.proyecto.analitica.controller;

import com.proyecto.analitica.dto.*;
import com.proyecto.analitica.repository.VentaRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/analitica")
@CrossOrigin(origins = "http://localhost:4200")
public class AnaliticaController {

    private final VentaRepository ventaRepository;

    public AnaliticaController(VentaRepository ventaRepository) {
        this.ventaRepository = ventaRepository;
    }

    // 1) total de ventas
    @GetMapping("/ventas/total")
    public Double totalVentas() {
        return ventaRepository.obtenerTotalVentas();
    }

    // 2) ventas por sucursal
    @GetMapping("/ventas/por-sucursal")
    public List<VentasPorSucursalDTO> ventasPorSucursal() {
        return ventaRepository.ventasPorSucursal();
    }

    // 3) ventas por producto
    @GetMapping("/ventas/por-producto")
    public List<VentasPorProductoDTO> ventasPorProducto() {
        return ventaRepository.ventasPorProducto();
    }

    // 4) ventas por mes (de un año)
    @GetMapping("/ventas/por-mes")
    public List<VentasPorMesDTO> ventasPorMes(@RequestParam Integer anio) {
        return ventaRepository.ventasPorMes(anio);
    }

    // 5) top clientes
    @GetMapping("/clientes/top")
    public List<TopClientesDTO> topClientes(@RequestParam(defaultValue = "5") Integer limite) {
        return ventaRepository.topClientes(limite);
    }
}
