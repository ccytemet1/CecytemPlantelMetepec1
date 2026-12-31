let currentSlideIndex = 0;
const slides = document.querySelectorAll('.banner-slide');

function showSlide(index) {
    if (slides.length === 0) return;

    slides.forEach(slide => slide.classList.remove('active'));

    if (index >= slides.length) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = slides.length - 1;
    else currentSlideIndex = index;

    slides[currentSlideIndex].classList.add('active');
}

function moveBannerSlide(step) {
    showSlide(currentSlideIndex + step);
}

if (slides.length > 1) {
    setInterval(() => {
        moveBannerSlide(1);
    }, 6000);
}

document.addEventListener("DOMContentLoaded", function () {
    // 1. Elementos de Navegación
    const menuToggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('menu');
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    const btnIrArriba = document.getElementById('btn-ir-arriba');

    if (menuToggle && menu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            menu.classList.toggle('active');
        });
    }

    if (dropdownToggle && dropdownMenu) {
        dropdownToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropdownMenu.classList.toggle('active');
        });
    }

    document.addEventListener('click', (e) => {
        if (menu && menu.classList.contains('active') && !menu.contains(e.target) && e.target !== menuToggle) {
            menu.classList.remove('active');
        }
        if (dropdownMenu && dropdownMenu.classList.contains('active') && !dropdownMenu.contains(e.target) && e.target !== dropdownToggle) {
            dropdownMenu.classList.remove('active');
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                    if (menu) menu.classList.remove('active');
                    if (dropdownMenu) dropdownMenu.classList.remove('active');
                }
            }
        });
    });

    // 2. Lógica de Modales (Servicio Social si existe)
    const modalSS = document.getElementById('modal-servicio-social');
    const btnSS = document.getElementById('btn-servicio-social');
    const btnAbrirSSModal = document.getElementById('btn-abrir-ss-modal');
    const btnCerrarSS = document.getElementById('cerrar-modal-ss');
    const btnEntendidoSS = document.getElementById('btn-entendido-ss');

    const abrirModalSS = (e) => {
        if (!modalSS) return;
        e.preventDefault();
        if (dropdownMenu) dropdownMenu.classList.remove('active');
        modalSS.classList.add('active');
    };

    const cerrarModalSS = () => {
        if (modalSS) modalSS.classList.remove('active');
    };

    if (btnSS && modalSS) btnSS.addEventListener('click', abrirModalSS);
    if (btnAbrirSSModal && modalSS) btnAbrirSSModal.addEventListener('click', abrirModalSS);
    if (btnCerrarSS) btnCerrarSS.addEventListener('click', cerrarModalSS);
    if (btnEntendidoSS) btnEntendidoSS.addEventListener('click', cerrarModalSS);

    if (modalSS) {
        modalSS.addEventListener('click', (e) => {
            if (e.target === modalSS) cerrarModalSS();
        });
    }

    // 3. Mascota Oficial desde el Submenú
    const btnMascota = document.getElementById('btn-mascota-tramite');
    const seccionMascota = document.getElementById('mascota');

    if (btnMascota && seccionMascota) {
        btnMascota.addEventListener('click', (e) => {
            e.preventDefault();
            if (dropdownMenu) dropdownMenu.classList.remove('active');
            seccionMascota.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // 4. Visor de Imágenes (Modal Visor)
    const modalVisor = document.getElementById('modal-visor');
    const imagenAmpliada = document.getElementById('imagen-ampliada');
    const btnCerrarVisor = document.getElementById('cerrar-modal');
    const imagenesPosteres = document.querySelectorAll('.imagen-poster');

    imagenesPosteres.forEach(img => {
        img.addEventListener('click', () => {
            if (modalVisor && imagenAmpliada) {
                imagenAmpliada.src = img.src;
                imagenAmpliada.alt = img.alt;
                modalVisor.classList.add('active');
            }
        });
    });

    if (btnCerrarVisor && modalVisor) {
        btnCerrarVisor.addEventListener('click', () => modalVisor.classList.remove('active'));
    }
    if (modalVisor) {
        modalVisor.addEventListener('click', (e) => {
            if (e.target === modalVisor) modalVisor.classList.remove('active');
        });
    }

    // 5. Botón Ir Arriba
    if (btnIrArriba) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 200) {
                btnIrArriba.classList.add('visible');
            } else {
                btnIrArriba.classList.remove('visible');
            }
        });
    }

    // 6. Evitar arrastre accidental en imágenes
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('dragstart', (e) => e.preventDefault());
    });

    // 7. Manejo del Modal de Inicio
    const modalInicio = document.getElementById('modal-inicio');
    const btnCerrarInicio = document.getElementById('cerrar-modal-inicio');
    const btnEntendidoInicio = document.getElementById('btn-entendido-inicio');
    const btnInicioMenu = document.querySelector('.btn-inicio-modal');

    const cerrarInicio = () => {
        if (modalInicio) modalInicio.classList.remove('active');
    };

    if (btnCerrarInicio) btnCerrarInicio.addEventListener('click', cerrarInicio);
    if (btnEntendidoInicio) btnEntendidoInicio.addEventListener('click', cerrarInicio);

    if (modalInicio) {
        modalInicio.addEventListener('click', (e) => {
            if (e.target === modalInicio) cerrarInicio();
        });
    }

    if (btnInicioMenu && modalInicio) {
        btnInicioMenu.addEventListener('click', (e) => {
            e.preventDefault();
            modalInicio.classList.add('active');
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
  const banner = document.querySelector(".cierre-anio-banner");
  const texto = document.querySelector(".cierre-anio-texto");
  if (!banner || !texto) return;

  const hoy = new Date();
  const mes = hoy.getMonth(); // 11 = diciembre, 0 = enero
  const dia = hoy.getDate();

  if (mes === 0 && dia <= 7) {
    texto.textContent = "¡Feliz Año Nuevo 2027! Arrancamos un nuevo ciclo en CECyTEM Metepec I.";
  } else if (!(mes === 11 && dia >= 20)) {
    banner.style.display = "none";
  }
});