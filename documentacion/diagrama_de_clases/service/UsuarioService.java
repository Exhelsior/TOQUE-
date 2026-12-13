package com.toque.service;

import com.toque.entity.Usuario;

import java.util.List;

public class UsuarioService {

    public void registrar(Usuario usuario) {}

    public Usuario consultar(int id) {
        return null;
    }

    public List<Usuario> listar() {
        return null;
    }

    public void actualizar(Usuario usuario) {}

    /** Los usuarios se desactivan (no se eliminan) para conservar la trazabilidad. */
    public void desactivar(int id) {}

    public void reactivar(int id) {}

    public void asignarRol(int usuarioId, int rolId) {}

    /** Devuelve el usuario si las credenciales son válidas y está activo; null en otro caso. */
    public Usuario autenticar(String nombreUsuario, String contrasena) {
        return null;
    }

    public void cambiarContrasena(String email, String contrasenaActual, String contrasenaNueva) {}

    public Usuario consultarPorNombreUsuario(String nombreUsuario) {
        return null;
    }

    public boolean existeNombreUsuario(String nombreUsuario) {
        return false;
    }

    public List<Usuario> listarActivos() {
        return null;
    }

    public List<Usuario> listarPorRol(int rolId) {
        return null;
    }

}
