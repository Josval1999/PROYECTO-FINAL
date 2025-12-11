package com.proyecto.analitica.repository;

import com.proyecto.analitica.entity.Venta;
import com.proyecto.analitica.dto.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface VentaRepository extends JpaRepository<Venta, Integer> {

    // 1) ventas totales (ya lo hicimos antes)
    @Query(value = "SELECT COALESCE(SUM(v.total_venta), 0) FROM dw.fct_ventas v", nativeQuery = true)
    Double obtenerTotalVentas();

    // 2) ventas agrupadas por sucursal
    @Query(value = "SELECT v.sucursal AS sucursal, " +
            "       SUM(v.total_venta) AS totalVenta, " +
            "       COUNT(*) AS cantidadVentas " +
            "FROM dw.fct_ventas v " +
            "GROUP BY v.sucursal " +
            "ORDER BY totalVenta DESC",
            nativeQuery = true)
    List<VentasPorSucursalDTO> ventasPorSucursal();

    // 3) ventas agrupadas por producto
    @Query(value = "SELECT p.producto_nombre AS productoNombre, " +
            "       SUM(v.total_venta) AS totalVenta, " +
            "       COUNT(*) AS cantidadVentas " +
            "FROM dw.fct_ventas v " +
            "JOIN dw.dim_producto p ON v.sk_producto = p.sk_producto " +
            "GROUP BY p.producto_nombre " +
            "ORDER BY totalVenta DESC",
            nativeQuery = true)
    List<VentasPorProductoDTO> ventasPorProducto();

    // 4) ventas por mes de un año
    @Query(value = "SELECT t.mes AS mes, " +
            "       SUM(v.total_venta) AS totalVenta " +
            "FROM dw.fct_ventas v " +
            "JOIN dw.dim_tiempo t ON v.sk_tiempo = t.sk_tiempo " +
            "WHERE t.anio = :anio " +
            "GROUP BY t.mes " +
            "ORDER BY t.mes",
            nativeQuery = true)
    List<VentasPorMesDTO> ventasPorMes(@Param("anio") Integer anio);

    // 5) top N clientes por monto
    @Query(value = "SELECT c.nombre AS nombre, " +
            "       SUM(v.total_venta) AS totalVenta " +
            "FROM dw.fct_ventas v " +
            "JOIN dw.dim_cliente c ON v.sk_cliente = c.sk_cliente " +
            "GROUP BY c.nombre " +
            "ORDER BY totalVenta DESC " +
            "LIMIT :limite",
            nativeQuery = true)
    List<TopClientesDTO> topClientes(@Param("limite") Integer limite);
}
