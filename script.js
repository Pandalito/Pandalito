// TEMA CLARO / OSCURO
const raiz = document.documentElement;          // la etiqueta <html>
const btnTema = document.querySelector(".tema");

btnTema.addEventListener("click", () => {
    // si ahora es oscuro pasa a claro, y al revés
    const nuevo = raiz.dataset.theme === "dark" ? "light" : "dark";
    raiz.dataset.theme = nuevo;                 // el CSS cambia los colores solo
    localStorage.setItem("tema", nuevo);        // se guarda para la próxima visita
});

// MENÚ DEL MÓVIL
const btnMenu = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");

// abrir = true abre el menú, abrir = false lo cierra
function abrirCerrarMenu(abrir) {
    menu.classList.toggle("nav--abierto", abrir);          // muestra u oculta el menú
    btnMenu.classList.toggle("menu-btn--abierto", abrir);  // cambia ☰ por ✕
    raiz.classList.toggle("menu-abierto", abrir);          // bloquea el scroll de la página
    btnMenu.setAttribute("aria-expanded", String(abrir));
    btnMenu.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
}

// el botón ☰ / ✕ alterna: si estaba cerrado abre, si estaba abierto cierra
btnMenu.addEventListener("click", () => {
    abrirCerrarMenu(!menu.classList.contains("nav--abierto"));
});

// al tocar un enlace del menú, se cierra y la página va a esa sección
document.querySelectorAll(".nav__link").forEach(enlace => {
    enlace.addEventListener("click", () => abrirCerrarMenu(false));
});

// ENLACE ACTIVO: subraya el enlace de la sección que se está viendo
const secciones = document.querySelectorAll(".pantalla");
const enlaces = document.querySelectorAll(".nav__link");

// rootMargin recorta la ventana a una línea en el centro de la pantalla:
// la sección que cruza esa línea es la que el usuario está viendo
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (!entrada.isIntersecting) return;
        enlaces.forEach(enlace => {
            const activo = enlace.getAttribute("href") === "#" + entrada.target.id;
            enlace.classList.toggle("nav__link--activo", activo);
            if (activo) {
                enlace.setAttribute("aria-current", "true");
            } else {
                enlace.removeAttribute("aria-current");
            }
        });
    });
}, { rootMargin: "-50% 0px -50% 0px" });

secciones.forEach(seccion => observador.observe(seccion));