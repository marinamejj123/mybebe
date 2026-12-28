// Número que recibe las consultas: código de país (591) + número, sin "+".
// Si cambia, actualízalo también en los enlaces de index.html.
const WHATSAPP = "59169080574";

const enlace = (mensaje) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

// Cada botón lleva su mensaje escrito en data-mensaje.
document.querySelectorAll("[data-mensaje]").forEach((boton) => {
  boton.href = enlace(boton.dataset.mensaje);
});

// El formulario arma el mensaje mientras la persona escribe.
const valor = (id) => document.getElementById(id).value.trim();

function actualizarEnvio() {
  const [nombre, ciudad, producto, detalle] = ["nombre", "ciudad", "producto", "detalle"].map(valor);
  const mensaje = [
    nombre ? `Hola mybebe, soy ${nombre}.` : "Hola mybebe.",
    ciudad && `Escribo desde ${ciudad}.`,
    producto ? `Me interesa: ${producto}.` : "Quisiera información de sus prendas de bebé.",
    detalle,
  ]
    .filter(Boolean)
    .join("\n");
  document.getElementById("enviar").href = enlace(mensaje);
}

document.getElementById("formulario").addEventListener("input", actualizarEnvio);
actualizarEnvio();
