package com.proyecto.analitica.entity;

import javax.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "fct_ventas", schema = "dw")
public class Venta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "sk_venta")
    private Integer id;

    @Column(name = "sk_cliente")
    private Integer skCliente;

    @Column(name = "sk_producto")
    private Integer skProducto;

    @Column(name = "sk_tiempo")
    private Integer skTiempo;

    @Column(name = "sucursal")
    private String sucursal;

    @Column(name = "cantidad")
    private Integer cantidad;

    @Column(name = "precio_unitario")
    private BigDecimal precioUnitario;

    @Column(name = "total_venta")
    private BigDecimal totalVenta;

    // ===== getters y setters =====

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getSkCliente() {
        return skCliente;
    }

    public void setSkCliente(Integer skCliente) {
        this.skCliente = skCliente;
    }

    public Integer getSkProducto() {
        return skProducto;
    }

    public void setSkProducto(Integer skProducto) {
        this.skProducto = skProducto;
    }

    public Integer getSkTiempo() {
        return skTiempo;
    }

    public void setSkTiempo(Integer skTiempo) {
        this.skTiempo = skTiempo;
    }

    public String getSucursal() {
        return sucursal;
    }

    public void setSucursal(String sucursal) {
        this.sucursal = sucursal;
    }

    public Integer getCantidad() {
        return cantidad;
    }

    public void setCantidad(Integer cantidad) {
        this.cantidad = cantidad;
    }

    public BigDecimal getPrecioUnitario() {
        return precioUnitario;
    }

    public void setPrecioUnitario(BigDecimal precioUnitario) {
        this.precioUnitario = precioUnitario;
    }

    public BigDecimal getTotalVenta() {
        return totalVenta;
    }

    public void setTotalVenta(BigDecimal totalVenta) {
        this.totalVenta = totalVenta;
    }
}
