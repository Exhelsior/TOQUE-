# TOQUE

TOQUE es una propuesta de plataforma digital para restaurantes que facilita la experiencia de pedir desde la mesa y la coordinación del servicio. El cliente puede explorar el menú, armar un pedido y consultar su estado; el personal cuenta con vistas para gestionar pedidos, cocina, mesas y administración.

El repositorio incluye actualmente el frontend desarrollado con React y Vite. Las pantallas usan datos de ejemplo en el propio cliente; no requieren una conexión a un backend para iniciarse.

## Diagrama del proyecto

[Visualizar el diagrama de TOQUE](https://exhelsior.github.io/TOQUE-/docs/diagramas/)

## Iniciar el frontend

### Requisitos

- Node.js y npm instalados.

### Pasos

1. Abre una terminal en la carpeta del frontend:

   ```bash
   cd desarrollo/frontend
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Abre en el navegador la dirección local que indique Vite en la terminal (normalmente `http://localhost:5173`).

### Otros comandos

Desde `desarrollo/frontend`, puedes ejecutar:

```bash
npm run build  # Genera la versión de producción en dist/
npm run preview  # Sirve localmente la compilación de producción
npm run lint  # Revisa el código con ESLint
```
