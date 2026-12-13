package com.toque.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class Pedido {
    private int id;
    private int numero;
    private String origen;
    private String estado;
    private String nombreCliente;
    private BigDecimal subtotal;
    private BigDecimal descuento;
    private BigDecimal total;
    private LocalDateTime creadoEn;
    private LocalDateTime entregadoEn;

    //Relaciones
    private Mesa mesa;
    private List<Producto> productos;
    private List<Usuario> usuarios;
    private List<Pago> pagos;

    //Constructor
    public Pedido(int id, int numero, String origen, String estado, String nombreCliente, BigDecimal subtotal, BigDecimal descuento, BigDecimal total, LocalDateTime creadoEn, LocalDateTime entregadoEn) {
        this.id = id;
        this.numero = numero;
        this.origen = origen;
        this.estado = estado;
        this.nombreCliente = nombreCliente;
        this.subtotal = subtotal;
        this.descuento = descuento;
        this.total = total;
        this.creadoEn = creadoEn;
        this.entregadoEn = entregadoEn;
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

    public String getOrigen() {
        return origen;
    }

    public void setOrigen(String origen) {
        this.origen = origen;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public String getNombreCliente() {
        return nombreCliente;
    }

    public void setNombreCliente(String nombreCliente) {
        this.nombreCliente = nombreCliente;
    }

    public BigDecimal getSubtotal() {
        return subtotal;
    }

    public void setSubtotal(BigDecimal subtotal) {
        this.subtotal = subtotal;
    }

    public BigDecimal getDescuento() {
        return descuento;
    }

    public void setDescuento(BigDecimal descuento) {
        this.descuento = descuento;
    }

    public BigDecimal getTotal() {
        return total;
    }

    public void setTotal(BigDecimal total) {
        this.total = total;
    }

    public LocalDateTime getCreadoEn() {
        return creadoEn;
    }

    public void setCreadoEn(LocalDateTime creadoEn) {
        this.creadoEn = creadoEn;
    }

    public LocalDateTime getEntregadoEn() {
        return entregadoEn;
    }

    public void setEntregadoEn(LocalDateTime entregadoEn) {
        this.entregadoEn = entregadoEn;
    }

    public Mesa getMesa() {
        return mesa;
    }

    public void setMesa(Mesa mesa) {
        this.mesa = mesa;
    }

    public List<Producto> getProductos() {
        return productos;
    }

    public void setProductos(List<Producto> productos) {
        this.productos = productos;
    }

    public List<Usuario> getUsuarios() {
        return usuarios;
    }

    public void setUsuarios(List<Usuario> usuarios) {
        this.usuarios = usuarios;
    }

    public List<Pago> getPagos() {
        return pagos;
    }

    public void setPagos(List<Pago> pagos) {
        this.pagos = pagos;
    }
}
