"""Proporciones del paño central de la foto propia delibes-001-011.

Requiere numpy y scipy. Solo se anotan posiciones, no se distribuye la foto.
La cámara es una hipótesis de proyección central con píxeles cuadrados.
"""
import numpy as np
from scipy.optimize import least_squares

# Centros y límites visibles del paño en el mismo orden vertical.
X = np.array([[192,306,428,570,688,792],
              [225,330,443,574,683,781],
              [254,352,456,580,681,771],
              [284,371,469,582,678,761],
              [303,387,480,586,675,753]])
Y = np.array([[470,471,472,473,474,475],
              [351,352,354,356,358,360],
              [250,252,254,257,259,262],
              [162,164,168,170,172,175],
              [85,87,90,94,96,99]])
LEFT = [(272,44),(101,562)]
RIGHT = [(790,61),(860,562)]
# Cambio de plano de Catastro en v 116,72 y 133,02.
WIDTH = 16.3
CENTER = 124.87


def pose(params):
    # Ejes físicos hacia la derecha del alzado, arriba y en profundidad.
    yaw, pitch, roll = np.radians(params[:3])
    cos, sin = np.cos, np.sin
    right = np.array([cos(yaw),0,-sin(yaw)])
    up = np.array([-sin(yaw)*sin(pitch),cos(pitch),-cos(yaw)*sin(pitch)])
    return np.array([cos(roll)*right+sin(roll)*up,cos(roll)*up-sin(roll)*right,
                     [sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)]])


def local(params, x, y, f):
    x,y = np.broadcast_arrays(x,y)
    rays = np.stack([x-640,480-y,np.full_like(x,f,dtype=float)])
    a,b,c = np.einsum('ij,i...->j...',pose(params),rays)
    return params[3]+params[4]*a/c,params[4]*b/c


def errors(params,f):
    u,v = local(params,X,Y,f)
    edge = [local(params,x,y,f)[0]-side*WIDTH/2 for side,points in [(-1,LEFT),(1,RIGHT)]
            for x,y in points]
    return np.r_[np.ravel(u-u.mean(axis=0)),
                 np.ravel(v-(params[5]+params[6]*np.arange(5)[:,None])),edge]


def camera(focal):
    return least_squares(errors,[0,20,0,2.8,12,3.8,3],args=(focal,))


if __name__ == '__main__':
    # El pie de la valla se ve junto a (640,828). Comparar alturas del ojo
    # plausibles sobre la acera, sin convertir el resultado en cota oficial.
    for focal in [460,500,540,580]:
        fit = camera(focal)
        p = fit.x
        u,v = local(p,X,Y,focal)
        edge = local([*p[:4],p[4]-4.86],640,828,focal)[1]
        print('f =',focal,'rms (m)',round(np.sqrt(np.mean(fit.fun**2)),3))
        print('  giro, inclinación y alabeo',np.round(p[:3],3))
        print('  u, v del ojo',np.round([-31.42-p[4],CENTER+p[3]],3),
              'altura sobre el pie de valla',round(-edge,2))
        print('  primera fila sobre el ojo y paso',np.round(p[5:7],3))
        print('  ejes centrales',np.round(u.mean(axis=0),2))
        print('  ejes de Imperio',np.round(local([*p[:4],p[4]-.36],
              [925,1041,1157],[472,473,474],focal)[0],2))
        print('  bordes del bajo',np.round(local(p,[219,310,638,728],[580]*4,focal)[0],2))

        if focal == 540:
            for tag,depth,x,y in [('muro',4.86,640,694),('reja',4.86,640,560),
                                   ('fin',4.86,1115,560),('poste',5.16,411,452)]:
                along,h = local([*p[:4],p[4]-depth],x,y,focal)
                print(' ',tag,'v',round(CENTER+along,2),'altura',round(h+1.65,2))
