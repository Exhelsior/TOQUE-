package com.toque.service;

import com.toque.entity.Insumo;
import com.toque.entity.Producto;

import java.math.BigDecimal;
import java.util.List;

public class ProductoService {

    public void registrar(Producto producto) {
    }

    public Producto consultar(int id) {
        return null;
    }

    public List<Producto> listar() {
        return null;
    }

    public void actualizar(Producto producto) {
    }

    public void desactivar(int id) {
    }

    public void activar(int id) {
    }

    public void actualizarPrecio(int id, BigDecimal nuevoPrecio) {
    }

    public List<Producto> listarMenuPublico(String idioma) {
        return null;
    }

    public List<Producto> listarPorCategoria(int categoriaId, String idioma) {
        return null;
    }

    public List<Producto> listarActivos() {
        return null;
    }

    public List<Producto> buscarPorNombre(String texto, String idioma) {
        return null;
    }

    public void cambiarDisponibilidad(int id, boolean disponible) {
    }

    public void agregarInsumoAReceta(int productoId, int insumoId, BigDecimal cantidad) {
    }

    public void actualizarCantidadEnReceta(int productoId, int insumoId, BigDecimal nuevaCantidad) {
    }

    public void quitarInsumoDeReceta(int productoId, int insumoId) {
    }

    public List<Insumo> consultarReceta(int productoId) {
        return null;
    }

    public boolean hayStockSuficiente(int productoId, int cantidad) {
        return false;
    }

    public BigDecimal calcularCostoProducto(int productoId) {
        return null;
    }
}