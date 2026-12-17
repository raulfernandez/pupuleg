// Datos del programa pupuleg v2. Editar aquí no requiere build; index.html los consume vía app.js.
export const PROGRAMA = {
  "meta": {
    "version": 3,
    "actualizado": "2026-12-17"
  },
  "fases": [
    {
      "id": "empujar",
      "nombre": "Empujar",
      "desde": "2026-09-22",
      "hasta": "2026-10-20",
      "objetivo": "22 sep → 20 oct",
      "resumen": "Volumen intacto, intensidad −1 punto en los ★ (RPE 7). PPL de 4 días con variantes por bloque.",
      "mod": {
        "rpeDeltaPrincipales": -1,
        "volumenPct": 100,
        "tecnicasIntensidad": true
      },
      "plantilla": "ppl4"
    },
    {
      "id": "sostener",
      "nombre": "Sostener",
      "desde": "2026-10-20",
      "hasta": "2026-12-01",
      "objetivo": "Mantener",
      "resumen": "Nace Alba. 2 full-body/semana, 45 min, sin técnicas de intensidad. Mantener músculo y técnica con el sueño roto.",
      "mod": {
        "rpeDeltaPrincipales": -1,
        "volumenPct": 45,
        "tecnicasIntensidad": false
      },
      "plantilla": "fullbody2"
    },
    {
      "id": "rematar",
      "nombre": "Rematar · Fuerza",
      "desde": "2026-12-21",
      "hasta": "2027-06-30",
      "objetivo": "Fuerza",
      "resumen": "PPL de fuerza: onda de 5 semanas en los ★, sesiones de 60 min como máximo con descansos, cinta Z2 a 128–138 ppm. Sin técnicas de intensidad.",
      "mod": {
        "rpeDeltaPrincipales": 0,
        "volumenPct": 100,
        "tecnicasIntensidad": false
      },
      "plantilla": "ppl4"
    }
  ],
  "calendario": [
    {
      "dia": "Lunes",
      "sesion": "PUSH",
      "hora": "6:30",
      "notas": "~48 min · en ayunas"
    },
    {
      "dia": "Martes",
      "sesion": "PULL",
      "hora": "6:30",
      "notas": "~50 min · en ayunas"
    },
    {
      "dia": "Miércoles",
      "sesion": "Cinta Z2 + rectas",
      "hora": "6:30",
      "notas": "~50 min · 128–138 ppm · 8,6–9,0 km/h"
    },
    {
      "dia": "Jueves",
      "sesion": "LEGS",
      "hora": "6:30",
      "notas": "~50 min · en ayunas"
    },
    {
      "dia": "Viernes",
      "sesion": "Movilidad",
      "hora": "6:30",
      "notas": "30 min · descarga tras pierna"
    },
    {
      "dia": "Sábado",
      "sesion": "FUERZA B",
      "hora": "8:30",
      "notas": "~50 min · primera en caer"
    },
    {
      "dia": "Domingo",
      "sesion": "Cinta Z2 larga",
      "hora": "8:30",
      "notas": "70 min · mismo techo de pulso"
    }
  ],
  "calentamiento": {
    "minutos": "6-8",
    "nota": "6-8 min obligatorios a las 6:30: 3-4 min de bici o remo suave, McGill big 3 (curl-up, plancha lateral, bird-dog: 10 s por posición) y las series de aproximación del ★. A esa hora los discos están hidratados al máximo y la lumbar viene de una lesión reciente: es el peor momento del día para meter carga espinal en frío."
  },
  "dias": [
    {
      "id": "push",
      "codigo": "PUSH",
      "nombre": "Empuje — pecho · hombro · tríceps",
      "diaSemana": "Lunes",
      "hora": "6:30",
      "duracion": "~48 min",
      "slots": [
        "push.1",
        "push.2",
        "push.3",
        "push.4",
        "push.5"
      ],
      "nota": "Press inclinado fuera de este bloque: no cabe en 60 min y el press cerrado del sábado cubre el segundo estímulo de empuje."
    },
    {
      "id": "pull",
      "codigo": "PULL",
      "nombre": "Tirón — bisagra · espalda · bíceps · agarre",
      "diaSemana": "Martes",
      "hora": "6:30",
      "duracion": "~50 min",
      "slots": [
        "pull.1",
        "pull.2",
        "pull.3",
        "pull.4",
        "pull.5",
        "pull.6"
      ],
      "nota": "Lumbar: fuera RDL con barra y Pendlay hasta 4 semanas seguidas sin dolor; la vuelta es RDL con mancuernas 3 × 10 · RPE 6. El peso muerto se queda con RPE 7 de techo y sin serie top."
    },
    {
      "id": "legs",
      "codigo": "LEGS",
      "nombre": "Pierna — cuádriceps · femoral · glúteo · gemelo",
      "diaSemana": "Jueves",
      "hora": "6:30",
      "duracion": "~50 min",
      "slots": [
        "legs.1",
        "legs.2",
        "legs.3",
        "legs.4",
        "legs.5"
      ],
      "nota": "Sin bisagra pesada en pierna mientras la lumbar se consolida: el femoral se trabaja en máquina."
    },
    {
      "id": "fuerzab",
      "codigo": "FUERZA B",
      "nombre": "Segundo estímulo de los básicos · técnica con carga",
      "diaSemana": "Sábado",
      "hora": "8:30",
      "duracion": "~50 min",
      "slots": [
        "fb.1",
        "fb.2",
        "fb.3",
        "fb.4",
        "fb.5"
      ],
      "nota": "Es la sesión que da frecuencia 2 a sentadilla, banca y militar. También es la primera que cae si la semana se rompe.",
      "alternativaCeroCarga": "20-30 min de cardio suave + movilidad."
    }
  ],
  "slots": [
    {
      "id": "push.1",
      "dia": "push",
      "principal": true,
      "patron": "empuje-horizontal",
      "variantes": [
        "press-banca-barra",
        "press-banca-mancuernas",
        "press-banca-cerrado"
      ],
      "prescripcion": {
        "series": "Onda",
        "repsMin": 3,
        "repsMax": 5,
        "rpe": "7-8",
        "descanso": "3 min"
      },
      "onda": [
        {
          "sem": "S1",
          "carga": "75 kg"
        },
        {
          "sem": "S2",
          "carga": "77,5 kg"
        },
        {
          "sem": "S3",
          "carga": "82,5 kg"
        },
        {
          "sem": "S4",
          "carga": "85 × 2 · 3 × 3 @ 82,5"
        },
        {
          "sem": "S5",
          "carga": "75 kg"
        }
      ],
      "referencia": "Últimas: 80 × 5 × 4 (10 y 14 dic) · 85 × 5 (30 nov). RM est. ~95 kg",
      "porque": "Mancuernas dan más rango y son la salida si el hombro protesta. Cerrado descarga el hombro y carga tríceps."
    },
    {
      "id": "push.2",
      "dia": "push",
      "principal": false,
      "patron": "empuje-vertical",
      "variantes": [
        "press-militar-pie-barra",
        "press-militar-sentado-mancuernas",
        "press-arnold"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": 5,
        "repsMax": 5,
        "rpe": 7,
        "descanso": "2,5 min",
        "carga": "40 kg (haces 40 × 6 × 4)"
      },
      "nota": "Secundario el lunes: el militar pesado va el sábado.",
      "porque": "Sentado quita demanda de core y lumbar — relevante a las 6:30 en ayunas."
    },
    {
      "id": "push.3",
      "dia": "push",
      "principal": false,
      "patron": "empuje-paralelas",
      "superserie": "A1",
      "variantes": [
        "fondos-paralelas-lastre",
        "fondos-maquina",
        "press-declinado-mancuernas"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": 6,
        "repsMax": 8,
        "rpe": "8-9",
        "descanso": "90 s por ronda",
        "carga": "+5 kg de lastre (haces 10 a peso corporal)"
      },
      "porque": "La máquina permite carga precisa cuando el lastre se vuelve incómodo."
    },
    {
      "id": "push.4",
      "dia": "push",
      "principal": false,
      "patron": "deltoides-lateral",
      "superserie": "A2",
      "variantes": [
        "elevaciones-laterales",
        "lateral-polea-unilateral",
        "lateral-inclinado-mancuerna"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": 12,
        "repsMax": 15,
        "rpe": 9,
        "carga": "5 kg → 6 kg al hacer 15 limpias"
      },
      "porque": "La polea da tensión en la posición baja, donde la mancuerna no da nada."
    },
    {
      "id": "push.5",
      "dia": "push",
      "principal": false,
      "patron": "triceps-estirado",
      "variantes": [
        "extension-triceps-sobre-cabeza",
        "press-frances-ez",
        "extension-triceps-polea"
      ],
      "prescripcion": {
        "series": 2,
        "repsMin": 8,
        "repsMax": 10,
        "rpe": 9,
        "descanso": "75 s",
        "carga": "27,5 kg"
      },
      "porque": "Todas mantienen la cabeza larga en estiramiento, que es el criterio."
    },
    {
      "id": "pull.1",
      "dia": "pull",
      "principal": true,
      "patron": "bisagra-cadera",
      "variantes": [
        "peso-muerto-convencional",
        "peso-muerto-trap-bar",
        "rdl-mancuernas"
      ],
      "varianteDefaultPorFase": {
        "empujar": "peso-muerto-convencional",
        "sostener": "peso-muerto-convencional",
        "rematar": "peso-muerto-convencional"
      },
      "prescripcion": {
        "series": 3,
        "repsMin": 3,
        "repsMax": 5,
        "rpe": "6-7",
        "descanso": "3 min"
      },
      "onda": [
        {
          "sem": "S1",
          "carga": "3 × 5 @ 110 kg"
        },
        {
          "sem": "S2",
          "carga": "3 × 5 @ 115 kg"
        },
        {
          "sem": "S3",
          "carga": "3 × 3 @ 122,5 kg"
        },
        {
          "sem": "S4",
          "carga": "3 × 3 @ 127,5 kg (solo sin dolor)"
        },
        {
          "sem": "S5",
          "carga": "3 × 3 @ 110 kg"
        }
      ],
      "referencia": "Última: 120 × 5 × 4 con barra olímpica (15 dic). RM est. ~135-140 kg. RPE 7 como techo y sin serie top, por la lumbar.",
      "porque": "Convencional con barra olímpica, como vienes tirando sin dolor. Si la lumbar avisa, trap bar: torso más vertical y menos cizalla."
    },
    {
      "id": "pull.2",
      "dia": "pull",
      "principal": false,
      "patron": "tiron-vertical",
      "variantes": [
        "dominada-asistida-banda",
        "dominada-completa",
        "dominada-lastrada"
      ],
      "prescripcion": {
        "series": 4,
        "repsMin": 5,
        "repsMax": 8,
        "rpe": 8,
        "descanso": "2 min",
        "carga": "Goma negra (la más fina)"
      },
      "nota": "Peldaño 4 de la escalera de dominadas. Cuando salgan 3 × 8 limpias con la negra, pasa al peldaño 5: dominadas sin goma.",
      "porque": "La variante sube con la escalera: asistida → completa → lastrada. No se salta peldaño."
    },
    {
      "id": "pull.3",
      "dia": "pull",
      "principal": false,
      "patron": "remo-horizontal",
      "superserie": "A1",
      "variantes": [
        "remo-polea-sentado",
        "remo-maquina-pecho",
        "remo-mancuerna-una-mano"
      ],
      "prescripcion": {
        "series": 4,
        "repsMin": 6,
        "repsMax": 6,
        "rpe": 8,
        "descanso": "75 s por ronda",
        "carga": "85 kg (haces 80 × 10)"
      },
      "porque": "Pendlay fuera por la lumbar: polea y remo apoyado en pecho dan la misma espalda sin cizalla."
    },
    {
      "id": "pull.4",
      "dia": "pull",
      "principal": false,
      "patron": "deltoides-posterior",
      "superserie": "A2",
      "variantes": [
        "face-pull",
        "pajaros-posterior",
        "pec-deck-invertido"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": 15,
        "repsMax": 15,
        "rpe": 8,
        "carga": "25 kg"
      },
      "porque": "Salud de hombro: compensa todo el press del lunes y el sábado."
    },
    {
      "id": "pull.5",
      "dia": "pull",
      "principal": false,
      "patron": "curl-biceps-fijo",
      "superserie": "B1",
      "variantes": [
        "curl-barra-ez",
        "curl-banco-scott",
        "curl-martillo"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": 6,
        "repsMax": 8,
        "rpe": 9,
        "descanso": "60 s por ronda",
        "carga": "30 kg"
      },
      "porque": "Scott fija el codo; martillo entra braquial y antebrazo."
    },
    {
      "id": "pull.6",
      "dia": "pull",
      "principal": false,
      "patron": "carga-agarre",
      "superserie": "B2",
      "variantes": [
        "paseo-granjero",
        "paseo-maleta"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": "30 m",
        "repsMax": "30 m",
        "carga": "2 × 32 kg"
      },
      "porque": "Agarre, trapecio y core en anti-flexión: la fuerza militar de cargar cosas, con la columna neutra. La maleta añade anti-inclinación."
    },
    {
      "id": "legs.1",
      "dia": "legs",
      "principal": true,
      "patron": "sentadilla",
      "variantes": [
        "sentadilla-libre-barra",
        "sentadilla-frontal",
        "hack-squat"
      ],
      "prescripcion": {
        "series": "Onda",
        "repsMin": 3,
        "repsMax": 5,
        "rpe": "7-8",
        "descanso": "3 min"
      },
      "onda": [
        {
          "sem": "S1",
          "carga": "105 kg"
        },
        {
          "sem": "S2",
          "carga": "110 kg"
        },
        {
          "sem": "S3",
          "carga": "115 kg"
        },
        {
          "sem": "S4",
          "carga": "120 × 2 · 3 × 3 @ 115"
        },
        {
          "sem": "S5",
          "carga": "105 kg"
        }
      ],
      "referencia": "140 × 1 (1 nov) · 110 × 5 × 4 (27 nov). RM est. ~135-140 kg. Pierna solo 4 veces en dos meses: la onda sale de ~135.",
      "porque": "La sentadilla es el ancla del tren inferior. El hack squat entra solo de rescate (sueño ≤2 o lumbar)."
    },
    {
      "id": "legs.2",
      "dia": "legs",
      "principal": false,
      "patron": "cuadriceps-maquina",
      "variantes": [
        "hack-squat",
        "prensa-piernas",
        "sentadilla-bulgara"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": 6,
        "repsMax": 8,
        "rpe": 8,
        "descanso": "2 min",
        "carga": "210 kg (200 × 10 en oct)"
      },
      "porque": "Pesado y sin carga espinal: suma volumen de fuerza de cuádriceps después del ★."
    },
    {
      "id": "legs.3",
      "dia": "legs",
      "principal": false,
      "patron": "unilateral",
      "variantes": [
        "sentadilla-bulgara",
        "prensa",
        "sentadilla-box"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": 6,
        "repsMax": 6,
        "rpe": 8,
        "descanso": "90 s",
        "carga": "2 × 16 kg · por pierna"
      },
      "porque": "Unilateral: corrige asimetrías y carga la pierna con la mitad de compresión en la columna."
    },
    {
      "id": "legs.4",
      "dia": "legs",
      "principal": false,
      "patron": "femoral",
      "superserie": "A1",
      "variantes": [
        "curl-femoral-sentado",
        "curl-femoral-tumbado",
        "curl-nordico-asistido"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": 8,
        "repsMax": 8,
        "rpe": 9,
        "descanso": "60 s por ronda",
        "carga": "60 kg"
      },
      "porque": "Sentado trabaja el femoral con cadera flexionada (más estiramiento); tumbado con cadera extendida."
    },
    {
      "id": "legs.5",
      "dia": "legs",
      "principal": false,
      "patron": "gemelo",
      "superserie": "A2",
      "variantes": [
        "gemelo-de-pie",
        "gemelo-prensa",
        "gemelo-unilateral-mancuerna"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": 8,
        "repsMax": 10,
        "rpe": 9,
        "carga": "Pausa 1 s abajo"
      }
    },
    {
      "id": "fb.1",
      "dia": "fuerzab",
      "principal": true,
      "patron": "empuje-vertical",
      "variantes": [
        "press-militar-pie-barra",
        "press-militar-sentado-mancuernas"
      ],
      "prescripcion": {
        "series": "Onda",
        "repsMin": 3,
        "repsMax": 5,
        "rpe": "7-8",
        "descanso": "3 min"
      },
      "onda": [
        {
          "sem": "S1",
          "carga": "42,5 kg"
        },
        {
          "sem": "S2",
          "carga": "45 kg"
        },
        {
          "sem": "S3",
          "carga": "47,5 kg"
        },
        {
          "sem": "S4",
          "carga": "50 × 2 · 3 × 3 @ 47,5"
        },
        {
          "sem": "S5",
          "carga": "42,5 kg"
        }
      ],
      "referencia": "50 × 6 × 4 (21 y 30 nov) · 40-45 × 6 en dic. RM est. ~55-58 kg",
      "porque": "De pie es el press militar de verdad: glúteo y core apretados. Sentado solo si la lumbar avisa."
    },
    {
      "id": "fb.2",
      "dia": "fuerzab",
      "principal": false,
      "patron": "sentadilla-tecnica",
      "variantes": [
        "sentadilla-pausa",
        "sentadilla-box",
        "sentadilla-frontal"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": 3,
        "repsMax": 3,
        "rpe": 7,
        "descanso": "2 min"
      },
      "onda": [
        {
          "sem": "S1",
          "carga": "85 kg"
        },
        {
          "sem": "S2",
          "carga": "90 kg"
        },
        {
          "sem": "S3",
          "carga": "95 kg"
        },
        {
          "sem": "S4",
          "carga": "95 kg"
        },
        {
          "sem": "S5",
          "carga": "2 × 3 @ 85 kg"
        }
      ],
      "porque": "Segundo estímulo de sentadilla sin fatiga: la pausa quita el rebote y enseña la salida del hoyo."
    },
    {
      "id": "fb.3",
      "dia": "fuerzab",
      "principal": false,
      "patron": "empuje-horizontal-2",
      "variantes": [
        "press-banca-cerrado",
        "press-banca-mancuernas"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": 5,
        "repsMax": 5,
        "rpe": 7,
        "descanso": "2 min",
        "carga": "65 kg"
      },
      "porque": "Segunda exposición de banca con más tríceps y menos hombro."
    },
    {
      "id": "fb.4",
      "dia": "fuerzab",
      "principal": false,
      "patron": "tiron-vertical-2",
      "superserie": "A1",
      "variantes": [
        "dominada-supina",
        "dominada-asistida-banda",
        "jalon-pecho-pronado-ancho"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": "RIR 2",
        "repsMax": "RIR 2",
        "descanso": "75 s por ronda",
        "carga": "Goma negra si hace falta"
      },
      "porque": "Supina cuesta menos que la pronada y suma repeticiones de calidad sin pisar el martes."
    },
    {
      "id": "fb.5",
      "dia": "fuerzab",
      "principal": false,
      "patron": "core-antirrotacion",
      "superserie": "A2",
      "variantes": [
        "pallof-press",
        "core-rueda-abdominal"
      ],
      "prescripcion": {
        "series": 3,
        "repsMin": "10/lado",
        "repsMax": "10/lado",
        "carga": "Pausa 2 s al frente"
      },
      "porque": "Anti-rotación sin carga espinal: el core que protege la lumbar en sentadilla y peso muerto."
    }
  ],
  "ejercicios": {
    "peso-muerto-trap-bar": {
      "nombre": "Peso muerto con trap bar (asas bajas)",
      "ejecucion": "Sitúate dentro del trap bar con el pecho alto y agarre en las asas bajas. Empuja el suelo con las piernas y sube el torso casi vertical; la carga cae en línea con tu centro de masa, así que no hace falta echar la cadera tan atrás como en el convencional.",
      "imagen0": "assets/img/peso-muerto-trap-bar-0.jpeg",
      "imagen1": "assets/img/peso-muerto-trap-bar-1.jpeg"
    },
    "peso-muerto-convencional": {
      "nombre": "Peso muerto convencional",
      "ejecucion": "Barra pegada a la espinilla y espalda neutra. Empuja el suelo con los pies y bloquea la cadera arriba; no tires con la lumbar.",
      "imagen0": "assets/img/peso-muerto-convencional-0.jpeg",
      "imagen1": "assets/img/peso-muerto-convencional-1.jpeg"
    },
    "peso-muerto-sumo": {
      "nombre": "Peso muerto sumo",
      "ejecucion": "Pies bien abiertos y puntas hacia fuera, agarre dentro de las piernas. Rompe con cadera y rodilla a la vez manteniendo el torso más vertical; empuja las rodillas hacia fuera durante todo el recorrido.",
      "imagen0": null,
      "imagen1": null
    },
    "dominada-lastrada": {
      "nombre": "Dominadas lastradas",
      "ejecucion": "Cuelga con las escápulas activas y tira llevando los codos abajo hasta pasar la barbilla. Baja controlado a extensión completa.",
      "imagen0": "assets/img/dominada-lastrada-0.jpeg",
      "imagen1": "assets/img/dominada-lastrada-1.jpeg"
    },
    "dominada-neutra-lastrada": {
      "nombre": "Dominada neutra lastrada",
      "ejecucion": "Mismo gesto que la dominada lastrada pero con agarre neutro (palmas encaradas), que descarga el codo. Tira llevando el pecho a las manos y baja a extensión completa sin balanceo.",
      "imagen0": null,
      "imagen1": null
    },
    "jalon-pecho-pronado-ancho": {
      "nombre": "Jalón al pecho pronado ancho",
      "ejecucion": "Agarre ancho y pronado, tronco ligeramente inclinado atrás. Lleva la barra a la parte alta del pecho apretando escápulas y sube controlado sin dejar que la barra tire de ti.",
      "imagen0": null,
      "imagen1": null
    },
    "remo-pendlay": {
      "nombre": "Remo con barra (Pendlay)",
      "ejecucion": "Bisagra de cadera, tronco firme casi paralelo al suelo. Lleva la barra al ombligo apretando escápulas; sin balanceo lumbar.",
      "imagen0": "assets/img/remo-pendlay-0.jpeg",
      "imagen1": "assets/img/remo-pendlay-1.jpeg"
    },
    "remo-maquina-pecho": {
      "nombre": "Remo en máquina apoyado en pecho",
      "ejecucion": "Pecho fijo contra el respaldo, sin ninguna opción de impulso lumbar. Tira de las asas hacia atrás apretando las escápulas y estira completo antes de la siguiente repetición.",
      "imagen0": "assets/img/remo-maquina-pecho-0.jpeg",
      "imagen1": "assets/img/remo-maquina-pecho-1.jpeg"
    },
    "remo-mancuerna-una-mano": {
      "nombre": "Remo con mancuerna a una mano",
      "ejecucion": "Apoya rodilla y mano en el banco, espalda paralela al suelo. Tira del codo hacia atrás y arriba pegado al costado; evita rotar el tronco para ayudarte.",
      "imagen0": null,
      "imagen1": null
    },
    "remo-polea-sentado": {
      "nombre": "Remo en polea sentado",
      "ejecucion": "Pecho alto, tira del asa al abdomen bajo llevando los codos atrás. Estira al frente sin redondear la espalda.",
      "imagen0": "assets/img/remo-polea-sentado-0.jpeg",
      "imagen1": "assets/img/remo-polea-sentado-1.jpeg"
    },
    "jalon-neutro-una-mano": {
      "nombre": "Jalón neutro a una mano",
      "ejecucion": "Agarre neutro de una mano en la polea alta, tronco firme. Tira el codo hacia abajo y atrás pegado a las costillas; estira arriba sin dejar que el hombro se encoja.",
      "imagen0": null,
      "imagen1": null
    },
    "remo-en-maquina": {
      "nombre": "Remo en máquina",
      "ejecucion": "Ajusta el respaldo para que el agarre quede a la altura del esternón. Tira apretando escápulas al final del recorrido y vuelve controlado sin perder tensión.",
      "imagen0": null,
      "imagen1": null
    },
    "face-pull": {
      "nombre": "Face pull / posterior en polea",
      "ejecucion": "Cuerda a la altura de la cara y codos altos. Separa hacia las orejas rotando hacia fuera; aprieta el deltoides posterior.",
      "imagen0": "assets/img/face-pull-0.jpeg",
      "imagen1": "assets/img/face-pull-1.jpeg"
    },
    "pajaros-posterior": {
      "nombre": "Pájaros en polea cruzada",
      "ejecucion": "Codos casi fijos, abre en arco hasta la línea de hombros. Aprieta el posterior sin usar la lumbar.",
      "imagen0": "assets/img/pajaros-posterior-0.jpeg",
      "imagen1": "assets/img/pajaros-posterior-1.jpeg"
    },
    "pec-deck-invertido": {
      "nombre": "Pec deck invertido",
      "ejecucion": "Siéntate mirando al respaldo del pec deck, brazos casi extendidos. Abre llevando los brazos atrás apretando el deltoides posterior, sin encoger los hombros.",
      "imagen0": null,
      "imagen1": null
    },
    "curl-barra-ez": {
      "nombre": "Curl con barra EZ",
      "ejecucion": "Codos fijos al costado, sube por contracción del bíceps. Baja lento; nada de impulso de cadera.",
      "imagen0": "assets/img/curl-barra-ez-0.jpeg",
      "imagen1": "assets/img/curl-barra-ez-1.jpeg"
    },
    "curl-banco-scott": {
      "nombre": "Curl en banco Scott",
      "ejecucion": "Apoya el tríceps en el banco Scott, que fija el codo y elimina el impulso. Sube por contracción completa y baja lento sin despegar el brazo del apoyo.",
      "imagen0": null,
      "imagen1": null
    },
    "curl-arana": {
      "nombre": "Curl de araña",
      "ejecucion": "Tumbado boca abajo sobre un banco inclinado, brazos colgando al frente. Sube en contracción pura de bíceps; el pecho contra el banco impide cualquier balanceo.",
      "imagen0": null,
      "imagen1": null
    },
    "curl-inclinado-mancuernas": {
      "nombre": "Curl inclinado con mancuernas",
      "ejecucion": "Banco a ~60° con los brazos colgando atrás para estirar el bíceps. Sube sin adelantar el codo.",
      "imagen0": "assets/img/curl-inclinado-mancuernas-0.jpeg",
      "imagen1": "assets/img/curl-inclinado-mancuernas-1.jpeg"
    },
    "curl-bayesian-polea": {
      "nombre": "Curl Bayesian en polea",
      "ejecucion": "De espaldas a la polea baja, un paso adelante para que el cable tire del brazo hacia atrás. El bíceps queda en tensión constante incluso en el estiramiento, que es donde más crece; sube sin mover el codo hacia delante.",
      "imagen0": null,
      "imagen1": null
    },
    "curl-martillo": {
      "nombre": "Curl de bíceps (martillo)",
      "ejecucion": "Agarre neutro con pulgares arriba y codos quietos. Sube sin balanceo; trabaja braquial y antebrazo.",
      "imagen0": "assets/img/curl-martillo-0.jpeg",
      "imagen1": "assets/img/curl-martillo-1.jpeg"
    },
    "press-banca-barra": {
      "nombre": "Press banca plano con barra",
      "ejecucion": "Escápulas retraídas y ligero arco. Baja la barra al esternón con codos a ~45° y empuja hasta bloqueo.",
      "imagen0": "assets/img/press-banca-barra-0.jpeg",
      "imagen1": "assets/img/press-banca-barra-1.jpeg"
    },
    "press-banca-mancuernas": {
      "nombre": "Press banca con mancuernas",
      "ejecucion": "Mismo patrón que con barra pero con mancuernas, que dan más rango en el estiramiento y no fijan la muñeca. Baja controlado a los lados del pecho y empuja juntando las mancuernas arriba sin chocarlas.",
      "imagen0": null,
      "imagen1": null
    },
    "press-banca-cerrado": {
      "nombre": "Press banca agarre cerrado",
      "ejecucion": "Agarre a la anchura de hombros, codos pegados al cuerpo en la bajada. Empuja llevando el énfasis al tríceps; es la salida cuando el hombro protesta con el agarre ancho.",
      "imagen0": "assets/img/press-banca-cerrado-0.jpeg",
      "imagen1": "assets/img/press-banca-cerrado-1.jpeg"
    },
    "press-militar-pie-barra": {
      "nombre": "Press militar de pie con barra",
      "ejecucion": "Glúteo y core apretados, barra sobre las clavículas. Empuja vertical y mete la cabeza al pasar la frente.",
      "imagen0": "assets/img/press-militar-pie-barra-0.jpeg",
      "imagen1": "assets/img/press-militar-pie-barra-1.jpeg"
    },
    "press-militar-sentado-mancuernas": {
      "nombre": "Press militar sentado con mancuernas",
      "ejecucion": "Sentado con respaldo, que quita la demanda de estabilidad de core y lumbar — útil a las 6:30 en ayunas. Empuja las mancuernas arriba hasta casi tocarse sin bloquear de golpe el codo.",
      "imagen0": null,
      "imagen1": null
    },
    "press-arnold": {
      "nombre": "Press Arnold",
      "ejecucion": "Empieza con las palmas mirándote y rota las muñecas hacia fuera según subes. El giro añade recorrido al deltoides anterior; controla la bajada deshaciendo la rotación.",
      "imagen0": null,
      "imagen1": null
    },
    "press-inclinado-mancuernas": {
      "nombre": "Press inclinado con mancuernas",
      "ejecucion": "Banco a 30°, baja las mancuernas al borde superior del pecho. Empuja juntándolas arriba sin chocarlas.",
      "imagen0": "assets/img/press-inclinado-mancuernas-0.jpeg",
      "imagen1": "assets/img/press-inclinado-mancuernas-1.jpeg"
    },
    "press-inclinado-barra-30": {
      "nombre": "Press inclinado con barra 30°",
      "ejecucion": "Banco a 30°, baja la barra a la parte alta del pecho con los codos a ~45°. Permite más carga que las mancuernas cuando el objetivo es sumar kilos en el patrón.",
      "imagen0": null,
      "imagen1": null
    },
    "cruces-polea-abajo-arriba": {
      "nombre": "Cruces en polea de abajo a arriba",
      "ejecucion": "Poleas bajas, un paso adelante con el torso ligeramente inclinado. Lleva las manos en diagonal hacia arriba y adentro apretando el pectoral superior en máximo estiramiento; no dejes que los hombros suban.",
      "imagen0": null,
      "imagen1": null
    },
    "fondos-paralelas-lastre": {
      "nombre": "Fondos en paralelas (lastre)",
      "ejecucion": "Inclina el torso hacia delante para cargar el pecho. Baja hasta ~90° de codo y sube sin bloquear de golpe.",
      "imagen0": "assets/img/fondos-paralelas-lastre-0.jpeg",
      "imagen1": "assets/img/fondos-paralelas-lastre-1.jpeg"
    },
    "press-declinado-mancuernas": {
      "nombre": "Press declinado con mancuernas",
      "ejecucion": "Banco declinado, baja las mancuernas al borde inferior del pecho. Empuja en diagonal hacia arriba; es la salida cuando el lastre en fondos se vuelve incómodo de enganchar.",
      "imagen0": null,
      "imagen1": null
    },
    "fondos-maquina": {
      "nombre": "Fondos en máquina",
      "ejecucion": "La máquina permite ajustar el peso con precisión cuando el lastre no es cómodo. Inclina el torso al frente para cargar el pecho y baja hasta ~90° de codo.",
      "imagen0": null,
      "imagen1": null
    },
    "elevaciones-laterales": {
      "nombre": "Elevaciones laterales",
      "ejecucion": "Sube liderando con los codos, no con las manos, hasta la línea de los hombros. Baja lento sin encoger el trapecio.",
      "imagen0": "assets/img/elevaciones-laterales-0.jpeg",
      "imagen1": "assets/img/elevaciones-laterales-1.jpeg"
    },
    "lateral-polea-unilateral": {
      "nombre": "Lateral en polea (unilateral)",
      "ejecucion": "Polea baja a un lado, tira en diagonal hacia arriba con el codo ligeramente flexionado. La polea da tensión ya desde abajo, donde la mancuerna no aporta nada; baja controlado hasta rozar el muslo.",
      "imagen0": null,
      "imagen1": null
    },
    "lateral-inclinado-mancuerna": {
      "nombre": "Lateral inclinado con mancuerna",
      "ejecucion": "Apoya el torso en un banco inclinado a ~30° tumbado de lado. La posición exagera el estiramiento del deltoides lateral en el punto bajo; sube sin impulso del tronco.",
      "imagen0": null,
      "imagen1": null
    },
    "extension-triceps-sobre-cabeza": {
      "nombre": "Extensión de tríceps sobre la cabeza",
      "ejecucion": "Cuerda por encima de la cabeza y codos apuntando al frente. Estira hasta bloquear sintiendo la cabeza larga.",
      "imagen0": "assets/img/extension-triceps-sobre-cabeza-0.jpeg",
      "imagen1": "assets/img/extension-triceps-sobre-cabeza-1.jpeg"
    },
    "press-frances-ez": {
      "nombre": "Press francés con EZ",
      "ejecucion": "Tumbado en banco plano, barra EZ sobre la frente con los codos fijos apuntando al techo. Baja controlado hasta rozar la frente y extiende sin abrir los codos.",
      "imagen0": null,
      "imagen1": null
    },
    "extension-triceps-polea": {
      "nombre": "Extensión de tríceps en polea",
      "ejecucion": "Codos pegados al costado, extiende hasta abajo. Aprieta el tríceps y sube sin abrir los codos.",
      "imagen0": "assets/img/extension-triceps-polea-0.jpeg",
      "imagen1": "assets/img/extension-triceps-polea-1.jpeg"
    },
    "sentadilla-libre-barra": {
      "nombre": "Sentadilla libre con barra",
      "ejecucion": "Barra sobre el trapecio y pies a la anchura de hombros. Rompe cadera y rodilla a la vez y baja del paralelo con la espalda firme.",
      "imagen0": "assets/img/sentadilla-libre-barra-0.jpeg",
      "imagen1": "assets/img/sentadilla-libre-barra-1.jpeg"
    },
    "hack-squat": {
      "nombre": "Hack squat",
      "ejecucion": "Espalda contra el respaldo, pies en el centro de la plataforma. El recorrido guiado quita toda la carga espinal; baja controlado hasta ~90° y empuja con el talón.",
      "imagen0": "assets/img/hack-squat-0.jpeg",
      "imagen1": "assets/img/hack-squat-1.jpeg"
    },
    "sentadilla-frontal": {
      "nombre": "Sentadilla frontal",
      "ejecucion": "Barra sobre los deltoides anteriores, codos altos. El torso se mantiene más vertical que en la sentadilla trasera; baja controlado sin dejar caer los codos.",
      "imagen0": null,
      "imagen1": null
    },
    "rdl": {
      "nombre": "Peso muerto rumano (RDL)",
      "ejecucion": "Rodillas casi fijas, lleva la cadera atrás bajando la barra pegada a las piernas. Para al notar el femoral y sube apretando glúteo.",
      "imagen0": "assets/img/rdl-0.jpeg",
      "imagen1": "assets/img/rdl-1.jpeg"
    },
    "rdl-mancuernas": {
      "nombre": "RDL con mancuernas",
      "ejecucion": "Mismo gesto que el RDL con barra pero con mancuernas a los lados de las piernas, que dan más rango libre. Para al notar el estiramiento del femoral y sube apretando glúteo.",
      "imagen0": null,
      "imagen1": null
    },
    "buenos-dias": {
      "nombre": "Buenos días",
      "ejecucion": "Barra sobre el trapecio como en sentadilla, rodillas casi fijas. Lleva la cadera atrás bajando el torso hasta sentir el femoral; el vector cambia respecto al RDL sin cambiar el patrón de bisagra.",
      "imagen0": null,
      "imagen1": null
    },
    "sentadilla-bulgara": {
      "nombre": "Sentadilla búlgara",
      "ejecucion": "Pie trasero elevado en un banco, peso en la pierna delantera. Baja vertical hasta que la rodilla trasera casi toque el suelo; mantén el torso alto para que no se convierta en bisagra.",
      "imagen0": "assets/img/sentadilla-bulgara-0.jpeg",
      "imagen1": "assets/img/sentadilla-bulgara-1.jpeg"
    },
    "prensa": {
      "nombre": "Prensa a una pierna",
      "ejecucion": "Pie centrado en la plataforma, baja controlado hasta ~90°. Empuja con el talón sin bloquear del todo la rodilla; a una pierna, controla que la rodilla no se vaya hacia dentro.",
      "imagen0": "assets/img/prensa-0.jpeg",
      "imagen1": "assets/img/prensa-1.jpeg"
    },
    "curl-femoral-sentado": {
      "nombre": "Curl femoral sentado",
      "ejecucion": "Ajusta el rodillo sobre el tendón y tronco pegado al respaldo. Flexiona las rodillas al máximo y suelta lento.",
      "imagen0": "assets/img/curl-femoral-sentado-0.jpeg",
      "imagen1": "assets/img/curl-femoral-sentado-1.jpeg"
    },
    "curl-femoral-tumbado": {
      "nombre": "Curl femoral tumbado",
      "ejecucion": "Tumbado boca abajo, cadera extendida contra el banco. Flexiona las rodillas llevando el talón al glúteo y suelta lento; con la cadera extendida el énfasis cambia respecto al sentado.",
      "imagen0": null,
      "imagen1": null
    },
    "curl-nordico-asistido": {
      "nombre": "Curl nórdico asistido",
      "ejecucion": "De rodillas con los tobillos sujetos, baja el torso lo más lento posible resistiendo con el femoral. Ayúdate con las manos en el suelo al final del rango; es puramente excéntrico.",
      "imagen0": null,
      "imagen1": null
    },
    "extension-cuadriceps": {
      "nombre": "Extensiones de cuádriceps",
      "ejecucion": "Espalda al respaldo, extiende arriba y aprieta un segundo. Baja controlado sin soltar el peso de golpe.",
      "imagen0": "assets/img/extension-cuadriceps-0.jpeg",
      "imagen1": "assets/img/extension-cuadriceps-1.jpeg"
    },
    "extension-cuadriceps-unilateral": {
      "nombre": "Extensión unilateral de cuádriceps",
      "ejecucion": "Misma máquina, una pierna cada vez. Permite igualar fuerza entre piernas y cerrar más el rango sin que la pierna dominante compense.",
      "imagen0": null,
      "imagen1": null
    },
    "sissy-squat": {
      "nombre": "Sissy squat",
      "ejecucion": "Sujeto a un apoyo, sube de puntillas e inclina rodillas y torso atrás en línea recta. El cuádriceps trabaja en máximo estiramiento con el peso corporal; para si la rodilla molesta.",
      "imagen0": null,
      "imagen1": null
    },
    "gemelo-de-pie": {
      "nombre": "Gemelo de pie",
      "ejecucion": "Sube a la punta al máximo rango y pausa arriba. Baja lento buscando el estiramiento completo del gemelo.",
      "imagen0": "assets/img/gemelo-de-pie-0.jpeg",
      "imagen1": "assets/img/gemelo-de-pie-1.jpeg"
    },
    "gemelo-prensa": {
      "nombre": "Gemelo en prensa",
      "ejecucion": "Pies en la parte baja de la plataforma de prensa, piernas casi extendidas. Empuja con la punta del pie en rango completo; la posición sentada quita el equilibrio de la ecuación.",
      "imagen0": null,
      "imagen1": null
    },
    "gemelo-unilateral-mancuerna": {
      "nombre": "Gemelo unilateral con mancuerna",
      "ejecucion": "Una mancuerna en la mano del lado que trabaja, apoyo en la punta de un step. Baja hasta el estiramiento completo del talón y sube al máximo; una pierna cada vez para no compensar con la dominante.",
      "imagen0": null,
      "imagen1": null
    },
    "gemelo-sentado": {
      "nombre": "Gemelo sentado / sóleo",
      "ejecucion": "Rodillas a 90° con el peso sobre los muslos. Sube a la punta y baja profundo enfocando el sóleo.",
      "imagen0": "assets/img/gemelo-sentado-0.jpeg",
      "imagen1": "assets/img/gemelo-sentado-1.jpeg"
    },
    "core-rueda-abdominal": {
      "nombre": "Core — rueda abdominal",
      "ejecucion": "Core apretado, rueda hacia delante sin arquear la lumbar. Vuelve tirando con el abdomen, no con los brazos.",
      "imagen0": "assets/img/core-rueda-abdominal-0.jpeg",
      "imagen1": "assets/img/core-rueda-abdominal-1.jpeg"
    },
    "remo-invertido": {
      "nombre": "Remo invertido",
      "ejecucion": "Barra a la altura de la cadera, cuerpo recto como una tabla. Cuanto más horizontal te colocas, más pesa. Lleva el pecho a la barra apretando las escápulas.",
      "imagen0": "assets/img/remo-invertido-0.jpeg",
      "imagen1": "assets/img/remo-invertido-1.jpeg"
    },
    "retraccion-escapular-colgado": {
      "nombre": "Retracción escapular + colgado",
      "ejecucion": "Cuelga con los brazos rectos y «mete» los hombros hacia abajo sin doblar el codo. Enseña a iniciar el tirón y forja el agarre.",
      "imagen0": "assets/img/retraccion-escapular-colgado-0.jpeg",
      "imagen1": "assets/img/retraccion-escapular-colgado-1.jpeg"
    },
    "negativas-dominada": {
      "nombre": "Negativas de dominada",
      "ejecucion": "Sube de un salto o con una silla hasta la barbilla sobre la barra y baja lo más lento que puedas. La fase excéntrica es la que más fuerza construye.",
      "imagen0": "assets/img/negativas-dominada-0.jpeg",
      "imagen1": "assets/img/negativas-dominada-1.jpeg"
    },
    "dominada-asistida-banda": {
      "nombre": "Dominada asistida con banda",
      "ejecucion": "Engancha una banda a la barra y pisa el lazo. Ve pasando a bandas más finas según ganes fuerza; la técnica es idéntica a la completa.",
      "imagen0": "assets/img/dominada-asistida-banda-0.jpeg",
      "imagen1": "assets/img/dominada-asistida-banda-1.jpeg"
    },
    "dominada-completa": {
      "nombre": "Dominada completa",
      "ejecucion": "Barbilla por encima de la barra y baja hasta extender los brazos del todo. Aquí ya estás dentro del programa.",
      "imagen0": "assets/img/dominada-completa-0.jpeg",
      "imagen1": "assets/img/dominada-completa-1.jpeg"
    },
    "fondos-banco": {
      "nombre": "Fondos en banco",
      "ejecucion": "Manos en el borde del banco, baja el cuerpo doblando los codos hasta ~90°. Cuanto más lejos apoyas los pies, más cuesta.",
      "imagen0": "assets/img/fondos-banco-0.jpeg",
      "imagen1": "assets/img/fondos-banco-1.jpeg"
    },
    "sosten-apoyo": {
      "nombre": "Sostén en apoyo",
      "ejecucion": "Súbete a las paralelas con los brazos rectos y estabiliza. Prepara hombro y codo para sostener tu peso — clave viniendo de dos años parado.",
      "imagen0": "assets/img/sosten-apoyo-0.jpeg",
      "imagen1": "assets/img/sosten-apoyo-1.jpeg"
    },
    "negativas-fondo": {
      "nombre": "Negativas de fondo",
      "ejecucion": "Parte arriba con los brazos rectos y baja lentísimo. No rebotes en el fondo; controla el rango y ve ganando profundidad sin forzar el hombro.",
      "imagen0": "assets/img/negativas-fondo-0.jpeg",
      "imagen1": "assets/img/negativas-fondo-1.jpeg"
    },
    "fondos-asistidos": {
      "nombre": "Fondos asistidos",
      "ejecucion": "Usa la máquina de fondos asistidos o una banda cruzada en las paralelas. Reduce la ayuda poco a poco, misma técnica que la completa.",
      "imagen0": "assets/img/fondos-asistidos-0.jpeg",
      "imagen1": "assets/img/fondos-asistidos-1.jpeg"
    },
    "fondos-completos": {
      "nombre": "Fondos completos",
      "ejecucion": "Ligera inclinación del torso al frente para cargar el pecho; sube sin bloquear de golpe. Ya estás en la versión del programa.",
      "imagen0": "assets/img/fondos-completos-0.jpeg",
      "imagen1": "assets/img/fondos-completos-1.jpeg"
    },
    "peso-muerto-trap-bar-alto": {
      "nombre": "Peso muerto con trap bar (asas altas)",
      "ejecucion": "Asas altas: el recorrido arranca unos centímetros más arriba y la cadera no tiene que bajar tanto, que es lo que pide una lumbar recién recuperada. Empuja el suelo con el pecho alto; si la espalda se redondea en una repetición, la serie se acaba ahí.",
      "imagen0": "assets/img/peso-muerto-trap-bar-alto-0.jpeg",
      "imagen1": "assets/img/peso-muerto-trap-bar-alto-1.jpeg"
    },
    "prensa-piernas": {
      "nombre": "Prensa de piernas",
      "ejecucion": "Pies a la anchura de cadera en el centro de la plataforma, lumbar pegada al respaldo. Baja hasta donde la pelvis no se despega del asiento y empuja sin bloquear la rodilla de golpe.",
      "imagen0": "assets/img/prensa-piernas-0.jpeg",
      "imagen1": "assets/img/prensa-piernas-1.jpeg"
    },
    "paseo-granjero": {
      "nombre": "Paseo del granjero",
      "ejecucion": "Una carga pesada en cada mano, hombros abajo y atrás, core apretado como en una plancha. Pasos cortos y rápidos; si el tronco se inclina o la cadera se balancea, sobra peso.",
      "imagen0": "assets/img/paseo-granjero-0.jpeg",
      "imagen1": "assets/img/paseo-granjero-1.jpeg"
    },
    "paseo-maleta": {
      "nombre": "Paseo de maleta (un lado)",
      "ejecucion": "Una sola mancuerna pesada y el tronco no puede inclinarse hacia ella. Trabaja oblicuos y cuadrado lumbar en anti-inclinación; cambia de mano en cada tramo.",
      "imagen0": null,
      "imagen1": null
    },
    "pallof-press": {
      "nombre": "Press Pallof",
      "ejecucion": "De lado a la polea a la altura del pecho, empuja el agarre al frente y aguanta 2 s sin dejar que el tronco gire. Es anti-rotación pura: no compenses con la cadera.",
      "imagen0": "assets/img/pallof-press-0.jpeg",
      "imagen1": "assets/img/pallof-press-1.jpeg"
    },
    "dominada-supina": {
      "nombre": "Dominada supina (chin-up)",
      "ejecucion": "Agarre supino a la anchura de hombros; tira llevando el pecho a la barra y baja a extensión completa. Sin balanceo: si hay que patalear, la serie ha terminado.",
      "imagen0": "assets/img/dominada-supina-0.jpeg",
      "imagen1": "assets/img/dominada-supina-1.jpeg"
    },
    "sentadilla-pausa": {
      "nombre": "Sentadilla con pausa (2 s)",
      "ejecucion": "Baja a profundidad, quédate 2 s quieto abajo sin perder tensión y sube. Sin rebote: obliga a salir del hoyo con fuerza pura y fija la posición.",
      "imagen0": "assets/img/sentadilla-libre-barra-0.jpeg",
      "imagen1": "assets/img/sentadilla-libre-barra-1.jpeg"
    },
    "sentadilla-box": {
      "nombre": "Sentadilla al cajón",
      "ejecucion": "Siéntate atrás sobre un cajón a la altura del paralelo, apoyo breve sin relajarte y sube. Limita la profundidad y la cizalla: es la variante de rescate si la lumbar o la rodilla protestan.",
      "imagen0": "assets/img/sentadilla-box-0.jpeg",
      "imagen1": "assets/img/sentadilla-box-1.jpeg"
    }
  },
  "bloques": [
    {
      "id": "A",
      "semanas": "1-5"
    },
    {
      "id": "B",
      "semanas": "6-10"
    },
    {
      "id": "C",
      "semanas": "11-15"
    }
  ],
  "fase2FullBody": {
    "nota": "El objetivo no es progresar: es mantener el músculo y la técnica con 5 horas de sueño roto. Si una semana solo sale una sesión, es una victoria, no un fallo.",
    "dias": [
      {
        "id": "A",
        "ejercicios": [
          {
            "nombre": "Hack squat (o sentadilla)",
            "prescripcion": "3 × 5-6 · RPE 7"
          },
          {
            "nombre": "Press banca",
            "prescripcion": "3 × 5-6 · RPE 7"
          },
          {
            "nombre": "Remo apoyado en pecho",
            "prescripcion": "3 × 8-10 · RPE 8"
          },
          {
            "nombre": "Elevación lateral",
            "prescripcion": "3 × 15 · RPE 9"
          },
          {
            "nombre": "Curl EZ",
            "prescripcion": "2 × 10"
          }
        ]
      },
      {
        "id": "B",
        "ejercicios": [
          {
            "nombre": "Peso muerto (o RDL)",
            "prescripcion": "3 × 6 · RPE 7"
          },
          {
            "nombre": "Press militar sentado",
            "prescripcion": "3 × 6-8 · RPE 7"
          },
          {
            "nombre": "Dominada / jalón",
            "prescripcion": "3 × 8 · RPE 8"
          },
          {
            "nombre": "Prensa",
            "prescripcion": "2 × 10-12"
          },
          {
            "nombre": "Extensión de tríceps",
            "prescripcion": "2 × 12"
          },
          {
            "nombre": "Gemelo",
            "prescripcion": "2 × 12-15"
          }
        ]
      }
    ]
  },
  "reglas": {
    "proximidadFallo": [
      {
        "grupo": "★ Básicos",
        "detalle": "peso muerto, sentadilla, banca, militar",
        "regla": "En el bloque de fuerza el RPE lo marca la onda: 7 → 7,5 → 8 (RIR 3 → 2). Nunca fallo. El coste de fatiga de una serie al fallo en sentadilla es desproporcionado respecto al estímulo adicional."
      },
      {
        "grupo": "Accesorios multiarticulares",
        "detalle": "remos, jalones, prensa, fondos, press inclinado",
        "regla": "RIR 1-2 en todas las fases."
      },
      {
        "grupo": "Aislamientos y máquinas",
        "detalle": "laterales, curls, extensiones, femoral, gemelo, face pull",
        "regla": "RIR 0-1. Aquí el fallo es barato: movimiento estable, poca demanda de estabilización, recuperación rápida. Es donde se compra el estímulo sin pagar fatiga."
      }
    ],
    "tecnicasIntensidad": {
      "aplicaA": "Solo en la última serie de: elevaciones laterales, extensiones de cuádriceps, curl de bíceps, gemelo, extensión de tríceps.",
      "limite": "Máximo 2 por sesión.",
      "prohibido": "Nunca en un ★. Fuera del todo en el bloque de fuerza (dic 2026): las sesiones van a 60 min y el estímulo es la carga. Suspendidas también en fase 2 y en cualquier semana con sueño ≤2."
    },
    "ejecucion": {
      "excentrica": "2-3 s en accesorios y aislamientos, 1-2 s en las top de los ★.",
      "rango": "Rango completo, con énfasis en la posición de estiramiento. Media repetición en el estiramiento vale menos que cero; media repetición en el acortamiento es casi gratis. Si hay que recortar rango por fatiga, se recorta arriba, nunca abajo.",
      "pausaEstiramiento": "Pausa de 1 s en estiramiento en: RDL, curl inclinado, lateral inclinado, extensión de tríceps sobre la cabeza, femoral.",
      "otros": "Sin rebote, sin impulso de cadera, sin bloquear de golpe."
    },
    "progresion": [
      {
        "titulo": "★ Básicos",
        "detalle": "Onda de 5 semanas (ver tabla de la onda). Bloque siguiente: +2,5 kg tren superior, +5 kg tren inferior sobre la semana 1. Serie a más de RPE objetivo +1 → se repite la carga."
      },
      {
        "titulo": "Accesorios",
        "detalle": "Doble progresión en el rango corto: al cerrar el tope del rango en todas las series a RIR 1-2, subir el salto mínimo."
      },
      {
        "titulo": "A las 6:30",
        "detalle": "Superar las cargas de septiembre ya es ganar fuerza. En ayunas y a primera hora no se persiguen PRs: se acumulan semanas."
      }
    ],
    "descarga": {
      "frecuencia": "Semana 5 de cada onda.",
      "como": "Los ★ a 3 × 3 con la carga de la semana 1; accesorios a la mitad de series, mismo peso, RPE 7. La descarga corta volumen, no carga."
    },
    "autorregulacion": {
      "checkIn": "Anotar cada día, de 1 a 5: sueño · articulaciones · energía.",
      "señales": [
        {
          "señal": "Dos métricas en ≤2",
          "accion": "Cae Fuerza B del sábado y las series top bajan a RPE 6-7 esa semana."
        },
        {
          "señal": "Molestia articular en un patrón",
          "accion": "Cambiar a la variante B/C de ese slot, no eliminar el patrón."
        },
        {
          "señal": "Semana con sueño ≤2 y toca LEGS",
          "accion": "El hack squat sustituye a la sentadilla esa semana. El día de pierna no se salta nunca; se degrada."
        },
        {
          "señal": "Tres semanas sin sumar en ningún ★",
          "accion": "Revisar antes sueño y recuperación (FC en reposo +5 sostenida) que el programa."
        },
        {
          "señal": "Dolor lumbar irradiado, hormigueo o dolor nocturno",
          "accion": "Fuera peso muerto y sentadilla (hack + prensa) y al fisio o al médico. No es un tema de programa."
        }
      ]
    },
    "ordenRecorte": {
      "principio": "Nunca se recorta el suelo de 10.000 pasos ni el calentamiento.",
      "orden": [
        "Fuerza B del sábado",
        "Una de las dos carreras (Mié o Dom)",
        "Fusionar Push + Pull en una sola sesión de torso de 60 min"
      ]
    },
    "rotacion": [
      "Los ★ no rotan dentro de una fase. Son el ancla de la carga progresiva; si rotan, se pierde la referencia. Solo cambian por dolor articular o al cambiar de fase.",
      "Los accesorios rotan por bloques de 5 semanas (bloque A → B → C), coincidiendo con la descarga.",
      "Rotación anticipada: si un accesorio lleva 2 sesiones seguidas sin poder sumar ni una repetición ni un kilo a RPE constante, cambia a la siguiente variante del catálogo en el siguiente bloque.",
      "Máximo 2 accesorios cambiados por día y por bloque. Cambiarlo todo a la vez destruye la capacidad de comparar.",
      "La variante se elige del catálogo, en orden. No es un menú de \"lo que me apetezca hoy\"."
    ]
  },
  "escaleras": {
    "dominadas": {
      "titulo": "Progresión · Dominadas",
      "intro": "Empieza aquí si no llegas a 2 dominadas limpias. Haz este trabajo 2 veces por semana en el sitio de la dominada lastrada del día PULL, y no tengas prisa: con 43 años y dos parado, el músculo responde antes que el tendón, así que los codos y los hombros marcan el ritmo. Si aparece dolor articular, baja un peldaño.",
      "notaFase": "Esta progresión es independiente de la fase activa: sigue el mismo criterio en fase 1, 2 y 3.",
      "peldanos": [
        {
          "num": "1",
          "ejercicio": "remo-invertido",
          "objetivo": "3 × 10-12",
          "siguiente": "Sube de peldaño cuando: hagas 3×12 con el cuerpo casi horizontal y control total."
        },
        {
          "num": "2",
          "ejercicio": "retraccion-escapular-colgado",
          "objetivo": "3 × 8-10 + colgado 3 × 20-30 s",
          "siguiente": "Sube de peldaño cuando: cuelgues 30 s cómodo y controles 10 retracciones limpias."
        },
        {
          "num": "3",
          "ejercicio": "negativas-dominada",
          "objetivo": "3 × 4-5 negativas, bajando en 3-5 s",
          "siguiente": "Sube de peldaño cuando: bajes 5 negativas controladas de 5 s o más."
        },
        {
          "num": "4",
          "ejercicio": "dominada-asistida-banda",
          "objetivo": "3 × 5-8",
          "siguiente": "Sube de peldaño cuando: hagas 3×8 con una banda fina."
        },
        {
          "num": "5",
          "ejercicio": "dominada-completa",
          "objetivo": "3 × 5 (empieza en supino/neutro, que cuesta menos, y pasa a pronado)",
          "siguiente": "Sube de peldaño cuando: hagas 3×5-6 pronadas limpias, sin balanceo."
        }
      ],
      "meta": {
        "ejercicio": "dominada-lastrada",
        "nombre": "Dominada lastrada — ejercicio del día PULL",
        "objetivo": "4 × 5-8 · RPE 8-9",
        "cue": "Añade lastre pequeño (2,5-5 kg con cinturón o mochila) cuando superes 8 reps a peso corporal. Ya estás en la rutina."
      }
    },
    "fondos": {
      "titulo": "Progresión · Fondos",
      "intro": "Mismo criterio: empieza aquí si no controlas 3-5 fondos limpios en paralelas. Al principio baja solo hasta que el brazo quede paralelo al suelo y ve ganando rango sin forzar. Dos sesiones por semana en el sitio de los fondos lastrados del día PUSH.",
      "notaFase": "Esta progresión es independiente de la fase activa: sigue el mismo criterio en fase 1, 2 y 3.",
      "peldanos": [
        {
          "num": "1",
          "ejercicio": "fondos-banco",
          "objetivo": "3 × 12-15",
          "siguiente": "Sube de peldaño cuando: hagas 3×15 fáciles (pon un disco en el regazo para seguir progresando)."
        },
        {
          "num": "2",
          "ejercicio": "sosten-apoyo",
          "objetivo": "3 × 20-30 s bloqueado arriba",
          "siguiente": "Sube de peldaño cuando: aguantes 30 s firme, hombros abajo y sin temblar."
        },
        {
          "num": "3",
          "ejercicio": "negativas-fondo",
          "objetivo": "3 × 4-5 negativas de 3-5 s",
          "siguiente": "Sube de peldaño cuando: bajes 5 negativas controladas hasta ~90° de codo."
        },
        {
          "num": "4",
          "ejercicio": "fondos-asistidos",
          "objetivo": "3 × 6-10",
          "siguiente": "Sube de peldaño cuando: hagas 3×10 con poca asistencia."
        },
        {
          "num": "5",
          "ejercicio": "fondos-completos",
          "objetivo": "3 × 8 a peso corporal",
          "siguiente": "Sube de peldaño cuando: hagas 3×8 limpios sin ayuda."
        }
      ],
      "meta": {
        "ejercicio": "fondos-paralelas-lastre",
        "nombre": "Fondos lastrados — ejercicio del día PUSH",
        "objetivo": "3 × 8-12 · RPE 9",
        "cue": "Añade lastre con cinturón cuando superes 10-12 reps a peso corporal. Ya estás en la rutina."
      }
    }
  },
  "onda": {
    "titulo": "Onda de fuerza · 5 semanas",
    "intro": "Los ★ no trabajan en rango de repeticiones: siguen una onda. Cada semana bajan las repeticiones y sube la carga; la 5.ª es descarga. Las cargas salen de tus sesiones de Garmin de octubre a diciembre: la semana 1 queda en torno al 78 % del RM estimado, justo por debajo de lo que ya mueves, para que la semana 4 lo supere. El bloque siguiente arranca con +2,5 kg en tren superior y +5 kg en tren inferior.",
    "semanas": [
      {
        "id": "S1",
        "esquema": "4 × 5",
        "rpe": "7"
      },
      {
        "id": "S2",
        "esquema": "4 × 4",
        "rpe": "7,5"
      },
      {
        "id": "S3",
        "esquema": "5 × 3",
        "rpe": "8"
      },
      {
        "id": "S4",
        "esquema": "1 × 2 top + 3 × 3",
        "rpe": "8"
      },
      {
        "id": "S5",
        "esquema": "3 × 3 descarga",
        "rpe": "6"
      }
    ],
    "regla": "Si una serie sale más de un punto por encima del RPE objetivo, la carga se repite la semana siguiente. Anota el RIR de la serie top: es el único dato que el reloj no trae."
  },
  "cinta": {
    "titulo": "Cinta · ritmos",
    "intro": "Z2 de trabajo: 128–138 ppm. En tus últimas cintas (14 oct, 24 nov, 11 dic) ibas a 8,9–9,1 km/h con el pulso en esa franja, pero en las tres el pulso derivó por encima de 136 a ritmo constante. Arranca a 8,6–9,0 km/h y manda el pulso: si tocas 138, baja la cinta 0,2 km/h.",
    "zona": {
      "min": 128,
      "max": 138
    },
    "sesiones": [
      {
        "dia": "Miércoles · 6:30",
        "nombre": "Z2 + rectas",
        "duracion": "~50 min",
        "pasos": [
          [
            "8 min",
            "Calentamiento: andando a 6 km/h → trote a 7,5 km/h"
          ],
          [
            "30 min",
            "Z2 128–138 ppm · arranca a 8,6–9,0 km/h (≈ 7:00–6:40 /km)"
          ],
          [
            "5 × 20 s",
            "Rectas a 11–12 km/h, cadencia 165+ · 1 min 40 s andando entre cada una"
          ],
          [
            "2 min",
            "Vuelta a la calma andando"
          ]
        ]
      },
      {
        "dia": "Domingo · 8:30",
        "nombre": "Z2 larga",
        "duracion": "70 min",
        "pasos": [
          [
            "10 min",
            "Calentamiento progresivo hasta 8 km/h"
          ],
          [
            "55 min",
            "Z2 128–138 ppm · 8,6–8,8 km/h"
          ],
          [
            "5 min",
            "Andando"
          ]
        ]
      }
    ],
    "reglas": [
      "Inclinación 1 %, ventilador y agua: la mitad de la deriva de pulso de septiembre fue calor.",
      "Cadencia objetivo 160–165 spm (estás en 150-158): pasos más cortos, menos impacto por zancada a 106 kg.",
      "Desacople por debajo del 5 % dos domingos seguidos → +0,2 km/h la semana siguiente.",
      "Las rectas no son HIIT: 20 s no dan tiempo a que suba el pulso. Son técnica y economía de carrera."
    ],
    "zonas": [
      {
        "zona": "Z1 · Recuperación",
        "ppm": "114–129",
        "fcr": "50 %",
        "fcmax": "60 %",
        "uso": "Calentamiento, vuelta a la calma, paseo"
      },
      {
        "zona": "Z2 · Base aeróbica",
        "ppm": "129–144",
        "fcr": "60 %",
        "fcmax": "68 %",
        "uso": "Las dos carreras, en la franja de trabajo 128–138",
        "destacada": true
      },
      {
        "zona": "Z3 · Tempo",
        "ppm": "144–159",
        "fcr": "70 %",
        "fcmax": "76 %",
        "uso": "Resta recuperación al hierro: fuera del plan"
      },
      {
        "zona": "Z4 · Umbral",
        "ppm": "159–174",
        "fcr": "80 %",
        "fcmax": "84 %",
        "uso": "Fuera del plan"
      },
      {
        "zona": "Z5 · VO₂máx",
        "ppm": "174–189",
        "fcr": "90 %",
        "fcmax": "92 %",
        "uso": "Fuera del plan"
      }
    ],
    "garmin": [
      [
        "Frecuencia cardiaca máxima",
        "189"
      ],
      [
        "Frecuencia cardiaca en reposo",
        "39 (media de 7 días, la actualiza Garmin)"
      ],
      [
        "Basado en",
        "% FC reserva"
      ],
      [
        "Zonas 1 a 5 (límite inferior)",
        "50 · 60 · 70 · 80 · 90"
      ],
      [
        "Objetivo en los entrenos de cinta",
        "Rango personalizado 128–138 (avisa en 138, no en 144)"
      ]
    ]
  }
};
