// ====================== DATOS ======================
// Mensajes para la marquesina (vida submarina)
const mensajesSubmarinos = [
    "🌊 El 71% de la superficie terrestre está cubierta por océanos.",
    "🐠 Los caballitos de mar son los únicos animales donde el macho da a luz.",
    "🐙 El pulpo tiene tres corazones y su sangre es azul.",
    "🐋 Las ballenas jorobadas cantan canciones que duran hasta 20 minutos.",
    "🪸 Los arrecifes de coral albergan el 25% de las especies marinas.",
    "🦑 El calamar gigante puede medir hasta 13 metros de largo.",
    "🐢 Las tortugas marinas pueden vivir más de 100 años.",
    "✨ La fosa de las Marianas es el punto más profundo del océano: ~11 km.",
    "🧽 Las esponjas marinas son animales que existen desde hace 600 millones de años.",
    "🐬 Los delfines se llaman entre sí por silbidos únicos (nombres)."
];

// Imágenes para el carrusel (todas de Unsplash - vida submarina)
const imagenesCarrusel = [
    {
        url: "https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?q=80&w=1470&auto=format",
        caption: "Arrecife de coral vibrante"
    },
    {
        url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=1470&auto=format",
        caption: "Banco de peces tropicales"
    },
    {
        url: "https://images.unsplash.com/photo-1551243261-3e77e0bfd22f?q=80&w=1470&auto=format",
        caption: "Tortuga marina en su hábitat"
    },
    {
        url: "https://images.unsplash.com/photo-1535594429907-cfdb80494caa?q=80&w=1470&auto=format",
        caption: "Medusas bioluminiscentes"
    },
    {
        url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1470&auto=format",
        caption: "Exploración submarina"
    },
    {
        url: "https://images.unsplash.com/photo-1570481662006-a3a1374699e8?q=80&w=1472&auto=format",
        caption: "Mantarraya gigante"
    }
];

// ====================== MARQUESINA ======================
function construirMarquesina() {
    const marqueeContainer = document.getElementById('marqueeText');
    if (!marqueeContainer) return;
    let contenido = '';
    // Duplicamos los mensajes para efecto infinito
    const mensajesDobles = [...mensajesSubmarinos, ...mensajesSubmarinos];
    mensajesDobles.forEach(msg => {
        contenido += `<span><i class="fas fa-fish"></i> ${msg}</span>`;
    });
    marqueeContainer.innerHTML = contenido;
}

// ====================== CARRUSEL ======================
let currentIndex = 0;
let track = null;
let slides = [];
let totalSlides = 0;
let dots = [];

function construirCarrusel() {
    track = document.getElementById('carouselTrack');
    if (!track) return;
    track.innerHTML = '';
    
    imagenesCarrusel.forEach((img, idx) => {
        const slide = document.createElement('div');
        slide.classList.add('carousel-slide');
        const picture = document.createElement('img');
        picture.src = img.url;
        picture.alt = `Vida submarina ${idx+1}`;
        picture.loading = "lazy";
        const captionDiv = document.createElement('div');
        captionDiv.classList.add('slide-caption');
        captionDiv.innerHTML = `<i class="fas fa-water"></i> ${img.caption}`;
        slide.appendChild(picture);
        slide.appendChild(captionDiv);
        track.appendChild(slide);
    });
    
    slides = document.querySelectorAll('.carousel-slide');
    totalSlides = slides.length;
    if (totalSlides === 0) return;
    
    // Generar puntos (dots)
    const dotsContainer = document.getElementById('dotsContainer');
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            dot.dataset.index = i;
            dot.addEventListener('click', () => {
                goToSlide(i);
            });
            dotsContainer.appendChild(dot);
        }
        dots = document.querySelectorAll('.dot');
    }
    updateCarousel();
}

function updateCarousel() {
    if (!track || slides.length === 0) return;
    const slideWidth = slides[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    if (dots.length) {
        dots.forEach((dot, i) => {
            if (i === currentIndex) dot.classList.add('active-dot');
            else dot.classList.remove('active-dot');
        });
    }
}

function goToSlide(index) {
    if (index < 0) index = 0;
    if (index >= totalSlides) index = totalSlides - 1;
    currentIndex = index;
    updateCarousel();
}

function nextSlide() {
    if (currentIndex + 1 < totalSlides) {
        currentIndex++;
    } else {
        currentIndex = 0; // loop infinito
    }
    updateCarousel();
}

function prevSlide() {
    if (currentIndex - 1 >= 0) {
        currentIndex--;
    } else {
        currentIndex = totalSlides - 1;
    }
    updateCarousel();
}

function handleResize() {
    if (track && slides.length && document.getElementById('carruselSection').classList.contains('section-visible')) {
        updateCarousel();
    }
}

// ====================== NAVEGACIÓN ENTRE SECCIONES ======================
const portada = document.getElementById('portada');
const marquesinaSection = document.getElementById('marquesinaSection');
const carruselSection = document.getElementById('carruselSection');
const btnMarquesina = document.getElementById('btnMarquesina');
const btnCarrusel = document.getElementById('btnCarrusel');
const backFromMarquee = document.getElementById('backFromMarquee');
const backFromCarousel = document.getElementById('backFromCarousel');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function mostrarPortada() {
    portada.style.display = 'flex';
    marquesinaSection.classList.remove('section-visible');
    marquesinaSection.classList.add('section-hidden');
    carruselSection.classList.remove('section-visible');
    carruselSection.classList.add('section-hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function mostrarMarquesina() {
    portada.style.display = 'none';
    marquesinaSection.classList.remove('section-hidden');
    marquesinaSection.classList.add('section-visible');
    carruselSection.classList.remove('section-visible');
    carruselSection.classList.add('section-hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    construirMarquesina();
}

function mostrarCarrusel() {
    portada.style.display = 'none';
    carruselSection.classList.remove('section-hidden');
    carruselSection.classList.add('section-visible');
    marquesinaSection.classList.remove('section-visible');
    marquesinaSection.classList.add('section-hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if (!track || slides.length === 0) {
        construirCarrusel();
    } else {
        setTimeout(() => {
            updateCarousel();
        }, 100);
    }
}

// ====================== EVENT LISTENERS ======================
btnMarquesina.addEventListener('click', mostrarMarquesina);
btnCarrusel.addEventListener('click', mostrarCarrusel);
backFromMarquee.addEventListener('click', mostrarPortada);
backFromCarousel.addEventListener('click', mostrarPortada);

if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); });
if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); });

// ====================== INICIALIZACIÓN ======================
window.addEventListener('DOMContentLoaded', () => {
    construirMarquesina();
    construirCarrusel();
    mostrarPortada();
    window.addEventListener('resize', handleResize);
});