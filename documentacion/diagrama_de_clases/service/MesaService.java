package com.toque.service;

import com.toque.entity.Mesa;

import java.util.List;

public class MesaService {
    public void registrar(Mesa mesa) {}

    public Mesa consultar(int id) {
        return null;
    }

    public List<Mesa> listar() {
        return null;
    }

    public void actualizar(Mesa mesa) {}

    /** Solo si no tiene pedidos históricos de lo contrario desactivar. */
    public void eliminar(int id) {}

    public void desactivar(int id) {}

    public Mesa consultarPorNumero(int numero) {
        return null;
    }

    /** Encuentra la mesa a partir del token del QR escaneado por el cliente (sin login). */
    public Mesa consultarPorCodigoQR(String codigoQR) {
        return null;
    }

    /** Genera el token/URL único del QR de la mesa. */
    public String generarCodigoQR(int mesaId) {
        return null;
    }

    public List<Mesa> listarActivas() {
        return null;
    }

    /** Mesas con pedidos aún no entregados ni cancelados. */
    public List<Mesa> listarConPedidosActivos() {
        return null;
    }
}
