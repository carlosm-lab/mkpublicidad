# MK Publicidad y Eventos Sociales

Plataforma premium e interactiva para la cotización y visualización de servicios profesionales de organización de eventos sociales y corporativos de alto nivel en la región.

## Propósito

Este sitio web representa el portafolio y canal digital interactivo de **MK Publicidad**. Está diseñado y optimizado al 100% para ofrecer una experiencia visual inmersiva ("Nocturnal Gold" con acentos dorados premium, tipografía Montserrat y soporte completo de alto contraste y accesibilidad) en la que los clientes pueden explorar tipos de eventos, servicios profesionales, y generar cotizaciones inmediatas y personalizadas a través de WhatsApp.

## Características Clave

- **Experiencia de Usuario Premium**: Interfaz moderna optimizada en dos flujos independientes nativos:
  - **Flujo de Escritorio (Desktop Flow >= 768px)**: Diseño enriquecido en dos columnas con Bento Grid, banner de valores corporativos y un formulario flotante interactivo tipo Glassmorphism.
  - **Flujo Móvil (Mobile Flow < 768px)**: Barra de navegación superior fija, banner interactivo de eventos con chips rápidos, carrusel responsivo de servicios y barra social de pie optimizada al alcance de la mano.
- **Identidad Corporativa Coherente**: Paleta de colores Nocturnal Gold (`bg-mk-background`, `text-mk-primary` de acento dorado, contrastes AAA) y tipografía premium Montserrat.
- **Optimización SEO de Última Generación**:
  - Títulos descriptivos individuales e indexables por los motores de búsqueda.
  - Metaetiquetas Open Graph (Facebook/Instagram) y Twitter Cards completas.
  - Configuración automatizada de `sitemap.ts` y `robots.ts` apuntando a `https://mkpublicidad.com`.
  - Jerarquía semántica de HTML5 impecable con encabezados secuenciales.
- **Accesibilidad Completa (WCAG 2.2 AAA)**:
  - Navegabilidad total con teclado e indicaciones visuales explícitas de foco.
  - Contraste de colores de alta legibilidad garantizada.
  - Targets táctiles de tamaño óptimo (mínimo 44x44px) para navegación móvil fluida.
  - Atributos descriptivos en imágenes y soporte integral para lectores de pantalla.
- **Arquitectura Robusta**:
  - Construido sobre **Next.js (App Router)** y **React 19**.
  - Lógica de estados ligera y rápida con **Zustand**.
  - Estilización ultra-fluida mediante **Tailwind CSS v4** y tokens de diseño personalizados.

## Estructura del Código

- `src/app/` -> Enrutamiento por carpetas de Next.js. Contiene páginas principales, layouts, favicon, robots y sitemap.
- `src/components/` -> Componentes de React modulares, clasificados prolijamente en `desktop/`, `mobile/` y `ui/`.
- `src/config/site.ts` -> Archivo de configuración central de metadatos, SEO y enlaces de la marca.
- `src/context/` -> Manejo de estados interactivos globales (Zustand).
- `src/providers/` -> Inyección de proveedores de sistema (Next-Themes, ThemeProvider, etc.).
- `src/lib/` -> Utilidades puras e integraciones seguras de código.

## Inicio Rápido

### Requisitos Previos

- Node.js v18 o superior.
- npm o yarn.

### Instalación de Dependencias

```bash
npm install
```

### Servidor de Desarrollo

Inicia el entorno de desarrollo local con recarga en caliente:

```bash
npm run dev
```

El servidor estará disponible en [http://localhost:3000](http://localhost:3000).

### Compilación para Producción

Compila el proyecto con optimizaciones completas y generación estática estricta:

```bash
npm run build
```

Ejecuta el bundle de producción localmente:

```bash
npm run start
```

### Calidad y Limpieza de Código

Para formatear, comprobar lints y analizar dependencias muertas de forma automatizada:

```bash
npm run agent:sync
```

O individualmente:
- **Eslint**: `npm run lint`
- **Knip (Dead Code)**: `npm run dead-code`
- **Testing**: `npm run test`
