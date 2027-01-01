"""The numbers of src/city.js for the Python tools: LAT0, LON0, KX, KZ, SOUTH, WEST, NORTH, EAST, SIDE."""
import os, re
from pathlib import Path

globals().update({k: float(v) for k, v in re.findall(r'export const ([A-Z0-9]+) = (-?[\d.]+);', (Path(__file__).resolve().parents[1] / 'src/city.js').read_text())})


def project(lat, lon):
    """World metres (x east, z south) of a place on the map."""
    return (lon - LON0) * KX, -(lat - LAT0) * KZ


CANAVERAL = os.environ.get('VOLTA_CITY') == 'canaveral'
DISTRICT = CANAVERAL and os.environ.get('VOLTA_CANAVERAL_DISTRICT') == '1'
if CANAVERAL:
    from canaveral.geo import WEST, SOUTH, EAST, NORTH, HALF, E, N, GPS, UTM, project
    LON0, LAT0 = GPS.transform(E, N)
    if DISTRICT:
        import shapely
        from shapely.affinity import affine_transform
        municipal = shapely.from_geojson((Path(__file__).resolve().parents[1]/'work/atlas/boundary.json').read_text())
        WEST, SOUTH, EAST, NORTH = GPS.transform_bounds(*municipal.bounds)
        area = affine_transform(municipal, [1, 0, 0, -1, -E, N])
