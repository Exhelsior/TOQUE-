package com.toque.service;

import com.toque.entity.Insumo;

import java.math.BigDecimal;
import java.util.List;

public class InsumoService {

    public void registrar(Insumo insumo) {}

    public Insumo consultar(int id) {
        return null;
    }

    public List<Insumo> listar() {
        return null;
    }

    public void actualizar(Insumo insumo) {}

    public void desactivar(int id) {}

    public List<Insumo> buscarPorNombre(String texto) {
        return null;
    }

    public BigDecimal consultarStockActual(int insumoId) {
        return null;
    }

    public boolean hayStockSuficiente(int insumoId, BigDecimal cantidad) {
        return false;
    }

    public void actualizarStockMinimo(int insumoId, BigDecimal stockMinimo) {}

    public List<Insumo> listarBajoStockMinimo() {
        return null;
    }

    public BigDecimal recalcularCostoPromedio(int insumoId, BigDecimal cantidadEntrante, BigDecimal costoUnitarioEntrante) {
        return null;
    }

    public BigDecimal calcularValorInventario() {
        return null;
    }
}
