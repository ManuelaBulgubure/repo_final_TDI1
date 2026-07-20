// noticias hardcodeadas (se mostrarán junto con las guardadas en localStorage)
let noticias = [
    {
        titulo: "Un estudiante sin título universitario resuelve con ChatGPT un problema matemático que mantuvo en jaque a expertos durante 60 años",
        descripcion: "La IA encontró en 80 minutos un enfoque que ningún humano había probado. Los matemáticos admiten: 'Todos partimos de una premisa equivocada'.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRb3sPcO4dEsfjX36uzZv0tG6AnJTwTuu-Xw&s"
    },
    {
        titulo: "Top 5 mejores looks de la Met Gala 2026 según críticos de Vogue",
        descripcion: "Del esqueleto enjoyado de Beyoncé al efecto 'mármol líquido' de Heidi Klum, pasando por Ayo Edebiri con un vestido que latía al ritmo de su corazón. Los críticos de Vogue eligieron los cinco outfits que convirtieron la alfombra roja en una galería de arte viviente.",
        imagen: "https://ew.com/thmb/5p-xhIw9L3HLUuUbmE3XXKOeMeI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Sabrina-Carpenter-Jordan-Roth-Lisa-Met-Gala-050426-483bed10e2ae42c191ad2853afd3e822.jpg"
    },
    {
        titulo: "Ministra de Economía envía mensaje por error al grupo de WhatsApp del gabinete y desata crisis interna",
        descripcion: "'Estos no saben nada, yo soluciono todo mientras ellos se sacan selfies', escribió la funcionaria pensando que hablaba en privado con su asesor. El Presidente pidió 'reflexión interna' y tres secretarios ya presentaron renuncias indeclinables.",
        imagen: "https://fotos.perfil.com//2022/10/24/900/0/sergio-massa-1441266.jpg"
    },
    {
        titulo: "Alcaraz enciende las alarmas tras confirmar su ausencia en Roland Garros, y afirmar que no sabe si jugará Wimbledon",
        descripcion: "El tenista murciano sufrió una recaída en la zona del antebrazo que lo había marginado varios meses en 2025. Los médicos recomiendan reposo total y el equipo guarda silencio sobre los plazos. Mientras tanto, Jannik Sinner ya suma tres títulos consecutivos y extiende su ventaja en la cima del ranking. 'Es una pena, pero yo tengo que seguir', declaró el italiano al ser consultado",
        imagen: "https://estaticos-cdn.prensaiberica.es/clip/6c91762a-ac16-43c0-9d88-c23af0eb1b21_alta-libre-aspect-ratio_default_0.jpg"
    },
    {
        titulo: "Samanta Schweblin factura un millón de euros y los críticos todavía discuten si sus cuentos son geniales o perturbadores",
        descripcion: "La escritora argentina ganó el Premio Aena de Narrativa 2026, el más millonario de España, por su última colección de cuentos. El jurado habló de 'prosa hipnótica y mundos incómodos'. Los lectores, mientras tanto, siguen sin dormir después del tercer cuento.",
        imagen: "https://cdn.zendalibros.com/wp-content/uploads/2025/03/ivan_gimenez_-_seix_barral_02-scaled.jpg"
    },
    {
        titulo: "Aumentan un 200% las consultas por ansiedad laboral entre jóvenes",
        descripcion: "Profesionales de la salud mental alertan sobre una 'generación quemada' antes de los 30. Los principales desencadenantes son la sobrecarga laboral, el home office sin límites y el miedo constante a ser reemplazado. 'No es falta de voluntad, es falta de aire', resume una psicóloga especializada.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQeHcgQjyeO5CIs3XHD-jeO_ZWeB-ymg4CVQ&s"
    },
    {
        titulo: "Rosario se posiciona como el nuevo polo tecnológico de la región",
        descripcion: "Con la inauguración de un moderno espacio de coworking y aceleradoras de empresas, la ciudad atrae a decenas de startups de software y biotecnología, generando cientos de puestos de trabajo para jóvenes profesionales.",
        imagen: "https://polotecnologico.net/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-16-at-09.32.52.jpeg"
    },
    {
        titulo: "El Centro Cultural anuncia su grilla de teatro independiente para el invierno",
        descripcion: "Durante todo el mes de julio, elencos locales y provinciales presentarán obras de drama, comedia y stand-up con entradas populares y promociones para estudiantes, buscando incentivar el consumo de arte regional.",
        imagen: "https://teatrolacomedia.gob.ar/wp-content/uploads/2023/03/WEB1-1.jpg"
    },
    {
        titulo: "Avanza con éxito el plan de forestación urbana y espacios verdes",
        descripcion: "Vecinos y voluntarios plantaron más de 300 especies de árboles nativos en plazas y veredas de la ciudad. El proyecto busca mitigar las olas de calor del próximo verano y embellecer los barrios periféricos.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn6-D8y0NqOcAbim6RUauOlos_pMt7VKCU_S6wcV9J7A&s=10"
    },
    {
        titulo: "Impulsan créditos accesibles para comercios y emprendedores locales",
        descripcion: "El Banco Municipal lanzó una nueva línea de financiamiento con tasas bonificadas destinada a la compra de equipamiento y refacción de locales. Buscan reactivar las ventas en los centros comerciales a cielo abierto de los barrios.",
        imagen: "https://img.magnific.com/foto-gratis/joven-clienta-esta-entregando-al-vendedor-sonriente-su-tarjeta-credito-pagar-sus-materiales-arte-tienda_662251-275.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        titulo: "Vuelve la esperada 'Noche de las Colectividades' con sabores de todo el mundo",
        descripcion: "Este fin de semana los tradicionales clubes de la ciudad ofrecerán platos típicos, danzas tradicionales y ferias de artesanos. Se espera una concurrencia récord gracias al circuito de colectivos gratuitos dispuesto para el evento.",
        imagen: "https://quedigital.com.ar/web/wp-content/uploads/2023/07/FERIA-DE-LAS-COLECTIVIDADES-1.jpg"
    },
    {
        titulo: "Estudiantes secundarios diseñan una app de reciclaje para escuelas de la provincia",
        descripcion: "Alumnos de escuelas técnicas ganaron un certamen provincial al crear una aplicación móvil que premia a los colegios que más residuos separen. El proyecto piloto comenzará a implementarse en agosto.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGFSFHA1FCmiBEqzBGqMgsGKnsNd6-qVQYMDD4V5uJlxWYxsVJTnCip9I&s=10"
    }
];

const NEWS_KEY = "noticias";

function inicializarNoticias() {
    const raw = localStorage.getItem(NEWS_KEY);

    if (!raw || raw === "[]") {
        const noticiasConFecha = noticias.map(n => ({
            ...n,
            fecha: new Date().toISOString()
        }));

        localStorage.setItem(NEWS_KEY, JSON.stringify(noticiasConFecha));

        console.log("Noticias inicializadas en main.js");
    }
}

// Si el admin guardó noticias en localStorage, usarlas. Si no, usar las hardcodeadas
try {
    const raw = localStorage.getItem('noticias');
    if (raw) {
        const stored = JSON.parse(raw);
        if (Array.isArray(stored) && stored.length > 0) {
            noticias = stored;
        }
    }
} catch (e) {
    console.log('No se pudieron cargar noticias desde localStorage:', e);
}

// noticias en el dom
function mostrarNoticias(filtro = "") {
    const contenedor = document.getElementById('contenedor-noticias');

    contenedor.innerHTML = "";

    for (let i = 0; i < noticias.length; i++) {
        if (noticias[i].titulo.toLowerCase().includes(filtro.toLowerCase())) {
        
            // Contenedor de cada noticia
            const card = document.createElement('div');
            card.classList.add("noticia-card");
            

            // Imagen
            const img = document.createElement('img');
            img.src = noticias[i].imagen;
            img.style.width = "100%";

            // Título
            const titulo = document.createElement('h2');
            titulo.textContent = noticias[i].titulo;

            // Descripción
            const desc = document.createElement('p');
            desc.textContent = noticias[i].descripcion;

            // Botón de Favoritos (Usando clase CSS semántica sin estilos en JS)
            const btnFav = document.createElement('button');
            btnFav.textContent = "⭐ Guardar";
            btnFav.classList.add('btn-favorito');

            const noticiaActual = noticias[i];
            btnFav.addEventListener('click', function() {
                agregarAFavoritos(noticiaActual.titulo);
            });

            // Agregar todo al card
            card.appendChild(img);
            card.appendChild(titulo);
            card.appendChild(desc);
            card.appendChild(btnFav);

            // Agregar card al contenedor
            contenedor.appendChild(card);
        }
    }

}

document.getElementById('buscador').addEventListener('input', function(event) {
    mostrarNoticias(event.target.value);
});

// Ejecutar al cargar
window.addEventListener('load', function() {
    inicializarNoticias();
    mostrarNoticias();
    
    // Verificar si el usuario está logueado y actualizar el texto del menú
    const tokenGuardado = sessionStorage.getItem("token");
    const enlaceLogin = document.getElementById("enlace-login");
    if (enlaceLogin) {
        if (tokenGuardado) {
    const usuario = JSON.parse(sessionStorage.getItem("usuario"));

    if (usuario) {
        enlaceLogin.innerHTML = `
            <img src="${usuario.image}" style="width:30px;height:30px;border-radius:50%;vertical-align:middle;">
            ${usuario.firstName}•(Panel de admin)
        `;
    } else {
        enlaceLogin.textContent = "👩🏻‍💻Loguearse";
    }}}
});


let misFavoritos = JSON.parse(localStorage.getItem('noticiasFavoritas')) || [];

function renderizarFavoritos() {
    const contenedorFav = document.getElementById('favs-container');
    if (!contenedorFav) return;

    if (misFavoritos.length === 0) {
        contenedorFav.innerHTML = `
            <p class="sin-favoritos">
                No tenés noticias guardadas.
            </p>
        `;
        return;
    }

    // Lista semántica y limpia
    let html = "";
    misFavoritos.forEach((titulo, index) => {
        html += `
            <li class="item-favorito">
                <strong class="titulo-favorito">${titulo}</strong>
                <button onclick="eliminarDeFavoritos(${index})" class="btn-eliminar-favorito" aria-label="Eliminar de favoritos">❌</button>
            </li>
        `;
    });
    
    contenedorFav.innerHTML = html;
}

function agregarAFavoritos(tituloNoticia) {
    if (misFavoritos.includes(tituloNoticia)) {
        alert("Esta noticia ya está en tus favoritos.");
        return;
    }
    
    misFavoritos.push(tituloNoticia);
    localStorage.setItem('noticiasFavoritas', JSON.stringify(misFavoritos));
    renderizarFavoritos();
}

function eliminarDeFavoritos(index) {
    misFavoritos.splice(index, 1);
    localStorage.setItem('noticiasFavoritas', JSON.stringify(misFavoritos));
    renderizarFavoritos();
}

// Escuchador independiente para que dibuje tus favoritos apenas cargue la página
window.addEventListener('load', function() {
    renderizarFavoritos();
});