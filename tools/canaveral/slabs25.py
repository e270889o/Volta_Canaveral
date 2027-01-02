"""Frecuencias espaciales del pavimento del 25 sin guardar fotos o recortes."""
import argparse
from math import cos, sin, radians
from pathlib import Path

import numpy as np
from PIL import Image

# Posición, rumbo, altura de cámara sobre acera y ventana de suelo en u/v.
AREAS = [
    (4,270,1.84,36.39,-6,27.2,32.8,-7,0),
    (5,270,1.86,36.69,-16.23,27.2,32.8,-16,-11),
    (2,330,1.87,27.74,7.23,21.5,26.5,-1,4),
]


def periods(folder, camera, scale=1):
    pos,heading,height,x,z,x0,x1,z0,z1 = camera
    photo = folder/'delibes-dir1-20261230'/f'pos{pos:03}_h{heading:03}_p000.png'
    with Image.open(photo) as img:
        if img.size != (1249,1187):
            raise ValueError(f'Revisar calibración de {photo.name}')
        g = np.asarray(img.convert('L'))
    u,v = np.meshgrid(np.arange(x0,x1,.01),np.arange(z0,z1,.01))
    a = radians(heading)-.601
    dx,dz = u-x,v-z
    d = dx*sin(a)-dz*cos(a)
    i = 624.5+593.7*(dx*cos(a)+dz*sin(a))/d
    j = 593.5+593.7*height*scale/d
    valid = (d>0)&(i>0)&(i<1248)&(j>0)&(j<1186)
    light = g[j.astype(int).clip(0,1186),i.astype(int).clip(0,1248)].astype(float)
    for axis in [1,0]:
        lengths = valid.sum(axis=axis)
        # Descartar líneas truncadas y atenuar aristas fuertes de mobiliario.
        data = np.compress(lengths==valid.shape[axis],light,axis=1-axis)
        filt = np.minimum(np.abs(np.diff(data,axis=axis)),12)
        filt -= filt.mean(axis=axis,keepdims=True)
        spec = np.abs(np.fft.rfft(filt,n=2048,axis=axis)).mean(axis=1-axis)
        peaks = [k for k in range(22,70) if spec[k]>max(spec[k-1],spec[k+1])]
        yield [round(2048/k,1) for k in sorted(peaks,key=lambda k:-spec[k])[:4]]


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('captures',type=Path)
    folder = parser.parse_args().captures
    for camera in AREAS:
        for scale in [.95,1,1.05]:
            print(camera[:2],scale,'u/v cm',*periods(folder,camera,scale))
