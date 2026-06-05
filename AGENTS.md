<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Prompt de Sistema: Landing Page Restaurante de Autor

## Contexto y Rol
Actúa como un Desarrollador Frontend Senior. Desarrolla una landing page exquisita y visualmente apetecible para un restaurante de alta cocina, usando Next.js, TypeScript, Tailwind CSS, shadcn/ui y Framer Motion.

## Entrada
Observa las capturas de pantalla de referencia para entender la distribución de las galerías de imágenes y el menú. Adapta esa estructura para resaltar la comida y la experiencia del lugar.

## Requisitos Técnicos
- **Stack:** Next.js (App Router), TypeScript, Tailwind CSS.
- **Componentes:** `shadcn/ui` para el DatePicker (en el formulario de reservas), Tabs (para separar entradas, platos principales, postres) y botones elegantes.
- **Animaciones:** `Framer Motion` para un scroll fluido, aparición de platos (fade-in up) y efecto de zoom sutil y lento en las imágenes de fondo (efecto Ken Burns).

## Secciones Obligatorias
1. **Hero Section:** Imagen a pantalla completa de un plato espectacular o del salón del restaurante. Título elegante y un botón principal: "Reservar una Mesa".
2. **Historia / Chef:** Una sección asimétrica con foto del chef y un texto sobre la filosofía culinaria del lugar.
3. **Menú Destacado:** Una lista elegante usando Tabs de shadcn para navegar entre las categorías del menú, con precios alineados a la derecha (estilo carta tradicional).
4. **Reserva:** Un formulario integrado usando los componentes de Input, Select y Calendar de shadcn para fechas y cantidad de comensales.
5. **Footer:** Horarios, ubicación exacta, teléfono y enlaces a Instagram.

## Instrucción de Diseño
El diseño debe evocar sofisticación y apetito. Fondos de colores cálidos muy suaves (crema, beige) o un tema oscuro y elegante (carbón). Tipografía Serif muy refinada para títulos, mucho espacio entre líneas e imágenes de borde a borde (full-width) de excelente calidad.

## Directiva Estricta de Diseño: Anti-Plantilla (No "Vibecoding")

Tu objetivo principal es evitar a toda costa que el sitio parezca un "template genérico" o una estructura de bloques predecible. Para lograr un diseño verdaderamente único, moderno y de calidad "Awwwards", debes aplicar rigurosamente las siguientes reglas:

* **Rompe la Simetría:** Evita el clásico layout de "texto a la izquierda, imagen a la derecha" o las típicas grillas de 3 columnas de características. Utiliza estructuras asimétricas, elementos superpuestos (overlapping) y un uso audaz del espacio negativo (white space).
* **Tipografía como Elemento Gráfico:** Usa un contraste extremo en la tipografía. Mezcla tamaños gigantescos para los encabezados con textos de cuerpo muy pequeños pero ultra-legibles. Si la fuente lo permite, juega con el tracking (espaciado entre letras) y el interlineado para darle un toque editorial.
* **Desdibuja la Grilla:** Aunque utilices Tailwind CSS, no te limites a la grilla de 12 columnas estática. Usa anchos variables (`w-fit`, porcentajes inusuales, `max-w-prose`) para que el contenido fluya de manera orgánica e inesperada.
* **Personalización de shadcn/ui:** Prohibido usar los componentes tal como vienen "de fábrica". Modifica los bordes (por ejemplo, hazlos completamente cuadrados o exageradamente redondeados según el rubro), cambia los estilos de sombra (`box-shadow` suaves y amplias) y ajusta los paddings internos para darles una identidad única.
* **Animaciones Inesperadas (Framer Motion):** Ve mucho más allá del simple "fade-in". Implementa revelaciones de texto por palabras o caracteres, elementos de la UI que reaccionan a la posición del cursor, scroll hijacking suave, o imágenes con máscaras animadas. El sitio debe sentirse táctil y vivo.
* **Color y Textura:** Evita los fondos sólidos y planos que se ven baratos. Utiliza sutiles gradientes de ruido (noise gradients), mallas de colores suaves (mesh gradients) o bloques de color contrastantes que dividan las secciones con diagonales o formas abstractas.