package com.proyecto.analitica.entity;

import javax.persistence.*;

@Entity
@Table(name = "dim_producto", schema = "dw")
public class Producto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "sk_producto")
    private Integer id;

    @Column(name = "producto_id")
    private String codigo;

    @Column(name = "producto_nombre")
    private String nombre;

    // ===== getters y setters =====

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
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
