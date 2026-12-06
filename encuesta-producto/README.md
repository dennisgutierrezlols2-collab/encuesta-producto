# Encuesta de Productos — Luxury Brand (versión modernizada)

Actividad 2 de **Diseño Web II** (UPDS). Modernización de un proyecto frontend existente,
respetando los contenidos del **Bloque 1: JavaScript como lenguaje del lado frontend**.

## Proyecto original
- Repositorio: [sehrishjaved19/learn-javascript](https://github.com/sehrishjaved19/learn-javascript)
- Carpeta: `11_lab_product_survey` (encuesta de productos de lujo en HTML, CSS y JavaScript)

## Tecnologías utilizadas
- **HTML5** semántico (`header`, `main`, `section`, `form`, `fieldset`, `figure`, `article`, `footer`) con atributos de accesibilidad (ARIA).
- **CSS3**: variables CSS, modelo de caja, Flexbox, CSS Grid, transiciones, animaciones, media queries y tema oscuro.
- **JavaScript** (nivel Bloque 1): variables, funciones, `if/else`, `for`, `while`, arrays, objetos, manejo del DOM, eventos y `localStorage`.
- Sin frameworks ni librerías externas. Imágenes SVG locales.

## Estructura de carpetas
```
encuesta-producto/
├── index.html            Estructura de la página (en español)
├── product_survey.css    Estilos: variables, responsive, animaciones, tema oscuro
├── product_survey.js     Lógica: validación, resumen, historial, tema
├── README.md             Este archivo
└── img/
    ├── logo.svg          Logo de la marca (también es el ícono de la pestaña)
    ├── perfume.svg       Imagen del producto Perfume
    ├── crema.svg         Imagen del producto Crema
    └── aceite.svg        Imagen del producto Aceites
```

## Cómo ejecutarlo (Visual Studio Code + Live Server)
1. Abrir la carpeta `encuesta-producto` en Visual Studio Code (**Archivo → Abrir carpeta**).
2. Instalar la extensión **Live Server** (Ritwick Dey) desde el panel de extensiones, si no está instalada.
3. Clic derecho sobre `index.html` → **Open with Live Server**.
4. El navegador abre la página (normalmente en `http://127.0.0.1:5500/index.html`).
5. Para ver mensajes o errores: `F12` → pestaña **Consola**.

También funciona abriendo `index.html` con doble clic en el navegador.

## Problemas del código original
1. El archivo `product_survey.js` **no estaba enlazado**; la lógica estaba repetida dentro del HTML.
2. El HTML usaba la clase `container` y el CSS estilizaba `.survey-container`: **la tarjeta nunca recibía su estilo**.
3. No había `<form>`: los atributos `required` no servían y se podía enviar todo vacío.
4. Usaba `innerHTML` con datos del usuario (se podía insertar HTML desde el formulario).
5. Presionar Enter en cualquier parte, incluso en el comentario, enviaba la encuesta.
6. Sin `lang`, sin `viewport`, saltos de línea `<br>` para maquetar y textos en inglés.

## Modificaciones realizadas

### HTML
- Estructura semántica completa y textos en español.
- Cada `label` asociado a su campo con `for` / `id`.
- Atributos `name`, `autocomplete`, `required`, `min`, `max`, `step`, `maxlength` e `inputmode`.
- Mensajes de error con `aria-describedby` y `aria-live`.
- Aviso de privacidad: los datos solo se guardan en el navegador.
- JavaScript y CSS en archivos externos; el script va al final del `body`.

### CSS
- Paleta azul, blanco y gris centralizada en **variables CSS**.
- **Tema oscuro** cambiando solo las variables, con contraste revisado.
- **Animaciones** de entrada y "sacudida" en campos con error; **transiciones** solo en las propiedades necesarias.
- Estados `hover`, `focus` y `focus-visible`; campos válidos con borde verde y ✔.
- **Responsive** con media query: en celular el resumen pasa a una columna y los botones se apilan, sin scroll horizontal.

### JavaScript
- **Validación** con mensajes por campo:
  - Nombre con letras del español, espacios, guiones y apóstrofes.
  - Edad entera entre 15 y 100.
  - Correo con reglas básicas, sin expresiones regulares.
  - Ocupación, cargo, producto y comentario obligatorios.
- **Validación en vivo**: el error desaparece apenas se corrige el dato.
- **Resumen antes de enviar**, con botones Editar (sin perder datos) y Confirmar.
- **Historial en `localStorage`**: persiste al recargar, tiene contador, botón "Borrar todo" con confirmación y tolera datos dañados.
- **Tema claro/oscuro** guardado en `localStorage`.
- **Vista previa del producto** con imagen local y **contador de caracteres**.
- Navegación con teclado: Enter revisa las respuestas.
- Se usa `textContent`, nunca `innerHTML`, para mostrar los datos del usuario.

## ¿Por qué es una modernización?
No se rehízo el proyecto desde cero: se conservaron la idea, los campos y los nombres de archivo del original,
y sobre esa base se aplicaron prácticas actuales de desarrollo web:
- estructura semántica y accesible;
- separación de HTML, CSS y JavaScript;
- diseño adaptable a celulares;
- validación del lado del cliente;
- persistencia de datos en el navegador;
- protección frente a la inserción de HTML.

El resultado cumple la misma función, pero es más usable, más seguro y más fácil de mantener.

## Vinculación con el ODS 8 (texto para el informe)
El Objetivo de Desarrollo Sostenible 8, *Trabajo decente y crecimiento económico*, promueve la productividad mediante
la innovación tecnológica y el apoyo a las pequeñas y medianas empresas. Esta encuesta modernizada es una herramienta
de bajo costo: cualquier emprendimiento puede usarla, sin servidor ni licencias, para conocer la opinión de sus clientes
y mejorar sus productos. A su vez, el proceso de modernizar un código existente desarrolla competencias muy demandadas
en el mercado laboral tecnológico:
- leer y comprender código ajeno;
- corregir errores;
- aplicar accesibilidad y diseño adaptable.

Estas competencias aportan a la empleabilidad y al trabajo decente de los futuros profesionales en sistemas.
