// ================================
// CLÍNICA SALUDPLUS - script.js
// ================================

// 1) Confirmación al reservar cita
const formCita = document.getElementById("formCita");
const mensajeCita = document.getElementById("mensajeCita");

formCita.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const fecha = document.getElementById("fecha").value;
  const especialidad = document.getElementById("especialidad").value;

  if (!nombre || !telefono || !fecha || !especialidad) {
    mensajeCita.style.color = "red";
    mensajeCita.textContent = "⚠️ Por favor complete todos los campos.";
    return;
  }

  mensajeCita.style.color = "green";
  mensajeCita.textContent =
    `✅ ¡Gracias ${nombre}! Su cita de ${especialidad} fue registrada para el ${fecha}. Le llamaremos al ${telefono}.`;

  // Guardar en localStorage (opcional)
  const citas = JSON.parse(localStorage.getItem("citas")) || [];
  citas.push({ nombre, telefono, fecha, especialidad });
  localStorage.setItem("citas", JSON.stringify(citas));

  formCita.reset();
});

// 2) Menú suave al hacer clic en los enlaces del nav
document.querySelectorAll('nav a').forEach((enlace) => {
  enlace.addEventListener("click", (e) => {
    const destino = document.querySelector(enlace.getAttribute("href"));
    if (destino) {
      e.preventDefault();
      destino.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// 3) Mensaje de bienvenida al cargar la página
window.addEventListener("load", () => {
  console.log("Bienvenido a la Clínica SaludPlus 🏥");
});

// 4) Resaltar la sección visible mientras se navega
const secciones = document.querySelectorAll("section");
const enlacesNav = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let actual = "";
  secciones.forEach((sec) => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) {
      actual = sec.getAttribute("id");
    }
  });

  enlacesNav.forEach((a) => {
    a.style.color = a.getAttribute("href") === `#${actual}` ? "#ffd60a" : "white";
  });
});