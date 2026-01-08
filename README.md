# Back Contable Web

Landing page comercial con demo interactivo para Back Contable - Plataforma de automatización contable con IA.

## 🚀 Características

- **Landing Page Moderna**: Diseño profesional con animaciones fluidas usando Framer Motion
- **Demo Interactiva**: Sistema de drag & drop para subir facturas PDF/XML
- **Diseño Responsive**: Mobile-first, optimizado para todos los dispositivos
- **React + Vite**: Stack moderno para desarrollo rápido
- **Tailwind CSS**: Estilizado con la paleta de colores de Baco
- **Optimizado para S3**: Build estático listo para AWS S3

## 🎨 Paleta de Colores

- **Primario**: `#2490F2` - Azul vibrante
- **Secundario**: `#1871c9` - Azul profundo
- **Dark**: `#293237` - Gris profesional
- **Light**: `#FFFFFF` - Blanco

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🏗️ Estructura del Proyecto

```
src/
├── components/
│   ├── Navbar.jsx          # Barra de navegación
│   ├── Hero.jsx            # Sección principal
│   ├── Features.jsx        # Grid de características
│   ├── DemoSection.jsx     # Demo para landing
│   ├── Pricing.jsx         # Planes de precios
│   └── Footer.jsx          # Pie de página
├── pages/
│   ├── Home.jsx            # Página principal
│   └── Demo.jsx            # Página de demo completa
├── lib/
│   └── utils.js            # Utilidades (cn function)
├── App.jsx                 # Router principal
├── main.jsx                # Entry point
└── index.css               # Estilos globales
```

## 🚀 Deployment en AWS S3

### 1. Build del proyecto

```bash
npm run build
```

### 2. Configurar S3 Bucket

1. Crear un bucket en S3
2. Habilitar "Static website hosting"
3. En "Index document" y "Error document", poner: `index.html`
4. Configurar permisos públicos y bucket policy

### 3. Subir archivos

```bash
# Usando AWS CLI
aws s3 sync dist/ s3://tu-bucket-name --delete
```

### 4. Configurar CloudFront (Recomendado)

Para mejor rendimiento y HTTPS:
- Crear distribución de CloudFront
- Origin: Tu bucket S3
- Configurar Error Pages: 404 → /index.html (para React Router)

## 🔑 Notas sobre la API Key de Gemini

**IMPORTANTE**: Este es un proyecto estático para S3. Para integrar la API de Gemini en producción:

1. **NO incluyas la API Key en el código del frontend**
2. **Usa AWS Lambda** como backend serverless:
   - La web envía el archivo a Lambda
   - Lambda procesa con Gemini
   - Lambda devuelve el resultado

### Arquitectura Recomendada

```
Frontend (S3) → API Gateway → Lambda → Gemini API → Lambda → Frontend
```

## 📄 Configuración para React Router en S3

En la configuración de "Static website hosting" del bucket:

- **Index document**: `index.html`
- **Error document**: `index.html`

Esto permite que React Router maneje las rutas correctamente.

## 🛠️ Tecnologías

- **React 18** - Framework UI
- **Vite** - Build tool
- **React Router Dom** - Navegación
- **Tailwind CSS** - Estilos
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos
- **clsx + tailwind-merge** - Utilidades de clases

## 📝 Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build para producción
- `npm run preview` - Preview del build local

## 🎯 Próximos Pasos

1. **Conectar con Lambda**: Implementar backend serverless para Gemini
2. **Analytics**: Agregar Google Analytics o similar
3. **SEO**: Implementar meta tags y sitemap
4. **Testing**: Agregar tests con Vitest
5. **CI/CD**: Automatizar deployment con GitHub Actions

## 📞 Contacto

Para más información sobre Back Contable:
- Web: [backcontable.com](https://backcontable.com)
- Email: info@backcontable.com

---

Desarrollado con ❤️ para contadores en Colombia
