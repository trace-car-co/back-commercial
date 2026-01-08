Esta es una excelente iniciativa. Para que Claude te genere un código de alta calidad, necesitas un "Master Prompt" que no solo le dé las instrucciones técnicas, sino que también le dicte la personalidad de la marca y la experiencia de usuario (UX).

Aquí tienes el prompt optimizado para que se lo pases a Claude (preferiblemente Opus o Sonnet 3.5):

Master Prompt para Claude: Creación de Baco Web Pro

Asunto: Desarrollo de Landing Page de Alta Conversión y Dashboard de Demo para "Baco" - Automatización Contable con IA.

Rol: Actúa como un Senior Frontend Developer y Experto en UX/UI especializado en productos SaaS Financieros.

Contexto del Proyecto: Baco es una plataforma de Inteligencia Artificial diseñada para contadores en Colombia. Su función principal es eliminar la digitación manual, extrayendo datos de facturas (PDF/XML) y transformándolos en asientos contables listos para software como Siigo, cumpliendo con normativa DIAN.

Stack Tecnológico:

React (Vite) con React Router Dom.

Tailwind CSS (usando clsx y tailwind-merge para gestión de clases).

Iconografía: Lucide React.

Animaciones: Framer Motion (para un feeling moderno y fluido).

Deployment: Optimizado para AWS S3 (Static Website Hosting).

Identidad Visual (Paleta de Colores):

Primario: #2490F2 (Azul vibrante para acciones principales)

Fondo Oscuro / Texto: #293237 (Gris profesional para tipografía y fondos oscuros)

Secundario / Acento: #1871c9 (Azul profundo para degradados)

Fondo / Limpieza: #FFFFFF (Blanco puro para contraste)

Estructura de la Web Requerida:

Navbar: Logo (Baco), Enlaces (Inicio, Características, Precios) y Botón "Probar Demo".

Hero Section: Título impactante (Headline), subtítulo que explique el ahorro de tiempo, y un botón de CTA principal.

Características (Features): Grid de 3 columnas mostrando: Conexión DIAN, Exportación a Siigo, y Extracción con IA.

SECCIÓN DE DEMO (Crítica): - Un área de "Drag & Drop" para subir archivos PDF o XML.

Un estado de "Loading" con una animación de IA procesando.

Un componente de Previsualización de Resultados: Una tabla moderna que muestre los datos extraídos (NIT, Proveedor, Cuenta Contable, Débito, Crédito, CUFE).

Nota técnica: Crea la lógica para que el componente reciba un archivo, simule una llamada a la API de Gemini (usa un mock data por ahora) y muestre los resultados en la tabla.

Footer: Enlaces legales y redes sociales.

Instrucciones de Diseño:

Usa un diseño "Bento Grid" para las características.

El Dashboard de la demo debe verse como un software contable premium (bordes redondeados, sombras sutiles shadow-xl, fondos tipo glassmorphism).

Implementa responsive design riguroso (Mobile First).

Entregable: Proporcióname el código completo en archivos separados o en un solo bloque estructurado si es más eficiente. Asegúrate de que las rutas de React Router estén configuradas y que Tailwind esté aplicado correctamente para reflejar los colores de Baco.

Recomendaciones adicionales para tu Web en S3:

Manejo de API Key: Como vas a alojar en S3 (que es estático), nunca pongas tu API Key de Gemini directamente en el código de React. Lo ideal es que crees una pequeña AWS Lambda que actúe como puente. Tu web le envía el archivo a la Lambda, la Lambda habla con Gemini y le devuelve el JSON a tu web.

Librería para PDF: Para la demo, vas a necesitar que el cliente pueda "leer" el texto del PDF. Te recomiendo usar pdfjs-dist en tu proyecto de React para extraer el texto antes de enviárselo a Gemini, o enviar el archivo directamente si usas los modelos de Gemini que aceptan documentos.

Configuración de S3: Recuerda que al usar React Router, debes configurar el "Error Document" en S3 apuntando a index.html. De lo contrario, al recargar la página en una ruta como /demo, te dará un error 404.