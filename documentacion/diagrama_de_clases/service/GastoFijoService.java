package com.toque.service;

import com.toque.entity.GastoFijo;

import java.math.BigDecimal;
import java.util.List;

public class GastoFijoService {

    public void registrar(GastoFijo gasto) {}

    public GastoFijo consultar(int id) {
        return null;
    }

    public List<GastoFijo> listar() {
        return null;
    }

    public void actualizar(GastoFijo gasto) {}

    public void eliminar(int id) {}

    public List<GastoFijo> listarPorPeriodo(int anio, int mes) {
        return null;
    }

    public List<GastoFijo> listarPorConcepto(String concepto) {
        return null;
    }

    public BigDecimal calcularTotalPeriodo(int anio, int mes) {
        return null;
    }

    public BigDecimal calcularTotalPorConcepto(String concepto, int anio, int mes) {
        return null;
    }

    public boolean existeGasto(String concepto, int anio, int mes) {
        return false;
    }
}
