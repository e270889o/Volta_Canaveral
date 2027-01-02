"""Auditoría local de aforos de Madrid. No hace peticiones ni modifica el visor."""
import csv
import json
from collections import defaultdict
from datetime import datetime
from math import hypot
from pathlib import Path
from statistics import median
from sys import argv
from xml.etree import ElementTree
from zipfile import ZipFile


def audit(xml, locations, archive, output=None):
    # Centro comercial de referencia del piloto en EPSG:25830.
    x, y = 452317.21, 4473013.375
    with locations.open(encoding="utf-8-sig", errors="replace", newline="") as stream:
        points = {row["id"]: row for row in csv.DictReader(stream, delimiter=";")}
    root = ElementTree.parse(xml)
    print("Fecha de la muestra", root.findtext("fecha_hora"))
    nearby = {}
    for point in root.findall("pm"):
        key = point.findtext("idelem")
        east, north = (point.findtext(tag) for tag in ("st_x", "st_y"))
        if not east or not north:
            continue
        distance = hypot(float(east.replace(",", ".")) - x, float(north.replace(",", ".")) - y)
        if distance <= 500:
            nearby[key] = (distance, point)

    bins = defaultdict(list)
    accepted = defaultdict(int)
    with ZipFile(archive) as data:
        files = [p for p in data.namelist() if p.lower().endswith(".csv")]
        if not files:
            raise ValueError("El ZIP no contiene series CSV")
        for path in files:
            with data.open(path) as stream:
                header = next(csv.reader([next(stream).decode("utf-8-sig")], delimiter=";"))
                if header[0] != "id":
                    raise ValueError("Revisar el formato de identificadores del histórico")
                wanted = {k.encode() for k in nearby if k in points}
                for line in stream:
                    if line.partition(b";")[0].strip(b'"') not in wanted:
                        continue
                    row = dict(zip(header, next(csv.reader([line.decode()], delimiter=";"))))
                    if row["error"] != "N" or row["periodo_integracion"] != "15":
                        continue
                    if not row["intensidad"] or int(row["intensidad"]) < 0:
                        continue
                    key = row["id"]
                    accepted[key] += 1
                    time = datetime.fromisoformat(row["fecha"])
                    bins[key, time.weekday() < 5, time.hour].append(int(row["intensidad"]))
    if output:
        # Un perfil agregado, no un registro de vehículos individuales.
        hours = []
        for weekday in (True, False):
            series = [bins["11391", weekday, hour] for hour in range(24)]
            if sum(len(values) >= 12 for values in series) < 22:
                raise ValueError("Muestras insuficientes para el perfil de Miguel Delibes")
            hours.append([median(values) if len(values) >= 12 else None for values in series])
        profile = {"id": 11391, "month": archive.stem, "hours": hours}
        output.write_text(json.dumps(profile, indent=2) + "\n", encoding="utf-8")
    for key, (distance, point) in sorted(nearby.items(), key=lambda item: item[1][0]):
        print(key, round(distance), "m", point.findtext("descripcion"),
              "marca XML", point.findtext("error"), "muestras completas", accepted[key])
        if key not in points:
            print("Falta en el inventario del mes")
            continue
        for weekday, label in [(True, "L-V"), (False, "S-D")]:
            for hour in (3, 8, 14, 18, 21):
                values = bins[key, weekday, hour]
                if values:
                    print(label, hour, "h", median(values), "veh/h", "n =", len(values))


if __name__ == "__main__":
    if len(argv) not in (4, 5):
        raise SystemExit("Uso: python mobility-audit.py muestra.xml ubicaciones.csv mes.zip [perfil.json]")
    audit(*map(Path, argv[1:]))
