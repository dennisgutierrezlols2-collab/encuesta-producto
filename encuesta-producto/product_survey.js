// =========================================================
// Encuesta de productos — versión modernizada (Actividad 2)
// Solo usa contenidos del Bloque 1:
//   variables (let / const), arrays, objetos, if / else,
//   for, while, funciones con return, typeof,
//   operaciones básicas con cadenas y números,
//   getElementById, querySelectorAll, textContent,
//   setAttribute / removeAttribute, classList,
//   createElement / appendChild, addEventListener
//   y localStorage con JSON.stringify / JSON.parse.
// No usa break: los ciclos se detienen con su propia condición.
// =========================================================


// ---------- 1. Selección de elementos del DOM ----------
const seccionFormulario = document.getElementById("seccionFormulario");
const formulario = document.getElementById("formEncuesta");
const btnRevisar = document.getElementById("submitBtn");
const seccionResumen = document.getElementById("resumen");
const tituloResumen = document.getElementById("tituloResumen");
const btnEditar = document.getElementById("btnEditar");
const btnConfirmar = document.getElementById("btnConfirmar");
const btnTema = document.getElementById("btnTema");
const btnBorrarHistorial = document.getElementById("btnBorrarHistorial");
const listaHistorial = document.getElementById("listaHistorial");
const totalEncuestas = document.getElementById("totalEncuestas");
const sinRegistros = document.getElementById("sinRegistros");
const aviso = document.getElementById("aviso");
const selectProducto = document.getElementById("productType");
const vistaProducto = document.getElementById("vistaProducto");
const imgProducto = document.getElementById("imgProducto");
const textoProducto = document.getElementById("textoProducto");
const campoComentario = document.getElementById("feedbackText");
const contador = document.getElementById("contador");

// Nombres de las claves que usamos en localStorage
const CLAVE_ENCUESTAS = "encuestas";
const CLAVE_TEMA = "tema";

// Objeto con los datos de cada producto: nombre en español e imagen local (carpeta img/)
const productos = {
  perfume: { nombre: "Perfume", imagen: "img/perfume.svg" },
  cream:   { nombre: "Crema",   imagen: "img/crema.svg" },
  oils:    { nombre: "Aceites", imagen: "img/aceite.svg" }
};

// Array con los id de todos los campos que se validan
const camposValidar = ["name", "age", "email", "job", "designation", "productType", "feedbackText"];

// Caracteres permitidos
const LETRAS = "abcdefghijklmnopqrstuvwxyzáéíóúüñ";
const SEPARADORES_NOMBRE = " -'’";          // espacio, guion y apóstrofes (María-José, O'Brien)
const DIGITOS = "0123456789";

// Aquí se guardan las respuestas mientras el usuario revisa el resumen
let respuestaPendiente = null;


// ---------- 2. Funciones de apoyo para validar ----------

// Devuelve true si el carácter está dentro de la lista indicada
function estaEn(caracter, lista) {
  return lista.indexOf(caracter) !== -1;
}

// Revisa el nombre:
//  - solo letras del español, espacios, guiones y apóstrofes
//  - debe empezar y terminar con una letra
//  - no puede tener dos separadores seguidos (ej.: "Ana  Pérez" o "Ana--José")
// Devuelve el mensaje de error o "" si está bien.
function revisarNombre(nombre) {
  const texto = nombre.toLowerCase();
  let cantidadLetras = 0;
  let mensaje = "";
  let i = 0;

  // El while se detiene solo cuando encuentra un error (mensaje deja de estar vacío)
  while (i < texto.length && mensaje === "") {
    const actual = texto[i];

    if (estaEn(actual, LETRAS)) {
      cantidadLetras++;
    } else if (estaEn(actual, SEPARADORES_NOMBRE)) {
      // un separador no puede ir pegado a otro separador
      if (i > 0 && estaEn(texto[i - 1], SEPARADORES_NOMBRE)) {
        mensaje = "No escribas dos espacios, guiones o apóstrofes seguidos.";
      }
    } else {
      mensaje = "El nombre solo puede tener letras, espacios, guiones (-) y apóstrofes (').";
    }
    i++;
  }

  if (mensaje !== "") {
    return mensaje;
  }
  if (!estaEn(texto[0], LETRAS) || !estaEn(texto[texto.length - 1], LETRAS)) {
    return "El nombre debe empezar y terminar con una letra.";
  }
  if (cantidadLetras < 3) {
    return "El nombre debe tener al menos 3 letras.";
  }
  return "";
}

// Revisa la edad escrita: solo dígitos, sin decimales, entre 15 y 100
function revisarEdad(valor) {
  if (valor === "") {
    return "La edad es obligatoria.";
  }
  // Si tiene punto o coma es un número decimal
  if (estaEn(".", valor) || estaEn(",", valor)) {
    return "La edad no puede tener decimales.";
  }
  // Recorre cada carácter: todos deben ser dígitos (no se aceptan signos ni letras)
  for (let i = 0; i < valor.length; i++) {
    if (!estaEn(valor[i], DIGITOS)) {
      return "Escribe la edad solo con números enteros.";
    }
  }
  const edad = Number(valor);             // conversión explícita a número
  if (edad < 15 || edad > 100) {
    return "La edad debe estar entre 15 y 100 años.";
  }
  return "";
}

// Revisa el formato del correo sin expresiones regulares.
// Reglas básicas:
//  - una sola "@" y sin espacios
//  - texto antes y después de la "@"
//  - sin puntos seguidos ("..")
//  - la parte de antes no empieza ni termina con punto
//  - el dominio tiene un punto, no empieza ni termina con punto o guion
//  - la extensión (lo que va después del último punto) tiene 2 letras o más
function esCorreoValido(correo) {
  let cantidadArrobas = 0;

  for (let i = 0; i < correo.length; i++) {
    if (correo[i] === " ") {
      return false;
    }
    if (correo[i] === "@") {
      cantidadArrobas++;
    }
  }
  if (cantidadArrobas !== 1) {
    return false;
  }
  if (correo.indexOf("..") !== -1) {
    return false;
  }

  // Se separa el correo en dos partes: usuario @ dominio
  const posicionArroba = correo.indexOf("@");
  const usuario = correo.substring(0, posicionArroba);
  const dominio = correo.substring(posicionArroba + 1);

  if (usuario.length === 0 || dominio.length === 0) {
    return false;
  }
  if (usuario[0] === "." || usuario[usuario.length - 1] === ".") {
    return false;
  }

  const primeroDominio = dominio[0];
  const ultimoDominio = dominio[dominio.length - 1];
  if (primeroDominio === "." || primeroDominio === "-" || ultimoDominio === "." || ultimoDominio === "-") {
    return false;
  }

  const posicionPunto = dominio.lastIndexOf(".");
  if (posicionPunto === -1) {
    return false;                      // el dominio no tiene extensión
  }

  const extension = dominio.substring(posicionPunto + 1).toLowerCase();
  if (extension.length < 2) {
    return false;
  }
  // La extensión solo puede tener letras (ej.: com, bo, edu)
  for (let i = 0; i < extension.length; i++) {
    if (!estaEn(extension[i], "abcdefghijklmnopqrstuvwxyz")) {
      return false;
    }
  }
  return true;
}

// Revisa un campo según su id y devuelve el mensaje de error ("" si está bien)
function obtenerError(id) {
  const valor = document.getElementById(id).value.trim();

  if (id === "name") {
    if (valor === "") return "El nombre es obligatorio.";
    return revisarNombre(valor);
  } else if (id === "age") {
    return revisarEdad(valor);
  } else if (id === "email") {
    if (valor === "") return "El correo es obligatorio.";
    if (!esCorreoValido(valor)) return "Escribe un correo válido (ej.: ana@correo.com).";
  } else if (id === "job" || id === "designation") {
    if (valor === "") return "Este campo es obligatorio.";
    if (valor.length < 3) return "Debe tener al menos 3 caracteres.";
  } else if (id === "productType") {
    if (valor === "") return "Selecciona un tipo de producto.";
  } else if (id === "feedbackText") {
    if (valor === "") return "El comentario es obligatorio.";
    if (valor.length < 10) return "El comentario debe tener al menos 10 caracteres.";
  }
  return "";
}

// Pinta el campo en rojo o verde y muestra el mensaje de error
function marcarCampo(id, mensaje) {
  const input = document.getElementById(id);
  const contenedor = document.getElementById("campo-" + id);
  const textoError = document.getElementById("error-" + id);

  textoError.textContent = mensaje;

  if (mensaje !== "") {
    contenedor.classList.add("invalido");
    contenedor.classList.remove("valido");
    input.setAttribute("aria-invalid", "true");
    return false;
  }
  contenedor.classList.remove("invalido");
  contenedor.classList.add("valido");
  input.removeAttribute("aria-invalid");
  return true;
}

// Quita los colores y mensajes de validación de todos los campos
function limpiarValidacion() {
  for (let i = 0; i < camposValidar.length; i++) {
    const id = camposValidar[i];
    document.getElementById("campo-" + id).classList.remove("valido");
    document.getElementById("campo-" + id).classList.remove("invalido");
    document.getElementById("error-" + id).textContent = "";
    document.getElementById(id).removeAttribute("aria-invalid");
  }
}

// Valida todo el formulario; devuelve true si no hay errores
function validarFormulario() {
  let primerError = -1;     // posición del primer campo con error (-1 = ninguno)

  // Se revisan TODOS los campos para mostrar todos los errores a la vez
  for (let i = 0; i < camposValidar.length; i++) {
    const correcto = marcarCampo(camposValidar[i], obtenerError(camposValidar[i]));
    if (!correcto && primerError === -1) {
      primerError = i;
    }
  }

  // Lleva el cursor al primer campo con error
  if (primerError !== -1) {
    document.getElementById(camposValidar[primerError]).focus();
    return false;
  }
  return true;
}

// Validación en tiempo real
// - blur: al salir del campo
// - input / change: mientras se corrige un campo que ya fue revisado,
//   así el mensaje de error desaparece apenas el dato es correcto
function activarValidacionEnVivo(id) {
  const campo = document.getElementById(id);
  const contenedor = document.getElementById("campo-" + id);

  campo.addEventListener("blur", function () {
    marcarCampo(id, obtenerError(id));
  });

  function revisarSiYaFueMarcado() {
    if (contenedor.classList.contains("invalido") || contenedor.classList.contains("valido")) {
      marcarCampo(id, obtenerError(id));
    }
  }
  campo.addEventListener("input", revisarSiYaFueMarcado);
  campo.addEventListener("change", revisarSiYaFueMarcado);
}

for (let i = 0; i < camposValidar.length; i++) {
  activarValidacionEnVivo(camposValidar[i]);
}


// ---------- 3. Vista previa del producto con imagen local ----------
function actualizarVistaProducto() {
  const elegido = productos[selectProducto.value];

  if (elegido) {
    imgProducto.setAttribute("src", elegido.imagen);
    imgProducto.setAttribute("alt", "Imagen de " + elegido.nombre);
    textoProducto.textContent = "Vas a opinar sobre: " + elegido.nombre;
    vistaProducto.removeAttribute("hidden");
  } else {
    // sin selección: se oculta la vista previa
    vistaProducto.setAttribute("hidden", "");
    imgProducto.setAttribute("alt", "");
    textoProducto.textContent = "";
  }
}

selectProducto.addEventListener("change", actualizarVistaProducto);


// ---------- 4. Contador de caracteres del comentario ----------
function actualizarContador() {
  contador.textContent = campoComentario.value.length + " / 300";
}

campoComentario.addEventListener("input", actualizarContador);


// ---------- 5. Mensajes de estado ----------
// tipo "exito" (verde) o "info" (neutro)
function mostrarAviso(mensaje, tipo) {
  aviso.textContent = mensaje;
  if (tipo === "info") {
    aviso.classList.add("info");
  } else {
    aviso.classList.remove("info");
  }
  aviso.removeAttribute("hidden");
}

function ocultarAviso() {
  aviso.setAttribute("hidden", "");
}


// ---------- 6. Resumen antes de enviar ----------
function revisarRespuestas() {
  ocultarAviso();

  if (!validarFormulario()) {
    return; // si hay errores no se muestra el resumen
  }

  // Objeto con las respuestas
  respuestaPendiente = {
    nombre: document.getElementById("name").value.trim(),
    edad: document.getElementById("age").value.trim(),
    correo: document.getElementById("email").value.trim(),
    ocupacion: document.getElementById("job").value.trim(),
    cargo: document.getElementById("designation").value.trim(),
    producto: selectProducto.value,
    comentario: campoComentario.value.trim(),
    fecha: new Date().toLocaleString("es-BO")   // fecha y hora actual
  };

  // MODIFICADO: textContent en lugar de innerHTML (contenido de texto seguro)
  document.getElementById("userName").textContent = respuestaPendiente.nombre;
  document.getElementById("userAge").textContent = respuestaPendiente.edad + " años";
  document.getElementById("userEmail").textContent = respuestaPendiente.correo;
  document.getElementById("userJob").textContent = respuestaPendiente.ocupacion;
  document.getElementById("userDesignation").textContent = respuestaPendiente.cargo;
  document.getElementById("userProductChoice").textContent = productos[respuestaPendiente.producto].nombre;
  document.getElementById("userFeedback").textContent = respuestaPendiente.comentario;

  // Ocultar el formulario y mostrar el resumen
  seccionFormulario.setAttribute("hidden", "");
  seccionResumen.removeAttribute("hidden");
  tituloResumen.focus();      // el teclado y el lector de pantalla pasan al resumen
}

btnRevisar.addEventListener("click", revisarRespuestas);

// Navegación con teclado: Enter en cualquier campo (menos el comentario,
// donde Enter sirve para cambiar de línea) también revisa las respuestas
formulario.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter" && evento.target.tagName !== "TEXTAREA" && evento.target.tagName !== "BUTTON") {
    revisarRespuestas();
  }
});

// Botón "Editar": vuelve al formulario sin perder lo escrito
btnEditar.addEventListener("click", function () {
  respuestaPendiente = null;          // se volverá a crear al revisar de nuevo
  seccionResumen.setAttribute("hidden", "");
  seccionFormulario.removeAttribute("hidden");
  document.getElementById("name").focus();
});

// Botón "Confirmar": guarda la encuesta en localStorage
btnConfirmar.addEventListener("click", function () {
  // Evita confirmar una encuesta que no existe
  if (respuestaPendiente === null) {
    mostrarAviso("Primero completa y revisa el formulario.", "info");
    return;
  }

  const encuestas = leerEncuestas();
  encuestas.push(respuestaPendiente);   // agrega al final del array
  guardarEncuestas(encuestas);
  const nombre = respuestaPendiente.nombre;
  respuestaPendiente = null;

  // Limpiar el formulario y quitar los colores de validación
  formulario.reset();
  limpiarValidacion();
  actualizarContador();
  actualizarVistaProducto();

  seccionResumen.setAttribute("hidden", "");
  seccionFormulario.removeAttribute("hidden");

  mostrarHistorial();
  mostrarAviso("¡Gracias, " + nombre + "! Tu encuesta se guardó correctamente.", "exito");
  document.getElementById("name").focus();
});


// ---------- 7. Persistencia con localStorage ----------
// localStorage solo guarda texto, por eso el array de objetos
// se convierte a texto con JSON.stringify y se recupera con JSON.parse.

function leerEncuestas() {
  const texto = localStorage.getItem(CLAVE_ENCUESTAS);
  if (texto === null) {
    return [];                       // todavía no hay nada guardado
  }

  let datos;
  // Si alguien modificó el dato a mano y ya no es JSON válido,
  // JSON.parse produce un error; try/catch evita que la página deje de funcionar.
  try {
    datos = JSON.parse(texto);
  } catch (error) {
    return [];
  }

  // Debe ser un array (objeto con la propiedad length numérica)
  if (typeof datos !== "object" || datos === null || typeof datos.length !== "number") {
    return [];
  }
  return datos;
}

function guardarEncuestas(encuestas) {
  localStorage.setItem(CLAVE_ENCUESTAS, JSON.stringify(encuestas));
}

// Convierte un valor guardado en texto seguro para mostrar
function comoTexto(valor) {
  if (typeof valor === "string" || typeof valor === "number") {
    return "" + valor;
  }
  return "";
}

// Crea el <article> de una encuesta del historial
function crearItemEncuesta(e) {
  let datosProducto = productos[e.producto];
  if (!datosProducto) {
    datosProducto = productos.perfume;   // valor por defecto si el dato es desconocido
  }

  const articulo = document.createElement("article");
  articulo.classList.add("item-encuesta");

  const imagen = document.createElement("img");
  imagen.setAttribute("src", datosProducto.imagen);
  imagen.setAttribute("alt", datosProducto.nombre);

  const contenido = document.createElement("div");

  const titulo = document.createElement("h3");
  titulo.textContent = comoTexto(e.nombre) + " — " + datosProducto.nombre;

  const detalle = document.createElement("p");
  detalle.textContent = comoTexto(e.cargo) + " (" + comoTexto(e.ocupacion) + ") · " + comoTexto(e.fecha);

  const comentario = document.createElement("p");
  comentario.textContent = "“" + comoTexto(e.comentario) + "”";

  contenido.appendChild(titulo);
  contenido.appendChild(detalle);
  contenido.appendChild(comentario);
  articulo.appendChild(imagen);
  articulo.appendChild(contenido);
  return articulo;
}

// Dibuja el historial; el contador muestra cuántas encuestas se dibujaron
function mostrarHistorial() {
  const encuestas = leerEncuestas();
  let cantidad = 0;

  listaHistorial.textContent = "";              // borra lo que había

  // Se recorre de atrás hacia adelante para mostrar primero la más reciente
  let i = encuestas.length - 1;
  while (i >= 0) {
    const e = encuestas[i];
    // Solo se dibujan registros que sean objetos (se ignoran datos dañados)
    if (typeof e === "object" && e !== null) {
      listaHistorial.appendChild(crearItemEncuesta(e));
      cantidad++;
    }
    i--;
  }

  totalEncuestas.textContent = cantidad;

  if (cantidad === 0) {
    sinRegistros.removeAttribute("hidden");
    btnBorrarHistorial.setAttribute("disabled", "");
  } else {
    sinRegistros.setAttribute("hidden", "");
    btnBorrarHistorial.removeAttribute("disabled");
  }
}

// Borrar todo el historial, con confirmación previa
btnBorrarHistorial.addEventListener("click", function () {
  const seguro = confirm("¿Seguro que deseas borrar todas las encuestas guardadas? Esta acción no se puede deshacer.");
  if (seguro) {
    localStorage.removeItem(CLAVE_ENCUESTAS);
    mostrarHistorial();
    mostrarAviso("Se borró el historial de encuestas.", "exito");
  } else {
    mostrarAviso("Operación cancelada: no se borró ninguna encuesta.", "info");
  }
});


// ---------- 8. Tema claro / oscuro (también se guarda) ----------
function aplicarTema(tema) {
  if (tema === "oscuro") {
    document.body.classList.add("tema-oscuro");
    btnTema.textContent = "☀️ Tema claro";
  } else {
    document.body.classList.remove("tema-oscuro");
    btnTema.textContent = "🌙 Tema oscuro";
  }
}

btnTema.addEventListener("click", function () {
  let nuevoTema = "oscuro";
  if (document.body.classList.contains("tema-oscuro")) {
    nuevoTema = "claro";
  }
  aplicarTema(nuevoTema);
  localStorage.setItem(CLAVE_TEMA, nuevoTema);
});


// ---------- 9. Al cargar la página ----------
// El <script> está al final del <body>, así el DOM ya existe
aplicarTema(localStorage.getItem(CLAVE_TEMA));
mostrarHistorial();
