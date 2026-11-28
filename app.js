// Cambiar entre "páginas" / unidades
const botonesUnidad = document.querySelectorAll('[data-ir-unidad]');
const paginas = document.querySelectorAll('.pagina-unidad');
const linksNav = document.querySelectorAll('.nav-btn');

function mostrarUnidad(idUnidad, desplazarArriba = true) {
  paginas.forEach((sec) => {
    sec.classList.toggle('activa', sec.id === idUnidad);
  });

  linksNav.forEach((btn) => {
    btn.classList.toggle('activo', btn.dataset.irUnidad === idUnidad);
  });

  if (desplazarArriba) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

botonesUnidad.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const destino = btn.dataset.irUnidad;
    if (destino) {
      mostrarUnidad(destino, true);
    }
  });
});

// Acordeones de subtemas
document.querySelectorAll('.acordeon-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tarjeta = btn.closest('.tarjeta-tema');
    tarjeta.classList.toggle('abierta');
  });
});

// Botón expandir / colapsar todo en la unidad actual
document.querySelectorAll('.btn-expandir-todo').forEach((btn) => {
  btn.addEventListener('click', () => {
    const seccion = btn.closest('.pagina-unidad');
    const tarjetas = seccion.querySelectorAll('.tarjeta-tema');
    const todasAbiertas = [...tarjetas].every((t) => t.classList.contains('abierta'));
    tarjetas.forEach((t) => t.classList.toggle('abierta', !todasAbiertas));
    btn.textContent = !todasAbiertas ? 'Contraer todos los temas' : 'Expandir todos los temas';
  });
});

// Modo claro / oscuro
const btnTema = document.getElementById('btnTema');
btnTema.addEventListener('click', () => {
  document.body.classList.toggle('modo-oscuro');
  const oscuro = document.body.classList.contains('modo-oscuro');
  btnTema.textContent = oscuro ? '☀️ Modo claro' : '🌙 Modo oscuro';
});

// Buscador global en todas las unidades
const inputBuscar = document.getElementById('buscadorGlobal');
const resultadosBox = document.getElementById('resultadosBusqueda');

inputBuscar.addEventListener('input', () => {
  const q = inputBuscar.value.trim().toLowerCase();
  resultadosBox.innerHTML = '';

  if (q.length < 2) {
    resultadosBox.classList.remove('visible');
    return;
  }

  const coincidencias = [];
  document.querySelectorAll('.tarjeta-tema').forEach((tarjeta) => {
    const titulo = tarjeta.querySelector('.acordeon-btn h3').textContent.trim();
    const cuerpo = tarjeta.querySelector('.acordeon-cuerpo').textContent.trim();
    const unidadSec = tarjeta.closest('.pagina-unidad');
    const nombreUnidad = unidadSec.dataset.tituloUnidad;

    if (titulo.toLowerCase().includes(q) || cuerpo.toLowerCase().includes(q)) {
      coincidencias.push({
        titulo,
        nombreUnidad,
        idUnidad: unidadSec.id,
        tarjeta,
      });
    }
  });

  resultadosBox.classList.add('visible');

  if (coincidencias.length === 0) {
    resultadosBox.innerHTML = `<div class="res-vacio">No se encontraron temas con "<strong>${q}</strong>".</div>`;
    return;
  }

  coincidencias.slice(0, 8).forEach((item) => {
    const div = document.createElement('button');
    div.type = 'button';
    div.className = 'res-item';
    div.innerHTML = `<span class="res-badge">${item.nombreUnidad}</span><span>${item.titulo}</span>`;
    div.addEventListener('click', () => {
      mostrarUnidad(item.idUnidad, false);
      item.tarjeta.classList.add('abierta');
      item.tarjeta.scrollIntoView({ behavior: 'smooth', block: 'center' });
      resultadosBox.classList.remove('visible');
    });
    resultadosBox.appendChild(div);
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.buscador-wrap')) {
    resultadosBox.classList.remove('visible');
  }
});