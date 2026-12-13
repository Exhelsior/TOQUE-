package com.toque.service;

import com.toque.entity.Pedido;

import java.math.BigDecimal;
import java.util.List;

public class PedidoService {

    public Pedido crearPedidoQR(int mesaId, String nombreCliente) {
        return null;
    }

    public Pedido crearPedidoCaja(int usuarioId, Integer mesaId, String nombreCliente) {
        return null;
    }

    public void agregarItem(int pedidoId, int productoId, int cantidad) {}

    public void modificarCantidadItem(int pedidoId, int productoId, int nuevaCantidad) {}

    public void quitarItem(int pedidoId, int productoId) {}

    public Pedido confirmarPedido(int pedidoId) {
        return null;
    }

    public int generarNumeroPedido() {
        return 0;
    }

    public BigDecimal calcularSubtotal(int pedidoId) {
        return null;
    }

    public BigDecimal calcularDescuentoQR(int pedidoId) {
        return null;
    }

    public BigDecimal calcularTotal(int pedidoId) {
        return null;
    }

    public void marcarPagado(int pedidoId, int usuarioId) {}

    public void iniciarPreparacion(int pedidoId, int usuarioId) {}

    public void marcarListo(int pedidoId, int usuarioId) {}

    public void marcarEntregado(int pedidoId, int usuarioId) {}

    public boolean puedeCancelar(int pedidoId) {
        return false;
    }

    public void cancelarPedido(int pedidoId, int usuarioId, String motivo) {}

    public void registrar(Pedido pedido) {}

    public Pedido consultar(int id) {
        return null;
    }

    public List<Pedido> listar() {
        return null;
    }

    public List<Pedido> listarColaCaja() {
        return null;
    }

    public List<Pedido> listarPorEstado(String estado) {
        return null;
    }

    public List<Pedido> listarPorMesa(int mesaId) {
        return null;
    }

    public void actualizar(Pedido pedido) {}

    public List<Pedido> listarPedidosDemorados() {
        return null;
    }
}
