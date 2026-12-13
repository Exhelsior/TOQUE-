package com.toque.service;

import com.toque.entity.CierreCaja;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public class CierreCajaService {

    /** Calcula los totales del sistema del día (por método de pago) para mostrarlos antes de contar. */
    public CierreCaja calcularTotalesSistema(LocalDate fecha) {
        return null;
    }

    /** Guarda lo contado, los totales del sistema y la diferencia. Un solo cierre por día. */
    public CierreCaja registrarCierre(int usuarioId, LocalDate fecha, BigDecimal efectivoContado, BigDecimal tarjetaContado, BigDecimal pixContado, String observaciones) {
        return null;
    }

    /** contado - sistema. Negativo = faltante, positivo = sobrante. */
    public BigDecimal calcularDiferencia(BigDecimal contado, BigDecimal totalSistema) {
        return null;
    }

    public boolean existeCierre(LocalDate fecha) {
        return false;
    }

    public void agregarObservacion(int cierreId, String observacion) {}

    public CierreCaja consultar(int id) {
        return null;
    }

    public CierreCaja consultarPorFecha(LocalDate fecha) {
        return null;
    }

    public List<CierreCaja> listar() {
        return null;
    }

    public List<CierreCaja> listarPorRangoFechas(LocalDate desde, LocalDate hasta) {
        return null;
    }

    public List<CierreCaja> listarConDiferencia() {
        return null;
    }
}
