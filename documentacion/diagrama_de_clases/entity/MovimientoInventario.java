package com.toque.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class MovimientoInventario {
    private int id;
    private String tipo;
    private BigDecimal cantidad;
    private BigDecimal costoUnitario;
    private LocalDateTime fecha;

    //Relaciones
    private Insumo insumo;

    //Constructor
    public MovimientoInventario(int id, String tipo, BigDecimal cantidad, BigDecimal costoUnitario, LocalDateTime fecha) {
        this.id = id;
        this.tipo = tipo;
        this.cantidad = cantidad;
        this.costoUnitario = costoUnitario;
        this.fecha = fecha;
    }

    //Getters y Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public BigDecimal getCantidad() {
        return cantidad;
    }

    public void setCantidad(BigDecimal cantidad) {
        this.cantidad = cantidad;
    }

    public BigDecimal getCostoUnitario() {
        return costoUnitario;
    }

    public void setCostoUnitario(BigDecimal costoUnitario) {
        this.costoUnitario = costoUnitario;
    }

    public LocalDateTime getFecha() {
        return fecha;
    }

    public void setFecha(LocalDateTime fecha) {
        this.fecha = fecha;
    }

    public Insumo getInsumo() {
        return insumo;
    }

    public void setInsumo(Insumo insumo) {
        this.insumo = insumo;
    }
}
