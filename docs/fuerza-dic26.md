# Bloque de fuerza · diciembre 2026

**Desde:** lunes 21 dic 2026 · **Sustituye a:** PPL de hipertrofia de la fase 1 y al Upper/Lower propuesto el 17 dic.
**Pedido:** volver a Push-Pull-Legs con foco en fuerza (no hipertrofia), sesiones de 60 min como máximo contando descansos, mantener las dos carreras ajustando los ritmos.

## Punto de partida (actividades de Garmin, 23 sep – 15 dic)

| Básico | Última referencia | RM estimado |
|---|---|---|
| Press banca | 80 × 5 × 4 (10 y 14 dic) · 85 × 5 (30 nov) | ~95 kg |
| Sentadilla | 140 × 1 (1 nov) · 110 × 5 × 4 (27 nov) | ~135-140 kg |
| Press militar | 50 × 6 × 4 (21 y 30 nov) · 40-45 × 6 (dic) | ~55-58 kg |
| Peso muerto (barra olímpica) | 120 × 5 × 4 (15 dic) | ~135-140 kg |

- ~2,5 sesiones de fuerza por semana desde octubre; pierna solo 4 veces en dos meses.
- 27 nov: la sesión de pierna se corta tras el RDL (lesión lumbar). Desde entonces peso muerto con barra 110-120 × 5 sin dolor.
- Cinta (14 oct, 24 nov, 11 dic): 8,9–9,1 km/h con 128–138 ppm, con deriva por encima de 136 en las tres.
- La semana 1 de la onda queda en torno al 78 % del RM estimado.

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
| Press banca (Lun) | 75 | 77,5 | 82,5 | 85×2 + 3×3 @82,5 | 75 |
| Sentadilla (Jue) | 105 | 110 | 115 | 120×2 + 3×3 @115 | 105 |
| Peso muerto con barra (Mar) | 3×5 @110 | 3×5 @115 | 3×3 @122,5 | 3×3 @127,5 solo sin dolor | 3×3 @110 |
| Press militar de pie (Sáb) | 42,5 | 45 | 47,5 | 50×2 + 3×3 @47,5 | 42,5 |
| Sentadilla con pausa (Sáb) | 3×3 @85 | @90 | @95 | @95 | 2×3 @85 |

## Sesiones

Descansos: básicos 3 min · secundarios 2-2,5 min · superseries 60-90 s por ronda. Accesorios a RIR 1-2. McGill big 3 en cada calentamiento.

- **PUSH:** banca (onda) · militar 3×5 @40 · SS fondos 3×6-10 con goma negra (3×10 → sin goma) + laterales 3×12-15 @5 · extensión tríceps sobre la cabeza 2×8-10 @27,5
- **PULL:** peso muerto con barra (onda) · dominadas 4×5-8 con goma negra (3×8 → sin goma) · SS remo polea 4×6 @85 + face pull 3×15 @25 · SS curl EZ 3×6-8 @30 + paseo del granjero 3×30 m 2×32 kg
- **LEGS:** sentadilla (onda) · hack squat 3×6-8 @210 · búlgara 3×6/pierna 2×16 kg · SS curl femoral 3×8 @60 + gemelo 3×8-10
- **FUERZA B:** militar de pie (onda) · sentadilla con pausa 3×3 · banca cerrado 3×5 @65 · SS dominada supina 3 × RIR 2 + Pallof 3×10/lado

Lumbar: fuera RDL con barra y Pendlay hasta 4 semanas seguidas sin dolor. Vuelta con RDL mancuernas 3×10 RPE 6. Dolor irradiado, hormigueo o dolor nocturno → fisio o médico.

## Cinta (inclinación 1 %)

Z2 de trabajo **128–138 ppm** (FCmáx 189, FCR 39; Karvonen daría 129–144, pero en sep el pulso derivó desde 136). Velocidad de partida 8,6–9,0 km/h; manda el pulso.

- **Mié:** 8 min calentamiento (6 → 7,5 km/h) · 30 min Z2 · 5 × 20 s a 11–12 km/h con 1 min 40 s andando · 2 min vuelta a la calma.
- **Dom:** 10 min calentamiento · 55 min Z2 · 5 min andando.
- Cadencia 160–165 spm. Desacople <5 % dos domingos → +0,2 km/h.

## Garmin Connect

Workouts con prefijo **«R90 Fuerza ·»** (no sustituyen a los antiguos «R90 ·»), uno por sesión y semana de la onda, programados en el calendario desde el lunes 21 dic. Las carreras llevan objetivo de FC personalizado 128–138.

Ficheros: `garmin/gen_garmin.py` genera `garmin/workouts/*.json` y `garmin/calendario.json`; `garmin/subir_garmin.py` los sube y programa (simulación por defecto, `--subir` para hacerlo). Ejecutarlo dos veces con `--subir` duplica las entradas del calendario.
