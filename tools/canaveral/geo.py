"""Metric frame shared by the inspection tool and the Volta generators."""
from pyproj import Transformer

E, N = 452410, 4472960
HALF = 256
UTM = Transformer.from_crs(4326, 25830, always_xy=True)
GPS = Transformer.from_crs(25830, 4326, always_xy=True)
WEST, SOUTH, EAST, NORTH = GPS.transform_bounds(E-HALF, N-HALF, E+HALF, N+HALF)


def project(lat, lon):
    east, north = UTM.transform(lon, lat)
    return east-E, N-north
