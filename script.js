// Elemento interactivo
const btn = document.getElementById('btnAction');

btn.addEventListener('click', () => {
    alert("¡Bienvenido a El Salvador! Prepárate para una aventura inolvidable en la Tierra de Anfitriones.");
    window.location.href = "#galeria";
});

// Efecto simple al hacer scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    header.style.opacity = window.scrollY > 100 ? "0.9" : "1";
});