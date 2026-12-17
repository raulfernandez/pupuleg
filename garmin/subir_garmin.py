#!/usr/bin/env python3
"""Sube los workouts «R90 Fuerza ·» a Garmin Connect y los programa en el calendario.

Uso:
    pip install garminconnect
    python3 garmin/subir_garmin.py            # simulación: solo enseña lo que haría
    python3 garmin/subir_garmin.py --subir    # sube y programa

Usa los tokens guardados en ~/.garminconnect (los de tu script anterior). Si no existen,
pide email y contraseña en la terminal, una vez, y los guarda ahí.
No borra nada: los workouts antiguos «R90 ·» se quedan como están.
"""
import json, os, sys, getpass, pathlib

AQUI = pathlib.Path(__file__).resolve().parent
TOKENS = os.path.expanduser(os.environ.get("GARMINTOKENS", "~/.garminconnect"))
SUBIR = "--subir" in sys.argv


def login():
    from garminconnect import Garmin
    try:
        g = Garmin()
        g.login(TOKENS)
        return g
    except Exception:
        email = input("Email de Garmin: ")
        pwd = getpass.getpass("Contraseña de Garmin: ")
        g = Garmin(email=email, password=pwd)
        g.login()
        g.garth.dump(TOKENS)
        return g


def main():
    plan = json.loads((AQUI / "calendario.json").read_text())
    ficheros = sorted({p["file"] for p in plan if "file" in p})
    print(f"{len(ficheros)} workouts · {len(plan)} entradas de calendario · modo {'SUBIR' if SUBIR else 'SIMULACIÓN'}")
    if not SUBIR:
        for p in plan:
            print(p["date"], p.get("file") or p.get("existing"))
        print("\nNada subido. Ejecuta con --subir para hacerlo.")
        return

    g = login()
    # Llamada directa a la API: las versiones antiguas de garminconnect no tienen get_workouts()
    lista = g.garth.connectapi("/workout-service/workouts", params={"start": 0, "limit": 500}) or []
    existentes = {w["workoutName"]: w["workoutId"] for w in lista}
    ids = {}
    for f in ficheros:
        w = json.loads((AQUI / "workouts" / f).read_text())
        nombre = w["workoutName"]
        if nombre in existentes:
            ids[f] = existentes[nombre]
            print("ya existe  ", nombre, ids[f])
            continue
        r = g.garth.connectapi("/workout-service/workout", method="POST", json=w)
        ids[f] = r["workoutId"]
        print("subido     ", nombre, ids[f])

    for p in plan:
        wid = ids.get(p.get("file")) or existentes.get(p.get("existing"))
        if not wid:
            print("sin workout", p)
            continue
        g.garth.connectapi(f"/workout-service/schedule/{wid}", method="POST", json={"date": p["date"]})
        print("programado ", p["date"], p.get("file") or p.get("existing"))


if __name__ == "__main__":
    main()
