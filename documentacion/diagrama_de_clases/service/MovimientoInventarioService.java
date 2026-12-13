package com.toque.service;

import com.toque.entity.MovimientoInventario;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class MovimientoInventarioService {

    public List<MovimientoInventario> registrarSalidaPorVenta(int pedidoId) {
        return null;
    }

    public MovimientoInventario registrarEntrada(int insumoId, BigDecimal cantidad, BigDecimal costoUnitario, int usuarioId, Integer compraId) {
        return null;
    }

    public MovimientoInventario registrarMerma(int insumoId, BigDecimal cantidad, String motivo, int usuarioId) {
        return null;
    }

    public MovimientoInventario registrarAjuste(int insumoId, BigDecimal cantidadReal, String motivo, int usuarioId) {
        return null;
    }

    public MovimientoInventario consultar(int id) {
        return null;
    }

    public List<MovimientoInventario> listar() {
        return null;
    }

    public List<MovimientoInventario> listarPorInsumo(int insumoId) {
        return null;
    }

    public List<MovimientoInventario> listarPorTipo(String tipo) {
        return null;
    }

    public List<MovimientoInventario> listarPorRangoFechas(LocalDateTime desde, LocalDateTime hasta) {
        return null;
    }

    public BigDecimal calcularCostoMermas(LocalDateTime desde, LocalDateTime hasta) {
        return null;
    }
}
