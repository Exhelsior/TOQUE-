package com.toque.service;

import com.toque.entity.Compra;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public class CompraService {

    public void registrar(Compra compra) {}

    public void agregarItem(int compraId, int insumoId, String presentacion, int cantidadPaquetes, BigDecimal unidadesPorPaquete, BigDecimal costoTotal) {}

    public void quitarItem(int compraId, int insumoId) {}

    /** costoTotal / (cantidadPaquetes * unidadesPorPaquete). */
    public BigDecimal calcularCostoUnitario(BigDecimal costoTotal, int cantidadPaquetes, BigDecimal unidadesPorPaquete) {
        return null;
    }

    public BigDecimal calcularTotalCompra(int compraId) {
        return null;
    }

    /** Revierte el stock mediante movimientos de ajuste; no borra el historial. */
    public void anularCompra(int compraId, int usuarioId, String motivo) {}

    public Compra consultar(int id) {
        return null;
    }

    public List<Compra> listar() {
        return null;
    }

    public List<Compra> listarPorProvedor(int provedorId) {
        return null;
    }

    public List<Compra> listarPorRangoFechas(LocalDate desde, LocalDate hasta) {
        return null;
    }

    public BigDecimal calcularTotalComprasPeriodo(LocalDate desde, LocalDate hasta) {
        return null;
    }
}
