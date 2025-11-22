# Backend Node.js

## Descripción
Backend desarrollado con Node.js y Express.

## Instalación

```bash
npm install
```

## Ejecución

### Modo desarrollo
```bash
npm run dev
```

### Modo producción
```bash
npm start
```

## Estructura del proyecto

```
back/
├── src/
│   ├── config/         # Configuraciones
│   ├── controllers/    # Controladores
│   ├── middlewares/    # Middlewares personalizados
│   ├── models/         # Modelos de datos
│   ├── routes/         # Rutas de la API
│   └── index.js        # Punto de entrada
├── .env                # Variables de entorno
├── .gitignore          # Archivos ignorados por git
└── package.json        # Dependencias del proyecto
```

## Variables de entorno

- `PORT`: Puerto del servidor (por defecto 3000)
- `NODE_ENV`: Entorno de ejecución (development/production)
