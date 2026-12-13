package com.toque.entity;

import java.math.BigDecimal;
import java.time.LocalDate;

public class CierreCaja {
    private int id;
    private LocalDate fecha;
    private BigDecimal efectivoContado;
    private BigDecimal tarjetaContado;
    private BigDecimal diferencia;

    //Relaciones
    private Usuario usuario;

    //Constructor

    public CierreCaja(int id, LocalDate fecha, BigDecimal efectivoContado, BigDecimal tarjetaContado, BigDecimal diferencia) {
        this.id = id;
        this.fecha = fecha;
        this.efectivoContado = efectivoContado;
        this.tarjetaContado = tarjetaContado;
        this.diferencia = diferencia;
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

    public BigDecimal getEfectivoContado() {
        return efectivoContado;
    }

    public void setEfectivoContado(BigDecimal efectivoContado) {
        this.efectivoContado = efectivoContado;
    }

    public BigDecimal getTarjetaContado() {
        return tarjetaContado;
    }

    public void setTarjetaContado(BigDecimal tarjetaContado) {
        this.tarjetaContado = tarjetaContado;
    }

    public BigDecimal getDiferencia() {
        return diferencia;
    }

    public void setDiferencia(BigDecimal diferencia) {
        this.diferencia = diferencia;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }
}
