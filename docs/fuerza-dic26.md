# Bloque de fuerza · diciembre 2026

**Desde:** lunes 21 dic 2026 · **Sustituye a:** PPL de hipertrofia de la fase 1 y al Upper/Lower propuesto el 17 dic.
**Pedido:** volver a Push-Pull-Legs con foco en fuerza (no hipertrofia), sesiones de 60 min como máximo contando descansos, mantener las dos carreras ajustando los ritmos.

## Punto de partida

- 106 kg (102,3 en sep), duerme 6,5 h+, lesión lumbar reciente con RDL de barra, ahora sin dolor.
- Últimas cargas reales: septiembre (Garmin no tiene actividades de fuerza desde entonces).
- Cargas de partida = septiembre −10/15 %. La semana 1 calibra.

## Semana

| Día | Sesión | Hora | Duración |
|---|---|---|---|
| Lun | PUSH | 6:30 | ~48 min |
| Mar | PULL | 6:30 | ~50 min |
| Mié | Cinta Z2 + rectas | 6:30 | ~50 min |
| Jue | LEGS | 6:30 | ~50 min |
| Vie | Movilidad | 6:30 | 30 min |
| Sáb | FUERZA B | 8:30 | ~50 min (primera en caer) |
| Dom | Cinta Z2 larga | 8:30 | 70 min |

## Onda de los básicos (5 semanas)

S1 4×5 RPE 7 · S2 4×4 RPE 7,5 · S3 5×3 RPE 8 · S4 top 1×2 RPE 8 + 3×3 con la carga de S3 · S5 descarga 3×3 con la carga de S1.
Bloque siguiente: +2,5 kg (tren superior) / +5 kg (tren inferior). Serie a más de RPE objetivo +1 → repetir carga.

| Básico | S1 | S2 | S3 | S4 | S5 |
|---|---|---|---|---|---|
| Press banca (Lun) | 70 | 75 | 77,5 | 82,5×2 + 3×3 @77,5 | 70 |
| Sentadilla (Jue) | 90 | 97,5 | 102,5 | 110×2 + 3×3 @102,5 | 90 |
| Trap bar asas altas (Mar) | 3×5 @90 | 3×5 @100 | 3×3 @110 | 3×3 @115 solo sin dolor | 3×3 @90 |
| Press militar de pie (Sáb) | 35 | 37,5 | 40 | 42,5×2 + 3×3 @40 | 35 |
| Sentadilla con pausa (Sáb) | 3×3 @75 | @80 | @85 | @85 | 2×3 @75 |

## Sesiones

Descansos: básicos 3 min · secundarios 2-2,5 min · superseries 60-90 s por ronda. Accesorios a RIR 1-2. McGill big 3 en cada calentamiento.

- **PUSH:** banca (onda) · militar 3×5 @32,5 · SS fondos 3×6-8 + laterales 3×12-15 @5 · extensión tríceps sobre la cabeza 2×8-10 @20
- **PULL:** trap bar asas altas (onda) · dominadas 4×4-6 · SS remo polea 4×6 @70 + face pull 3×15 · SS curl EZ 3×6-8 @20 + paseo del granjero 3×30 m 2×32 kg
- **LEGS:** sentadilla (onda) · hack squat 3×6-8 @200 · búlgara 3×6/pierna 2×16 kg · SS curl femoral 3×8 @60 + gemelo 3×8-10
- **FUERZA B:** militar de pie (onda) · sentadilla con pausa 3×3 · banca cerrado 3×5 @60 · SS dominada supina 3 × RIR 2 + Pallof 3×10/lado

Lumbar: fuera peso muerto convencional, RDL con barra y Pendlay hasta 4 semanas seguidas sin dolor. Vuelta con RDL mancuernas 3×10 RPE 6. Dolor irradiado, hormigueo o dolor nocturno → fisio o médico.

## Cinta (inclinación 1 %)

Z2 de trabajo **128–138 ppm** (FCmáx 189, FCR 39; Karvonen daría 129–144, pero en sep el pulso derivó desde 136). Velocidad de partida 8,3–8,8 km/h; manda el pulso.

- **Mié:** 8 min calentamiento (6 → 7,5 km/h) · 30 min Z2 · 5 × 20 s a 11–12 km/h con 1 min 40 s andando · 2 min vuelta a la calma.
- **Dom:** 10 min calentamiento · 55 min Z2 · 5 min andando.
- Cadencia 160–165 spm. Desacople <5 % dos domingos → +0,2 km/h.

## Garmin Connect

Workouts con prefijo **«R90 Fuerza ·»** (no sustituyen a los antiguos «R90 ·»), uno por sesión y semana de la onda, programados en el calendario desde el lunes 21 dic. Las carreras llevan objetivo de FC personalizado 128–138.

Ficheros: `garmin/gen_garmin.py` genera `garmin/workouts/*.json` y `garmin/calendario.json`; `garmin/subir_garmin.py` los sube y programa (simulación por defecto, `--subir` para hacerlo). Ejecutarlo dos veces con `--subir` duplica las entradas del calendario.
