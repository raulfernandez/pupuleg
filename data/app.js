import { PROGRAMA } from './programa.js';

const BLOQUE_IDS = PROGRAMA.bloques.map((b) => b.id);

function hoy() {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

function leerEstado() {
  let guardado = {};
  try {
    guardado = JSON.parse(localStorage.getItem('pupuleg:estado') || '{}');
  } catch (e) { /* almacenamiento no disponible: seguimos con valores por defecto */ }
  return { bloqueId: BLOQUE_IDS.includes(guardado.bloqueId) ? guardado.bloqueId : 'A' };
}

function guardarEstado(estado) {
  try {
    localStorage.setItem('pupuleg:estado', JSON.stringify(estado));
  } catch (e) { /* almacenamiento no disponible: no es crítico */ }
}

const estado = leerEstado();

function ejercicio(id) {
  return PROGRAMA.ejercicios[id];
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function fmtRango(min, max) {
  return min === max ? `${min}` : `${min}-${max}`;
}

function fmtPrescripcion(p) {
  let out = p.series === 'Onda'
    ? `Onda · ${fmtRango(p.repsMin, p.repsMax)} reps`
    : `${p.series} × ${fmtRango(p.repsMin, p.repsMax)}`;
  if (p.rpe !== undefined) out += ` · RPE ${p.rpe}`;
  if (p.descanso) out += ` · descanso ${p.descanso}`;
  else if (p.descansoMin !== undefined) out += ` · descanso ${fmtRango(p.descansoMin, p.descansoMax)} min`;
  return out;
}

function ondaTablaHtml(slot) {
  if (!slot.onda) return '';
  const semanas = PROGRAMA.onda ? PROGRAMA.onda.semanas : [];
  const filas = slot.onda.map((o) => {
    const sem = semanas.find((x) => x.id === o.sem);
    const esquema = slot.principal && sem ? `<td class="muted">${esc(sem.esquema)} · RPE ${esc(sem.rpe)}</td>` : '';
    return `<tr><td><b>${esc(o.sem)}</b></td>${esquema}<td class="onda-carga">${esc(o.carga)}</td></tr>`;
  }).join('');
  return `<table class="onda-table"><tbody>${filas}</tbody></table>`;
}

function varianteActiva(slot, bloqueId) {
  if (slot.principal) return slot.variantes[0];
  const idx = BLOQUE_IDS.indexOf(bloqueId);
  return slot.variantes[idx] || slot.variantes[0];
}

function frameHtml(ej, altBase) {
  if (ej.imagen0 && ej.imagen1) {
    return `
      <div class="frame">
        <img class="f0" src="${esc(ej.imagen0)}" alt="${esc(altBase)} — inicio" decoding="async">
        <img class="f1" src="${esc(ej.imagen1)}" alt="${esc(altBase)} — final" decoding="async">
        <span class="rep">rep</span>
      </div>`;
  }
  return `
    <div class="frame frame-placeholder">
      <div class="ph-inner">
        <span class="ph-label">Sin foto todavía</span>
        <a href="https://musclewiki.com/exercises" target="_blank" rel="noopener">Ver en MuscleWiki ↗</a>
      </div>
    </div>`;
}

function disclosureHtml(slot, activaId) {
  if (slot.variantes.length < 2) return '';
  const otras = slot.variantes.filter((v) => v !== activaId);
  if (!otras.length) return '';
  const items = otras.map((id) => {
    const e = ejercicio(id);
    return `<li><b>${esc(e.nombre)}</b></li>`;
  }).join('');
  const porque = slot.porque ? `<p class="variant-porque">${esc(slot.porque)}</p>` : '';
  return `
    <details class="variants">
      <summary>Otras variantes de este hueco</summary>
      <ul>${items}</ul>
      ${porque}
    </details>`;
}

function cardHtml(slotId, bloqueId) {
  const slot = PROGRAMA.slots.find((s) => s.id === slotId);
  const varianteId = varianteActiva(slot, bloqueId);
  const ej = ejercicio(varianteId);
  const activa = slot.prescripcion;
  const cargaTxt = activa.carga ? `<span class="presc-carga">${esc(activa.carga)}</span>` : '';
  const prescHtml = `<p class="presc">${esc(fmtPrescripcion(activa))}${cargaTxt}</p>`;

  return `
    <article class="card${slot.principal ? ' is-main' : ''}">
      ${frameHtml(ej, ej.nombre)}
      <div class="body">
        <h3>${esc(ej.nombre)}</h3>
        <div class="tags">
          ${slot.principal ? '<span class="tag">Levantamiento principal</span>' : ''}
          ${slot.superserie ? `<span class="tag tag-ss">Superserie ${esc(slot.superserie)}</span>` : ''}
        </div>
        ${prescHtml}
        ${ondaTablaHtml(slot)}
        ${slot.referencia ? `<p class="ref">${esc(slot.referencia)}</p>` : ''}
        ${slot.nota ? `<p class="ref">${esc(slot.nota)}</p>` : ''}
        <p class="cue">${esc(ej.ejecucion)}</p>
        ${disclosureHtml(slot, varianteId)}
      </div>
    </article>`;
}

function diaHtml(dia, bloqueId) {
  const cards = dia.slots.map((sid) => cardHtml(sid, bloqueId)).join('');
  const alt = dia.alternativaCeroCarga
    ? `<p class="dia-alt">Alternativa cero-carga: ${esc(dia.alternativaCeroCarga)}</p>` : '';
  return `
    <section class="day" id="${esc(dia.id)}">
      <header class="day-h">
        <span class="day-code">${esc(dia.codigo)}</span>
        <span class="day-sub">${esc(dia.nombre)} · ${esc(dia.diaSemana)} ${esc(dia.hora)}${dia.duracion ? ` · <b>${esc(dia.duracion)}</b> con descansos` : ''}</span>
      </header>
      ${dia.nota ? `<p class="dia-nota">${esc(dia.nota)}</p>` : ''}
      <div class="grid">${cards}</div>
      ${alt}
    </section>`;
}

function calendarioHtml() {
  const hoyStr = hoy();
  const diaHoy = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'][new Date(hoyStr).getUTCDay()];
  const filas = PROGRAMA.calendario.map((c) => `
    <tr class="${c.dia === diaHoy ? 'is-today' : ''}">
      <td>${esc(c.dia)}</td><td>${esc(c.sesion)}</td><td>${esc(c.hora)}</td><td>${esc(c.notas)}</td>
    </tr>`).join('');
  return `
    <section class="cal" id="calendario">
      <h2 class="section-h">Calendario semanal</h2>
      <p class="section-lead">Cuatro días de hierro de 60 min como máximo, descansos incluidos, y dos de cinta. El calentamiento de ${esc(PROGRAMA.calentamiento.minutos)} min es obligatorio en toda sesión de 6:30.</p>
      <div class="table-scroll">
        <table class="cal-table">
          <thead><tr><th>Día</th><th>Sesión</th><th>Hora</th><th>Notas</th></tr></thead>
          <tbody>${filas}</tbody>
        </table>
      </div>
      <p class="cue cal-warmup">${esc(PROGRAMA.calentamiento.nota)}</p>
    </section>`;
}

function heroHtml() {
  const b = PROGRAMA.bloque;
  const bl = PROGRAMA.bloques.find((x) => x.id === estado.bloqueId) || PROGRAMA.bloques[0];
  return `
    <section class="hero">
      <div class="kick">4 DÍAS · ONDA DE FUERZA · ≤ 60 MIN</div>
      <h1>Push · Pull<span>Legs</span></h1>
      <p class="lead">${esc(b.resumen)} Cada ejercicio muestra el gesto, la prescripción y la carga.</p>
      <p class="fase-resumen"><b>Objetivo:</b> ${esc(b.objetivo)}</p>
      <div class="params">
        <div><div class="k">Frecuencia</div><div class="v">Lun · Mar · Jue · <em>Sáb</em></div></div>
        <div><div class="k">Duración</div><div class="v"><em>≤ 60 min</em> con descansos</div></div>
        <div><div class="k">Principales ★</div><div class="v"><em>Onda RPE 7 → 8</em> · 3 min</div></div>
        <div><div class="k">Descarga</div><div class="v">${esc(PROGRAMA.reglas.descarga.frecuencia.split('.')[0])}</div></div>
      </div>
      <div class="bloque-select">
        <span class="k">Bloque · 5 semanas cada uno</span>
        <div class="bloque-tabs">
          ${PROGRAMA.bloques.map((x) => `
            <button class="bloque-tab${x.id === estado.bloqueId ? ' is-active' : ''}" data-bloque="${esc(x.id)}" type="button">
              ${esc(x.id)} <small>${esc(x.semanas)}</small>
            </button>`).join('')}
        </div>
      </div>
      <p class="fase-resumen">${esc(bl.nota)}</p>
    </section>`;
}

function minimoHtml() {
  const m = PROGRAMA.modoMinimo;
  const diasHtml = m.dias.map((d) => `
    <div class="f2-dia">
      <h4>Día ${esc(d.id)}</h4>
      <table class="f2-table">
        <tbody>
          ${d.ejercicios.map((e) => `<tr><td>${esc(e.nombre)}</td><td>${esc(e.prescripcion)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>`).join('');
  return `
    <section class="road" id="minimo">
      <details class="fase2-details">
        <summary class="day-h fase2-summary">
          <span class="day-code" style="font-size:clamp(30px,6vw,52px)">${esc(m.titulo)}</span>
          <span class="day-sub">Dos full-body de 45 min · pulsa para abrir</span>
        </summary>
        <p class="road-intro">${esc(m.nota)}</p>
        <div class="f2-grid">${diasHtml}</div>
      </details>
    </section>`;
}

function ondaHtml() {
  const o = PROGRAMA.onda;
  if (!o) return '';
  const filas = o.semanas.map((s) => `<tr><td>${esc(s.id)}</td><td>${esc(s.esquema)}</td><td>RPE ${esc(s.rpe)}</td></tr>`).join('');
  return `
    <section class="cal" id="onda">
      <h2 class="section-h">${esc(o.titulo)}</h2>
      <p class="section-lead">${esc(o.intro)}</p>
      <div class="table-scroll">
        <table class="cal-table">
          <thead><tr><th>Semana</th><th>Esquema</th><th>Esfuerzo</th></tr></thead>
          <tbody>${filas}</tbody>
        </table>
      </div>
      <p class="cue cal-warmup">${esc(o.regla)}</p>
    </section>`;
}

function cintaHtml() {
  const c = PROGRAMA.cinta;
  if (!c) return '';
  const ses = c.sesiones.map((s) => `
    <div class="f2-dia">
      <h4>${esc(s.dia)} · ${esc(s.nombre)} <span class="muted">· ${esc(s.duracion)}</span></h4>
      <table class="f2-table"><tbody>
        ${s.pasos.map((p) => `<tr><td>${esc(p[1])}</td><td>${esc(p[0])}</td></tr>`).join('')}
      </tbody></table>
    </div>`).join('');
  return `
    <section class="road" id="cinta">
      <div class="day-h"><span class="day-code" style="font-size:clamp(30px,6vw,52px)">${esc(c.titulo)}</span>
        <span class="day-sub">Z2 <b>${esc(c.zona.min)}–${esc(c.zona.max)} ppm</b> · inclinación 1 %</span></div>
      <p class="road-intro">${esc(c.intro)}</p>
      <div class="f2-grid">${ses}</div>
      ${c.zonas ? `<h3 class="cinta-h">Zonas de FC · FCmáx 189 · FCR 39 (Karvonen)</h3>
      <div class="table-scroll"><table class="cal-table">
        <thead><tr><th>Zona</th><th>ppm</th><th>% FC reserva</th><th>% FC máx.</th><th>Uso</th></tr></thead>
        <tbody>${c.zonas.map((z) => `<tr class="${z.destacada ? 'is-today' : ''}"><td>${esc(z.zona)}</td><td>${esc(z.ppm)}</td><td>${esc(z.fcr)}</td><td>${esc(z.fcmax)}</td><td>${esc(z.uso)}</td></tr>`).join('')}</tbody>
      </table></div>` : ''}
      ${c.garmin ? `<h3 class="cinta-h">Configuración en Garmin Connect</h3>
      <div class="table-scroll"><table class="cal-table"><tbody>
        ${c.garmin.map((g) => `<tr><td>${esc(g[0])}</td><td><b>${esc(g[1])}</b></td></tr>`).join('')}
      </tbody></table></div>` : ''}
      <ul class="cinta-reglas">${c.reglas.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
    </section>`;
}

function reglasHtml() {
  const r = PROGRAMA.reglas;
  const fallo = r.proximidadFallo.map((x) => `<li><b>${esc(x.grupo)}</b> <span class="muted">(${esc(x.detalle)})</span>: ${esc(x.regla)}</li>`).join('');
  const prog = r.progresion.map((x) => `<li><b>${esc(x.titulo)}:</b> ${esc(x.detalle)}</li>`).join('');
  const rot = r.rotacion.map((x) => `<li>${esc(x)}</li>`).join('');
  return `
    <section class="prog" id="reglas">
      <h2>Política de proximidad al fallo</h2>
      <ul>${fallo}</ul>
      <h2>Técnicas de intensidad</h2>
      <ul>
        <li>${esc(r.tecnicasIntensidad.aplicaA)}</li>
        <li>${esc(r.tecnicasIntensidad.limite)}</li>
        <li>${esc(r.tecnicasIntensidad.prohibido)}</li>
      </ul>
      <h2>Ejecución — tempo y rango</h2>
      <ul>
        <li><b>Excéntrica:</b> ${esc(r.ejecucion.excentrica)}</li>
        <li>${esc(r.ejecucion.rango)}</li>
        <li>${esc(r.ejecucion.pausaEstiramiento)}</li>
        <li>${esc(r.ejecucion.otros)}</li>
      </ul>
      <h2>Progresión y descarga</h2>
      <ul>
        ${prog}
        <li><b>Descarga:</b> ${esc(r.descarga.frecuencia)} ${esc(r.descarga.como)}</li>
      </ul>
      <h2>Rotación de variantes</h2>
      <ul>${rot}</ul>
    </section>`;
}

function autorregulacionHtml() {
  const r = PROGRAMA.reglas.autorregulacion;
  const orden = PROGRAMA.reglas.ordenRecorte;
  const filas = r.señales.map((s) => `<tr><td>${esc(s.señal)}</td><td>${esc(s.accion)}</td></tr>`).join('');
  const recorte = orden.orden.map((x, i) => `<li>${i + 1}. ${esc(x)}</li>`).join('');
  return `
    <section class="prog" id="autorregulacion">
      <h2>Autorregulación — check-in diario</h2>
      <p class="road-intro">${esc(r.checkIn)}</p>
      <div class="table-scroll">
        <table class="cal-table">
          <thead><tr><th>Señal</th><th>Acción</th></tr></thead>
          <tbody>${filas}</tbody>
        </table>
      </div>
      <h2>Orden de recorte cuando el sueño se rompe</h2>
      <p class="road-intro">${esc(orden.principio)}</p>
      <ul class="recorte-list">${recorte}</ul>
    </section>`;
}

function peldanoHtml(p, extra) {
  const ej = ejercicio(p.ejercicio);
  return `
    <div class="phase${extra ? ' is-goal' : ''}">
      <div class="pnum">${esc(p.num || 'META')}</div>
      <div class="pframe">
        ${ej.imagen0 ? `
          <img class="f0" src="${esc(ej.imagen0)}" alt="${esc(ej.nombre)} inicio" decoding="async">
          <img class="f1" src="${esc(ej.imagen1)}" alt="${esc(ej.nombre)} final" decoding="async">
        ` : `<div class="ph-inner"><span class="ph-label">Sin foto</span></div>`}
      </div>
      <div class="pbody">
        <h4>${esc(ej.nombre)}</h4>
        <p class="ptarget">${p.num ? 'Objetivo: ' : ''}${esc(p.objetivo)}</p>
        ${p.siguiente ? `<p class="pnext">▲ ${esc(p.siguiente)}</p>` : ''}
        <p class="pcue">${esc(p.cue || ej.ejecucion)}</p>
      </div>
    </div>`;
}

function escaleraHtml(id, esc_) {
  const peldanos = esc_.peldanos.map((p) => peldanoHtml(p, false)).join('');
  const meta = peldanoHtml({ ...esc_.meta, num: null }, true);
  return `
    <section class="road" id="road-${esc(id)}">
      <div class="day-h"><span class="day-code" style="font-size:clamp(30px,6vw,52px)">${esc(esc_.titulo)}</span></div>
      <p class="road-intro">${esc(esc_.intro)}</p>
      <p class="road-nota-fase">${esc(esc_.notaFase)}</p>
      <div class="ladder">${peldanos}${meta}</div>
    </section>`;
}

function render() {
  const app = document.getElementById('app');
  if (!app) return;
  const bloqueId = estado.bloqueId;
  const diasHtml = PROGRAMA.dias.map((d) => diaHtml(d, bloqueId)).join('');

  app.innerHTML = `
    ${heroHtml()}
    ${calendarioHtml()}
    ${ondaHtml()}
    ${diasHtml}
    ${cintaHtml()}
    ${minimoHtml()}
    ${reglasHtml()}
    ${autorregulacionHtml()}
    ${escaleraHtml('dominadas', PROGRAMA.escaleras.dominadas)}
    ${escaleraHtml('fondos', PROGRAMA.escaleras.fondos)}
    <div class="foot">
      Imágenes de demostración: dataset libre <a href="https://github.com/yuhonas/free-exercise-db">free-exercise-db</a>.
      Bases navegables con vídeo: <a href="https://musclewiki.com/exercises">MuscleWiki</a> · <a href="https://www.jefit.com/exercises">JEFIT</a>.
      Programa base: <a href="docs/plan-v2.md">docs/plan-v2.md</a> · bloque de fuerza dic 2026: <a href="docs/fuerza-dic26.md">docs/fuerza-dic26.md</a>.
    </div>`;

  app.querySelectorAll('.bloque-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      estado.bloqueId = btn.dataset.bloque;
      guardarEstado(estado);
      render();
    });
  });
}

render();
