package com.toque.entity;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public class Compra {
    private int id;
    private LocalDate fecha;
    private BigDecimal total;

    //Relacioens
    private Provedor proveedor;
    private Usuario usuario;
    private List<Insumo> insumos;

    //Constructor
    public Compra(int id, LocalDate fecha, BigDecimal total, Provedor proveedor) {
        this.id = id;
        this.fecha = fecha;
        this.total = total;
        this.proveedor = proveedor;
    }

    //Getters y Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public LocalDate getFecha() {
        return fecha;
    }

    public void setFecha(LocalDate fecha) {
        this.fecha = fecha;
    }

    public BigDecimal getTotal() {
        return total;
    }

    public void setTotal(BigDecimal total) {
        this.total = total;
    }

    public Provedor getProveedor() {
        return proveedor;
    }

    public void setProveedor(Provedor proveedor) {
        this.proveedor = proveedor;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public List<Insumo> getInsumos() {
        return insumos;
    }

    public void setInsumos(List<Insumo> insumos) {
        this.insumos = insumos;
    }
}
