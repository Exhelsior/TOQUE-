package com.toque.entity;

import java.math.BigDecimal;

public class GastoFijo {
    private int id;
    private String concepto;
    private String periodo;
    private BigDecimal monto;

    //Relaciones
    private Usuario usuario;

    //Constructor
    public GastoFijo(int id, String concepto, String periodo, BigDecimal monto) {
        this.id = id;
        this.concepto = concepto;
        this.periodo = periodo;
        this.monto = monto;
    }

    //Getters y Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getConcepto() {
        return concepto;
    }

    public void setConcepto(String concepto) {
        this.concepto = concepto;
    }

    public String getPeriodo() {
        return periodo;
    }

    public void setPeriodo(String periodo) {
        this.periodo = periodo;
    }

    public BigDecimal getMonto() {
        return monto;
    }

    public void setMonto(BigDecimal monto) {
        this.monto = monto;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }
}
