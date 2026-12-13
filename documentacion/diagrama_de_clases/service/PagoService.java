package com.toque.service;

import com.toque.entity.Pago;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public class PagoService {

    public Pago registrarPagoManual(int pedidoId, int usuarioId, String metodo, BigDecimal montoRecibido) {
        return null;
    }

    public BigDecimal calcularCambio(BigDecimal totalPedido, BigDecimal montoRecibido) {
        return null;
    }

    public Pago iniciarPagoPago(int pedidoId) {
        return null;
    }

    public Pago procesarRespuestaPago(String idTransaccion, String estadoTransaccion) {
        return null;
    }


    // ---------- Consultas ----------
    public Pago consultarPorIdTransaccion(String idTransaccion) {
        return null;
    }

    public Pago consultar(int id) {
        return null;
    }

    public List<Pago> listar() {
        return null;
    }

    public List<Pago> listarPorPedido(int pedidoId) {
        return null;
    }

    public List<Pago> listarPorMetodo(String metodo) {
        return null;
    }

    public List<Pago> listarPorFecha(LocalDate fecha) {
        return null;
    }

    public BigDecimal calcularTotalPorMetodo(LocalDate fecha, String metodo) {
        return null;
    }
}
