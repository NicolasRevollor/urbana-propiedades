# Urbana Propiedades — Landing Page

Sitio web estático para inmobiliaria. Diseño minimalista premium en blanco y negro.

## Estructura del proyecto

```
urbana-propiedades/
│
├── index.html              ← Página principal (toda la estructura HTML)
│
├── css/
│   ├── variables.css       ← Colores, fuentes y variables globales (EDITA AQUÍ)
│   ├── reset.css           ← Reset y clases reutilizables
│   ├── nav.css             ← Barra de navegación
│   ├── hero.css            ← Sección principal (banner)
│   ├── properties.css      ← Tarjetas de propiedades
│   ├── rentals.css         ← Tabla de alquileres
│   ├── building.css        ← Sección del edificio
│   ├── parking.css         ← Sección de parqueo
│   ├── contact.css         ← Formulario de contacto
│   └── footer.css          ← Pie de página
│
├── js/
│   └── main.js             ← Interactividad (navbar, animaciones, formulario)
│
└── img/                    ← Carpeta para fotos reales del edificio/propiedades
    └── (poner fotos aquí)
```

## Cómo usar en VS Code

1. Abrir la carpeta `urbana-propiedades/` en VS Code
2. Instalar la extensión **Live Server** (si no la tienes)
3. Click derecho en `index.html` → **Open with Live Server**
4. El sitio se abre en el navegador y se actualiza automáticamente al guardar

## Personalización rápida

### Cambiar nombre de la inmobiliaria
Buscar `URBANA` en `index.html` y reemplazar por el nombre real.

### Cambiar colores
Editar `css/variables.css`. Los colores principales son:
- `--color-gold`: color dorado de acento (actualmente `#b89b6e`)
- `--color-black`: color negro base (actualmente `#0a0a0a`)
- `--color-white`: color de fondo (actualmente `#f9f8f6`)

### Cambiar precios
Buscar `Bs` en `index.html` para encontrar todos los precios.

### Agregar fotos reales
Poner las fotos en la carpeta `img/` y reemplazar los SVG en `.prop-card-img` por:
```html
<img src="img/tu-foto.jpg" alt="Nombre de la propiedad">
```

### Conectar el formulario al backend
En `js/main.js`, dentro de la función `enviarFormulario()`,
reemplazar el `alert()` por una llamada `fetch()` a tu API.

## Despliegue

- **GitHub Pages**: subir la carpeta a un repositorio y activar Pages
- **Netlify**: arrastrar la carpeta a netlify.com/drop
- **AWS EC2**: copiar la carpeta a `/var/www/html/` con Nginx o Apache
