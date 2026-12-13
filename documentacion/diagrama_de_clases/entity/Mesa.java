package com.toque.entity;

import java.util.List;

public class Mesa {
    private int id;
    private int numero;
    private String codigoQr;

    //Relaciones
    private List<Pedido> pedidos;

    //Constructor
    public Mesa(int id, int numero, String codigoQr) {
        this.id = id;
        this.numero = numero;
        this.codigoQr = codigoQr;
    }

    //Getters y Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getNumero() {
        return numero;
    }

    public void setNumero(int numero) {
        this.numero = numero;
    }

    public String getCodigoQr() {
        return codigoQr;
    }

    public void setCodigoQr(String codigoQr) {
        this.codigoQr = codigoQr;
    }

    public List<Pedido> getPedidos() {
        return pedidos;
    }

    public void setPedidos(List<Pedido> pedidos) {
        this.pedidos = pedidos;
    }
}
