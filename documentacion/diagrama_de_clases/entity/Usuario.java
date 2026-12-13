package com.toque.entity;

import java.util.List;

public class Usuario {
    private int id;
    private String nombre;
    private String email;
    private String passwordHash;
    private int activo;

    //Relaciones
    private List<Rol> roles;
    private List<GastoFijo> gastosFijos;
    private List<Compra> compras;
    private List<Pedido> pedidos;
    private List<Pago> pagos;
    private List<CierreCaja> cierresCaja;


    //Constructor
    public Usuario(int id, String nombre, String email, String passwordHash, int activo) {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.passwordHash = passwordHash;
        this.activo = activo;
    }

    //Getters y Setters

    public List<CierreCaja> getCierresCaja() {
        return cierresCaja;
    }

    public void setCierresCaja(List<CierreCaja> cierresCaja) {
        this.cierresCaja = cierresCaja;
    }

    public List<Pago> getPagos() {
        return pagos;
    }

    public void setPagos(List<Pago> pagos) {
        this.pagos = pagos;
    }

    public List<Pedido> getPedidos() {
        return pedidos;
    }

    public void setPedidos(List<Pedido> pedidos) {
        this.pedidos = pedidos;
    }

    public List<Compra> getCompras() {
        return compras;
    }

    public void setCompras(List<Compra> compras) {
        this.compras = compras;
    }

    public List<Rol> getRoles() {
        return roles;
    }

    public void setRoles(List<Rol> roles) {
        this.roles = roles;
    }

    public List<GastoFijo> getGastosFijos() {
        return gastosFijos;
    }

    public void setGastosFijos(List<GastoFijo> gastosFijos) {
        this.gastosFijos = gastosFijos;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public int getActivo() {
        return activo;
    }

    public void setActivo(int activo) {
        this.activo = activo;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }
}
