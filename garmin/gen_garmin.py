"""Genera los workouts de Garmin Connect del bloque de fuerza (dic 2026) y el plan de calendario."""
import json, os, datetime as dt, math

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "garmin", "workouts")
OUT = os.path.abspath(OUT)
os.makedirs(OUT, exist_ok=True)
PREFIX = "R90 Fuerza · "

ST = {"warmup": 1, "cooldown": 2, "interval": 3, "recovery": 4, "rest": 5, "repeat": 6}
EC = {"lap.button": 1, "time": 2, "reps": 10}
KG = {"unitId": 8, "unitKey": "kilogram", "factor": 1000.0}

class B:
    def __init__(self): self.order = 0
    def nxt(self):
        self.order += 1; return self.order

def step(b, kind, end, value=None, desc=None, cat=None, ex=None, kg=None, hr=None):
    s = {"type": "ExecutableStepDTO", "stepOrder": b.nxt(),
         "stepType": {"stepTypeId": ST[kind], "stepTypeKey": kind},
         "endCondition": {"conditionTypeId": EC[end], "conditionTypeKey": end},
         "endConditionValue": value,
         "targetType": {"workoutTargetTypeId": 1, "workoutTargetTypeKey": "no.target"},
         "description": desc, "category": cat, "exerciseName": ex}
    if kg is not None:
        s["weightValue"] = float(kg); s["weightUnit"] = KG
    if hr:
        s["targetType"] = {"workoutTargetTypeId": 4, "workoutTargetTypeKey": "heart.rate.zone"}
        s["targetValueOne"], s["targetValueTwo"] = float(hr[0]), float(hr[1])
    return s

def repeat(b, n, builder):
    g = {"type": "RepeatGroupDTO", "stepOrder": b.nxt(),
         "stepType": {"stepTypeId": 6, "stepTypeKey": "repeat"},
         "numberOfIterations": n, "smartRepeat": False, "childStepId": 1}
    g["workoutSteps"] = builder()
    return g

def rest(b, secs, desc="Descanso (LAP para saltar)"):
    return step(b, "rest", "time", float(secs), desc)

def r25(x): return round(x / 2.5) * 2.5
def fmt(x): return ("%g" % x).replace(".", ",")

def approach(top, bar=20, trap=False):
    if trap:
        seq = [(60, 5), (r25(top * .75), 3)]
    else:
        seq = [(bar, 10), (r25(top * .5), 5), (r25(top * .7), 3), (r25(top * .85), 1)]
    return " · ".join(("barra" if w == bar and not trap else fmt(w)) + f"×{r}" for w, r in seq)

CAL = "6-8 min: 3-4 min bici o remo suave + McGill big 3 (curl-up, plancha lateral, bird-dog: 10 s por posición). LAP para seguir."

# Onda: semana -> (series, reps, rpe, top single?)
ONDA = {1: (4, 5, "7", None), 2: (4, 4, "7,5", None), 3: (5, 3, "8", None), 4: (3, 3, "8", 2), 5: (3, 3, "6", None)}
MAIN = {  # S1..S5 cargas de trabajo; S4: (top, backoff)
    "banca": [75, 77.5, 82.5, (85, 82.5), 75],
    "sentadilla": [105, 110, 115, (120, 115), 105],
    "militar": [42.5, 45, 47.5, (50, 47.5), 42.5],
}
TRAP = {1: (3, 5, 110, "6-7"), 2: (3, 5, 115, "7"), 3: (3, 3, 122.5, "7"), 4: (3, 3, 127.5, "7"), 5: (3, 3, 110, "6")}
PAUSA = {1: (3, 85), 2: (3, 90), 3: (3, 95), 4: (3, 95), 5: (2, 85)}

def main_lift(b, wk, key, nombre, cat, ex):
    series, reps, rpe, top = ONDA[wk]
    carga = MAIN[key][wk - 1]
    steps = []
    ref = carga[0] if isinstance(carga, tuple) else carga
    steps.append(step(b, "warmup", "lap.button", None, f"{nombre} ★ — Aproximación: {approach(ref)}", cat, ex))
    if top:
        tw, bo = carga
        steps.append(step(b, "interval", "reps", float(top), f"{nombre} ★ · SERIE TOP {fmt(tw)} kg × {top} · RPE 8. Anota RIR.", cat, ex, tw))
        steps.append(rest(b, 180))
        steps.append(repeat(b, series, lambda: [
            step(b, "interval", "reps", float(reps), f"{nombre} · back-off {fmt(bo)} kg × {reps} · RPE 7-8", cat, ex, bo),
            rest(b, 180)]))
    else:
        tag = "DESCARGA · " if wk == 5 else ""
        steps.append(repeat(b, series, lambda: [
            step(b, "interval", "reps", float(reps), f"{tag}{nombre} ★ · {fmt(carga)} kg — {series}×{reps} · RPE {rpe}. Anota RIR de la última.", cat, ex, carga),
            rest(b, 180)]))
    return steps

def push(wk):
    b = B(); s = [step(b, "warmup", "lap.button", None, CAL)]
    s += main_lift(b, wk, "banca", "Press banca", "BENCH_PRESS", "BARBELL_BENCH_PRESS")
    n = 2 if wk == 5 else 3
    s.append(step(b, "warmup", "lap.button", None, "Press militar de pie — Aproximación: barra×8 · 25×3", "SHOULDER_PRESS", "OVERHEAD_BARBELL_PRESS"))
    s.append(repeat(b, n, lambda: [step(b, "interval", "reps", 5.0, "Press militar de pie · 40 kg — 3×5 · RPE 7 (secundario)", "SHOULDER_PRESS", "OVERHEAD_BARBELL_PRESS", 40), rest(b, 150)]))
    s.append(repeat(b, n, lambda: [
        step(b, "interval", "reps", 8.0, "SS A1 · Fondos con goma negra (la más fina) — 6-10 · RIR 1-2. 3×10 limpias → sin goma.", "TRICEPS_EXTENSION", "BODY_WEIGHT_DIP"),
        step(b, "interval", "reps", 13.0, "SS A2 · Elevaciones laterales · 5 kg — 12-15 · RIR 1. 15 limpias → 6 kg.", "LATERAL_RAISE", "DUMBBELL_LATERAL_RAISE", 5),
        rest(b, 90, "Descanso de la ronda (LAP para saltar)")]))
    s.append(repeat(b, 1 if wk == 5 else 2, lambda: [step(b, "interval", "reps", 9.0, "Extensión tríceps sobre la cabeza · 27,5 kg — 8-10 · RIR 1", "TRICEPS_EXTENSION", "OVERHEAD_DUMBBELL_TRICEPS_EXTENSION", 27.5), rest(b, 75)]))
    return s

def pull(wk):
    b = B(); s = [step(b, "warmup", "lap.button", None, CAL)]
    series, reps, kg, rpe = TRAP[wk]
    s.append(step(b, "warmup", "lap.button", None, f"Peso muerto con barra ★ — Aproximación: {approach(kg, trap=True)}", "DEADLIFT", "BARBELL_DEADLIFT"))
    extra = " SOLO si no hay ningún dolor lumbar; si no, repite 122,5." if wk == 4 else ""
    tag = "DESCARGA · " if wk == 5 else ""
    s.append(repeat(b, series, lambda: [step(b, "interval", "reps", float(reps), f"{tag}Peso muerto con barra ★ · {fmt(kg)} kg — {series}×{reps} · RPE {rpe}. Espalda neutra; si se redondea, fin de serie.{extra}", "DEADLIFT", "BARBELL_DEADLIFT", kg), rest(b, 180)]))
    n = 2 if wk == 5 else 4
    s.append(repeat(b, n, lambda: [step(b, "interval", "reps", 5.0, "Dominadas con goma negra (la más fina) — 5-8 · RPE 8. 3×8 limpias → sin goma.", "PULL_UP", "BANDED_PULL_UPS"), rest(b, 120)]))
    s.append(repeat(b, n, lambda: [
        step(b, "interval", "reps", 6.0, "SS A1 · Remo en polea sentado · 85 kg — 6 · RIR 1-2", "ROW", "SEATED_CABLE_ROW", 85),
        step(b, "interval", "reps", 15.0, "SS A2 · Face pull · 25 kg — 15 · codos altos (4.ª ronda: solo remo)", "ROW", "FACE_PULL", 25),
        rest(b, 75, "Descanso de la ronda (LAP para saltar)")]))
    n3 = 2 if wk == 5 else 3
    s.append(repeat(b, n3, lambda: [
        step(b, "interval", "reps", 7.0, "SS B1 · Curl barra EZ · 30 kg — 6-8 · RIR 1", "CURL", "BARBELL_BICEPS_CURL", 30),
        step(b, "interval", "lap.button", None, "SS B2 · Paseo del granjero 30 m · 2×32 kg. LAP al terminar.", "CARRY", "FARMERS_WALK", 64),
        rest(b, 60, "Descanso de la ronda (LAP para saltar)")]))
    return s

def legs(wk):
    b = B(); s = [step(b, "warmup", "lap.button", None, CAL)]
    s += main_lift(b, wk, "sentadilla", "Sentadilla", "SQUAT", "BARBELL_BACK_SQUAT")
    n = 2 if wk == 5 else 3
    s.append(repeat(b, n, lambda: [step(b, "interval", "reps", 7.0, "Hack squat · 210 kg — 6-8 · RPE 8", "SQUAT", "BARBELL_HACK_SQUAT", 210), rest(b, 120)]))
    s.append(repeat(b, n, lambda: [step(b, "interval", "reps", 12.0, "Sentadilla búlgara · 2×16 kg — 6 por pierna (12 en total) · RIR 2", "LUNGE", "DUMBBELL_BULGARIAN_SPLIT_SQUAT", 16), rest(b, 90)]))
    s.append(repeat(b, n, lambda: [
        step(b, "interval", "reps", 8.0, "SS A1 · Curl femoral sentado · 60 kg — 8 · RIR 1", "LEG_CURL", "LEG_CURL", 60),
        step(b, "interval", "reps", 9.0, "SS A2 · Gemelo de pie — 8-10 · pausa 1 s abajo", "CALF_RAISE", "STANDING_CALF_RAISE"),
        rest(b, 60, "Descanso de la ronda (LAP para saltar)")]))
    return s

def fuerzab(wk):
    b = B(); s = [step(b, "warmup", "lap.button", None, CAL)]
    s += main_lift(b, wk, "militar", "Press militar de pie", "SHOULDER_PRESS", "OVERHEAD_BARBELL_PRESS")
    ns, kg = PAUSA[wk]
    s.append(step(b, "warmup", "lap.button", None, f"Sentadilla con pausa — Aproximación: barra×8 · {fmt(r25(kg*.6))}×3", "SQUAT", "BARBELL_BACK_SQUAT"))
    s.append(repeat(b, ns, lambda: [step(b, "interval", "reps", 3.0, f"Sentadilla con PAUSA 2 s abajo · {fmt(kg)} kg — 3 · RPE 7. Sin rebote.", "SQUAT", "BARBELL_BACK_SQUAT", kg), rest(b, 120)]))
    n = 2 if wk == 5 else 3
    s.append(repeat(b, n, lambda: [step(b, "interval", "reps", 5.0, "Press banca agarre cerrado · 65 kg — 5 · RPE 7", "BENCH_PRESS", "CLOSE_GRIP_BARBELL_BENCH_PRESS", 65), rest(b, 120)]))
    s.append(repeat(b, n, lambda: [
        step(b, "interval", "lap.button", None, "SS A1 · Dominada supina (goma negra si hace falta) — reps a RIR 2. Anota cuántas. LAP al terminar.", "PULL_UP", "CHIN_UP"),
        step(b, "interval", "reps", 20.0, "SS A2 · Press Pallof — 10 por lado, pausa 2 s al frente", "CORE", None),
        rest(b, 75, "Descanso de la ronda (LAP para saltar)")]))
    return s

def cinta_mie():
    b = B(); s = []
    s.append(step(b, "warmup", "time", 480.0, "Andando a 6 km/h → trote a 7,5 km/h. Inclinación 1 %, ventilador."))
    s.append(step(b, "interval", "time", 1800.0, "Z2 128–138 ppm. Arranca a 8,6–9,0 km/h. Si tocas 138: −0,2 km/h. Cadencia 160-165.", hr=(128, 138)))
    s.append(repeat(b, 5, lambda: [
        step(b, "interval", "time", 20.0, "Recta a 11–12 km/h · cadencia 165+. Suelto, no sprint."),
        step(b, "recovery", "time", 100.0, "Andando")]))
    s.append(step(b, "cooldown", "time", 120.0, "Vuelta a la calma andando."))
    return s

def cinta_dom():
    b = B(); s = []
    s.append(step(b, "warmup", "time", 600.0, "Calentamiento progresivo hasta 8 km/h. Inclinación 1 %."))
    s.append(step(b, "interval", "time", 3300.0, "Z2 128–138 ppm a 8,6–8,8 km/h. Manda el pulso: si tocas 138, −0,2 km/h.", hr=(128, 138)))
    s.append(step(b, "cooldown", "time", 300.0, "Andando."))
    return s

STRENGTH = {"type": {"sportTypeId": 5, "sportTypeKey": "strength_training"}}
RUN = {"type": {"sportTypeId": 1, "sportTypeKey": "running"}}

def workout(name, desc, sport, steps, est=None):
    w = {"workoutName": PREFIX + name, "description": desc,
         "sportType": sport["type"],
         "workoutSegments": [{"segmentOrder": 1, "sportType": sport["type"], "workoutSteps": steps}]}
    if est: w["estimatedDurationInSecs"] = est
    return w

files = []
DESC = {
    "Push": "Lunes 6:30 · ~48 min. Banca en onda + militar + SS fondos/laterales + tríceps.",
    "Pull": "Martes 6:30 · ~50 min. Peso muerto + dominadas + SS remo/face pull + SS curl/granjero.",
    "Legs": "Jueves 6:30 · ~50 min. Sentadilla en onda + hack + búlgara + SS femoral/gemelo.",
    "Fuerza B": "Sábado 8:30 · ~50 min. Militar en onda + sentadilla con pausa + banca cerrado + SS dominada supina/Pallof.",
}
GEN = {"Push": push, "Pull": pull, "Legs": legs, "Fuerza B": fuerzab}
for wk in range(1, 6):
    for name, fn in GEN.items():
        w = workout(f"{name} S{wk}", f"S{wk}{' (descarga)' if wk == 5 else ''} · " + DESC[name], STRENGTH, fn(wk))
        fn_ = f"{name.lower().replace(' ', '')}_s{wk}.json"
        json.dump(w, open(os.path.join(OUT, fn_), "w"), ensure_ascii=False, indent=1); files.append(fn_)
json.dump(workout("Cinta Z2 + rectas", "Miércoles 6:30 · ~50 min. Z2 128–138 ppm + 5 rectas de 20 s.", RUN, cinta_mie(), 3020), open(os.path.join(OUT, "cinta_mie.json"), "w"), ensure_ascii=False, indent=1)
json.dump(workout("Cinta Z2 70'", "Domingo 8:30 · 70 min. 55 min en Z2 128–138 ppm.", RUN, cinta_dom(), 4200), open(os.path.join(OUT, "cinta_dom.json"), "w"), ensure_ascii=False, indent=1)

# calendario: lunes 21 dic 2026, 5 semanas
start = dt.date(2026, 12, 21)
plan = []
for wk in range(1, 6):
    mon = start + dt.timedelta(weeks=wk - 1)
    plan += [
        {"date": str(mon), "file": f"push_s{wk}.json"},
        {"date": str(mon + dt.timedelta(1)), "file": f"pull_s{wk}.json"},
        {"date": str(mon + dt.timedelta(2)), "file": "cinta_mie.json"},
        {"date": str(mon + dt.timedelta(3)), "file": f"legs_s{wk}.json"},
        {"date": str(mon + dt.timedelta(4)), "existing": "R90 · Movilidad 30'"},
        {"date": str(mon + dt.timedelta(5)), "file": f"fuerzab_s{wk}.json"},
        {"date": str(mon + dt.timedelta(6)), "file": "cinta_dom.json"},
    ]
json.dump(plan, open(os.path.join(OUT, "..", "calendario.json"), "w"), ensure_ascii=False, indent=1)
print(len(files) + 2, "workouts ·", len(plan), "entradas de calendario ·", OUT)
