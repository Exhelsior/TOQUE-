package com.toque.service;

import com.toque.entity.Compra;
import com.toque.entity.Provedor;

import java.util.List;

public class ProvedorService {

    public void registrar(Provedor proveedor) {}

    public Provedor consultar(int id) {
        return null;
    }

    public List<Provedor> listar() {
        return null;
    }

    public void actualizar(Provedor proveedor) {}

    /** Si tiene compras registradas se desactiva en lugar de eliminar. */
    public void desactivar(int id) {}

    public void activar(int id) {}

    public List<Provedor> listarActivos() {
        return null;
    }

    public List<Provedor> buscarPorNombre(String texto) {
        return null;
    }

    public List<Compra> consultarHistorialCompras(int proveedorId) {
        return null;
    }
}
