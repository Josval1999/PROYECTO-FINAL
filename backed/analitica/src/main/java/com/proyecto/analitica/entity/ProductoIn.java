package com.proyecto.analitica.entity;

import javax.persistence.*;

@Entity
@Table(name = "productos_in", schema = "staging")
public class ProductoIn {

    @Id
    @Column(name = "id_producto")
    private Integer idProducto;      // clave de negocio y PK en staging

    @Column(name = "codigo")
    private String codigo;

    @Column(name = "nombre")
    private String nombre;

    // ===== Getters y Setters =====

    public Integer getIdProducto() {
        return idProducto;
    }

    public void setIdProducto(Integer idProducto) {
        this.idProducto = idProducto;
    }

    public String getCodigo() {
        return codigo;
    }

    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }
}
