"""Comprobación de proporciones de Delibes 25 sin redistribuir fotografías."""
from math import cos, sin, radians, sqrt
from statistics import median
from itertools import product


# Octubre de 2025 y diciembre de 2023. Coordenadas de imagen en píxeles desde arriba.
# Misma posición 054, pares de marcas a 000/030 o 030/060, inclinación nula.
ROTATIONS = [(670,339), (725,404), (899,570), (1079,702),
             (1000,649), (651,315), (1109,721), (753,434)]
# Posición, u, v, rumbo, (columna, centro de la quinta fila, centro de la primera).
READINGS = [
    ('053', 6.27, 42.54, 30, [(416,382,537), (710,376,534), (852,371,533)]),
    ('054', -3.89, 42.19, 30, [(404,378,535), (495,375,534), (840,368,531), (1000,364,531)]),
    ('055', -13.71, 41.55, 30, [(663,366,530), (989,358,526)]),
    ('056', -25.44, 44.09, 60, [(470,369,526), (710,408,537)]),
]


def focal(a, b):
    # atan(a/f) - atan(b/f) = 30 grados. Raíz compatible con las demás marcas.
    x, y = a-624.5, b-624.5
    c = (x-y)*sqrt(3)
    return (c+sqrt(c*c-4*x*y))/2


def plane(u, v, heading, x, f, front=-1.66):
    # Plano de ladrillo del 25 por defecto. Píxel cuadrado y giro horizontal.
    a = radians(heading)-.601
    scale = (v-front)/(f*cos(a)-(x-624.5)*sin(a))
    if scale <= 0:
        raise ValueError('El plano queda detrás de la cámara')
    return u+(f*sin(a)+(x-624.5)*cos(a))*scale, scale


def triangulate(first, second, pixels, f):
    # Intersección en planta de dos rayos de cámaras con rumbo geográfico.
    def ray(camera, x):
        u,v,heading = camera
        a = radians(heading)-.601
        return u,v,f*sin(a)+(x-624.5)*cos(a),-f*cos(a)+(x-624.5)*sin(a)

    u,v,du,dv = ray(first, pixels[0])
    x,z,dx,dz = ray(second, pixels[1])
    det = du*dz-dv*dx
    if abs(det) < .05*f*f:
        raise ValueError('Rayos casi paralelos')
    t = ((x-u)*dz-(z-v)*dx)/det
    s = ((x-u)*dv-(z-v)*du)/det
    if min(t,s) <= 0:
        raise ValueError('Cruce detrás de una cámara')
    return u+du*t,v+dv*t


def depth25(f):
    # Dos fechas, solo marcas de fábrica. Reservar la 054 para comprobar el
    # error de reproyección en una cámara ajena al cálculo de los cruces.
    first, second = (6.27,42.54,30), (-25.44,44.09,60)
    pairs = [(196,239),(249,315),(282,357),(305,386),(351,440),(364,455),
             (486,574),(501,586),(556,632),(565,638),(620,680),(634,690),
             (763,773),(779,782),(831,810),(852,822),(930,860)]
    check = [315,370,404,428,476,490,617,632,689,697,756,771,907,923,978,1000,1078]
    points = [triangulate(first,second,pair,f) for pair in pairs]
    errors = []
    for (u,v),col in zip(points,check):
        x,z,a = u+3.89,v-42.19,radians(30)-.601
        xref = 624.5+f*(x*cos(a)+z*sin(a))/(x*sin(a)-z*cos(a))
        errors.append(abs(col-xref))
        print('25 cruce', col, 'u/v', round(u,2), round(v,2), 'error px',round(col-xref,2))
    print('25 error mediano y máximo px',round(median(errors),2),round(max(errors),2))
    for i,j in [(3,4),(5,6),(7,8),(9,10),(11,12),(13,14)]:
        print('25 vano',check[i],check[j],'ancho',round(points[j][0]-points[i][0],2))


def skyline25(f):
    # Dos esquinas del oeste, extremo del cuerpo central y mástil.
    # Orden 053 / 056, cotejo independiente en 054, píxeles desde arriba.
    cameras = [READINGS[i][1:] for i in [0,3,1]]
    marks = [
        ('oeste izq', (374,286), (387,252), (478,278)),
        ('oeste der', (400,285), (418,258), (505,278)),
        ('centro', (540,280), (559,294), (649,272)),
        ('mástil', (609,224), (620,262), (721,214)),
    ]
    # Bordes de peto y retornos de las dos chimeneas sobre el ático.
    for (x,z,heading,readings),points in zip(cameras,[
        [(447,287,-4.67),(790,275,-4.66),(540,280,-11.26),(637,263,-9.16)],
        [(519,283,-4.67),(772,346,-4.66),(559,294,-11.26),(650,303,-9.16)],
        [(570,278,-4.67),(925,266,-4.66),(649,272,-11.26),(753,254,-9.16)],
    ]):
        offset = median((593.5-low)*plane(x,z,heading,k,f)[1] for k,_,low in readings)
        heights = [round(7+(593.5-row)*plane(x,z,heading,col,f,v)[1]-offset,2)
                   for col,row,v in points]
        print('25 petos y remates sobre planos de Catastro',heights)
    for name,p,q,r in marks:
        u,v = triangulate(cameras[0][:3],cameras[1][:3],(p[0],q[0]),f)
        heights = []
        for (x,z,heading,readings),(col,row) in zip(cameras,[p,q,r]):
            # Tomar el primer piso como datum. Descartar diferencias de
            # rasante y de altura de cada coche entre ambas campañas.
            offset = median((593.5-low)*plane(x,z,heading,k,f)[1] for k,_,low in readings)
            k = plane(x,z,heading,col,f,v)[1]
            heights.append(round(7+(593.5-row)*k-offset,2))
        a = radians(heading)-.601
        proj = 624.5+f*((u-x)*cos(a)+(v-z)*sin(a))/((u-x)*sin(a)-(v-z)*cos(a))
        print('25 remate',name,'u/v',round(u,2),round(v,2),
              'cotas',heights,'error en 054 px',round(r[0]-proj,2))


def tilted_edges(a,b,left,right,f):
    def column(col,row):
        t = radians(20)
        return 624.5+f*(col-624.5)/(f*cos(t)-(593.5-row)*sin(t))

    points = [triangulate(a,b,(column(*p),column(*q)),f) for p,q in zip(left,right)]
    return points


def attic25(f):
    # Primeros planos del ático en 2-005/006. El cuerpo saliente no comparte
    # plano con los huecos. 2-004 deja ver sus dos extremos sobre el peto.
    cameras = [(-55.25,6.97,90),(-65.11,7.02,90),(-75.35,6.93,90)]
    caps = [[(567,414),(602,397)],[(638,471),(672,459)],[(694,514),(724,505)]]
    t = radians(20)
    for i,j in [(0,1),(0,2),(1,2)]:
        corners = tilted_edges(cameras[i],cameras[j],caps[i],caps[j],f)
        print('Ático saliente',i+4,j+4,[(round(u,2),round(v,2)) for u,v in corners])

    def cast(camera, col, row, wall):
        x,z,h = camera
        g = f*cos(t)-(593.5-row)*sin(t)
        v,k = plane(z,-x,h-90,624.5+f*(col-624.5)/g,f,-wall)
        return v,(f*sin(t)+(593.5-row)*cos(t))*k*f/g

    camera = cameras[1]
    reference = [7+2.95*i-cast(camera,638,row,-30.65)[1]
                 for i,row in enumerate([716,674,633,592,555])]
    datum = median(reference)
    print('Ático cota cámara',round(datum,2))
    for wall,pixels in [(-26.9,caps[1]),
                        (-25.94,[(611,517),(619,515),(627,514),(638,510),
                                 (691,490),(709,484),(720,486),(729,482)])]:
        for col,row in pixels:
            v,y = cast(camera,col,row,wall)
            print('Ático u/v, altura',wall,round(v,2),round(datum+y,2))


def passage25(f):
    # Tercera fila. Desde el paseo hacia Galerna, la imagen avanza hacia v.
    left = [(574,531),(585,520),(593,513),(607,500),(625,483),
            (645,462),(668,428),(688,407),(697,395),(725,367)]
    right = [(475,605),(492,601),(499,599),(517,594),(539,588),
             (560,583),(584,576),(601,572),(609,570),(633,564)]
    a,b = (-39.49,2.27,60), (-55.25,6.97,90)
    points = tilted_edges(a,b,left,right,f)
    # Posición 005, con el muro del gimnasio por debajo de la banda.
    check = [(570,638),(586,635),(592,634),(610,630),(630,626),
             (649,622),(671,618),(686,615),(693,614),(713,610)]
    errors = []
    for (col,row),(u,v) in zip(check,points):
        x,z,t = u+65.11,v-7.02,radians(20)
        a = radians(90)-.601
        k = f*cos(t)-(593.5-row)*sin(t)
        errors.append(abs(col-624.5-k*(x*cos(a)+z*sin(a))/(x*sin(a)-z*cos(a))))
    print('Pasaje plano',round(median(u for u,_ in points),2),
          'control 005 px mediana y máximo',round(median(errors),2),round(max(errors),2))
    for (_,v),(_,end) in zip(points[::2],points[1::2]):
        print('Pasaje eje',round((v+end)/2,2),'ancho',round(end-v,2))


def igualdad25(f):
    # Tercera fila, esquinas superiores de los cinco huecos en rumbo
    # 300 y 270 con cabeceo +20. Deshacer el cabeceo antes de triangular.
    left = [(405,281),(457,276),(498,274),(570,269),(598,267),
            (671,262),(712,260),(784,256),(869,251),(944,246)]
    right = [(405,452),(429,440),(451,430),(488,411),(502,405),
             (543,384),(567,373),(611,351),(672,319),(730,289)]
    a,b = (36.69,-16.23,300), (36.86,-26.22,270)

    points = tilted_edges(a,b,left,right,f)
    # Comprobar límites visibles a inclinación nula. Eje de imagen hacia -v.
    check = [337,403,460,548,588,681,737,838,954]
    estimates = [-plane(-a[1],a[0],30,x,f,26.82)[0] for x in check]
    errors = [abs(v-k) for (_,v),k in zip(points,estimates)]
    print('Igualdad plano u',round(median(u for u,_ in points),2),
          'control 0 grados mediana y máximo',round(median(errors),2),round(max(errors),2))
    for (_,v),(_,end) in zip(points[::2],points[1::2]):
        print('Igualdad eje',round((v+end)/2,2),'ancho',round(v-end,2))


def shops25(f):
    # Octubre de 2025. De Galerna a Igualdad, rumbo 030 salvo la última.
    a,b,c = (-23.93,7.52,30), (-13.33,9.01,30), (-3.45,10.68,30)
    d,e,g = (7.13,11.52,30), (17.69,10.46,30), (27.74,7.23,330)
    readings = [
        (a,b,775,240,'Galerna inicio del módulo central'),
        (a,b,898,290,'Galerna acceso aproximado'),
        (b,c,651,232,'Galerna fin'),
        (b,c,773,331,'Veterinario inicio'),
        (b,c,1054,542,'Veterinario jamba izquierda'),
        (b,c,1117,593,'Veterinario jamba derecha'),
        (b,c,1174,638,'Veterinario escaparate derecho'),
        (c,d,734,280,'Megafruta inicio'),
        (c,d,874,419,'Megafruta acceso aproximado'),
        (d,g,671,625,'Megafruta fin'),
        (d,g,753,660,'Ferrokey inicio estimado'),
        (e,g,718,856,'Farmacia inicio'),
        (e,g,783,915,'Farmacia jamba izquierda'),
        (e,g,888,1041,'Farmacia jamba derecha')
    ]
    for left,right,p,q,label in readings:
        u,v = triangulate(left,right,(p,q),f)
        # Sensibilidad de la abscisa a la selección de los píxeles.
        delta = max(abs(triangulate(left,right,(p+i,q+j),f)[0]-u)
                    for i,j in product((-3,3), repeat=2))
        print(label,'u/v y variación con ±3 px', round(u,2),round(v,2),round(delta,2))
    for x in [1012,1114]:
        print('Farmacia fin de vidrio y esquina, plano v -2,45',x,round(plane(*e,x,f,-2.45)[0],2))


def depth15(f):
    # Primer y último punto en las esquinas. Dos límites de banda y siete
    # centros de huecos prolongados. Todos en la misma fachada del 15.
    first, second = (-86.02,43.58,30), (-66.15,44.01,30)
    pairs = [(383,173),(464,248),(529,309),(576,352),(668,439),(717,485),
             (790,553),(886,644),(938,692),(1011,760),(1102,846)]
    depths = []
    for left,right in pairs:
        u,v = triangulate(first,second,(left,right),f)
        depths.append(v)
        print('15 cruce', left,right, 'u/v', round(u,2), round(v,2))
    # Variar independientemente los rumbos. Una traslación común de las
    # cámaras no se detecta con este análisis de sensibilidad.
    limits = []
    for a,b,df in product((-.5,.5),(-.5,.5),(-3,3)):
        c1,c2 = (*first[:2],30+a), (*second[:2],30+b)
        for da,db in product((-2,2), repeat=2):
            limits.append(median(triangulate(c1,c2,(x+da,y+db),f+df)[1] for x,y in pairs))
    print('15 plano mediano', round(median(depths),2), 'extremos', round(min(limits),2), round(max(limits),2))


def other_blocks(f):
    # Clave de panorama, posición de cámara, rumbo y marcas manuales en los
    # paños de fábrica. Cada lectura cubre de la fila alta a la baja visible.
    stations = [
        (15, '062', -86.02, 43.58, 30, 4, (383,1102),
         [(477,365,507,-5.53), (668,367,510,-5.53), (790,362,507,-5.53)]),
        (15, '060', -66.15, 44.01, 30, 4, (173,846),
         [(439,376,517,-5.53), (553,373,515,-5.53), (747,362,508,-5.53)]),
        (30, '007', -86.01, 6.89, 210, 5, (254,984),
         [(350,361,546,55.32), (751,349,545,55.32), (873,346,544,55.32)]),
        (30, '005', -65.11, 7.02, 240, 5, (92,814),
         [(249,313,539,55.32), (304,324,542,55.32), (750,402,556,55.32)]),
        (46, '000', -3.45, 10.68, 210, 4, (292,1044),
         [(453,386,542,56.74), (565,382,541,56.74), (1017,367,536,55.63)]),
        (46, '002', -23.93, 7.52, 180, 4, (493,1151),
         [(640,423,548,56.74), (666,417,546,56.74), (1110,327,524,55.63)]),
    ]
    for number, pos, u, v, heading, gaps, edges, readings in stations:
        # Extremos del cuerpo alto, no los del zócalo de una planta.
        front, width = {15:(-5.53,57.93), 30:(55.32,59.11), 46:(55.63,56.59)}[number]
        a,b = (plane(u,v,heading,x,f,front)[0] for x in edges)
        steps = []
        for x, high, low, front in readings:
            axis,k = plane(u,v,heading,x,f,front)
            step = (low-high)*k/gaps
            variants = [(low-high+dy)*plane(u,v+dv,heading+da,x,f+df,front)[1]/gaps
                        for dv,da,dy,df in product((-1,1),(-.5,.5),(-4,4),(-3,3))]
            steps.append(step)
            print(number, pos, x, 'eje', round(axis,2), 'paso', round(step,2),
                  'extremos', round(min(variants),2), round(max(variants),2))
        print(number, pos, 'mediana', round(median(steps),2),
              'fachada', round(abs(a-b),2), 'referencia', width,
              'paso a escala de anchura', round(median(steps)*width/abs(a-b),2))
        if number == 15:
            left,right = [plane(u,v,heading,x,f,-1.68)[0] for x in edges]
            print('15 alternativa sobre el bajo', round(abs(left-right),2))


def escobar75(f):
    first, second = (46.73, 126.65, 300), (46.47, 116.52, 300)
    # Huecos centrales. Reservar 040 para comprobar los cinco ejes visibles.
    left = [(532,210,499),(614,206,498),(694,204,496),(788,201,494),(867,197,492),(958,192,491)]
    right = [(235,232,511),(311,230,511),(387,219,508),(475,214,508),(551,212,506),(635,210,504)]
    points = [triangulate(first, second, (a[0], b[0]), f) for a,b in zip(left,right)]
    control = [837,927,1009,1110,1196]
    angle = radians(300)-.601
    errors = []
    for i,(u,v) in enumerate(points):
        print('Escobar 75 eje u/v', round(u, 2), round(v, 2))
        if i < len(control):
            x,z = u-46.91,v-136.50
            col = 624.5+f*(x*cos(angle)+z*sin(angle))/(x*sin(angle)-z*cos(angle))
            errors.append(abs(col-control[i]))
    print('Escobar 75 error en 040 px', *[round(e,2) for e in errors])
    for (u,_,_),rows in [(first,left),(second,right)]:
        steps = [(lo-hi)*(27.42-u)/(f*sin(angle)+(x-624.5)*cos(angle))/3 for x,hi,lo in rows]
        print('Escobar 75 paso mínimo, mediana, máximo', *(round(n,3) for n in
              [min(steps),median(steps),max(steps)]))


def alto(f):
    first,second = (-147.25,121.27,120),(-147.29,131.71,120)
    pairs = [(366,211),(402,243),(458,300),(500,341),(731,562),(776,606),
             (821,650),(896,721),(939,764),(987,808),(1052,866),(1093,910)]
    for pair in pairs:
        print('Alto u/v', *(round(k,2) for k in triangulate(first, second, pair, f)))
    for (u,v,heading),rows in [
        (first, [(680,377,522),(731,377,528),(776,377,527),(821,375,527),(941,368,522),(986,367,518)]),
        (second, [(563,380,528),(606,379,526),(650,378,526),(764,371,521),(808,370,520)])]:
        angle = radians(heading)-.601
        rises,first_row = [],[]
        for x,hi,lo in rows:
            scale = (-110.58-u)/(f*sin(angle)+(x-624.5)*cos(angle))
            rises.append((lo-hi)*scale/3)
            first_row.append((593.5-lo)*scale)
        print('Alto en v', v, 'paso y cota sobre cámara',
              round(median(rises),3), round(median(first_row),2))


def escobar46(f):
    # Dos tomas de obra de diciembre de 2023. Medir a través de los
    # forjados sin tomar la altura de una grúa, andamio o malla de seguridad.
    first,second = (46.09,76.52,300),(46.60,66.82,300)
    # Jamba de ventana de extremo, cuatro cantos de mirador y otro extremo.
    pairs = [(675,385),(789,470),(884,564),(1046,699),(1141,790),(1242,892)]
    for pair in pairs:
        u,v = triangulate(first,second,pair,f)
        print('46 Escobar u/v',*pair,round(u,2),round(v,2))
    for (u,v,heading),marks in [(first,[(835,98,511),(1093,80,507)]),
                                (second,[(517,139,523),(745,126,518)])]:
        a = radians(heading)-.601
        for x,high,low in marks:
            scale = (28.18-u)/(f*sin(a)+(x-624.5)*cos(a))
            print('46 Escobar v, paso y arranque sobre cámara',v,
                  round(scale*(low-high)/4,3),round(scale*(593.5-low),3))


def imperio14(f):
    # Imperio Argentina dir1, 014, 030. Las bandas están en v 193,18.
    # Proyectar ambas inclinaciones en el mismo plano de ladrillo.
    def ray(x,y,pitch,wall=193.18):
        c,s = cos(radians(pitch)),sin(radians(pitch))
        depth = f*c-(593.5-y)*s
        u,k = plane(-10.84,202.41,30,x,depth,wall)
        return u,k*(f*s+(593.5-y)*c)

    for x,y in [(430,352),(528,345),(640,337),(741,330)]:
        print('Imperio 014 quinta fila u, altura sobre cámara',*map(lambda n:round(n,2),ray(x,y,35)))
    # Ejes primero, tercero y cuarto. Segundo con copa superpuesta.
    for top,bottom in [((430,352),(305,357)),((640,337),(648,343)),((741,330),(822,334))]:
        a,h = ray(*top,35)
        b,k = ray(*bottom,0)
        print('Imperio 014 u arriba/abajo, paso, inicio',round(a,2),round(b,2),round((h-k)/4,3),round(k,2))
    # Ventanas primera, tercera y cuarta. Segunda fila en 013 y 014,
    # después los límites del vano de acceso y la esquina del murete.
    first,second = (-21.53,202.46,60),(-10.84,202.41,30)
    jambs = []
    for pair in [(539,262),(614,346),(810,605),(858,690),(903,778),(942,867)]:
        u,v = triangulate(first,second,pair,f)
        jambs.append(v)
        print('Imperio 013/014 u/v',*pair,round(u,2),round(v,2))
    # Contrastar el paso deducido al sustituir el plano catastral por
    # la mediana de las seis jambas. No es una cota absoluta.
    wall = median(jambs)
    print('Imperio 014 plano medido y paso',round(wall,2),
          round((ray(640,337,35,wall)[1]-ray(648,343,0,wall)[1])/4,3))
    for pair in [(957,479),(1026,630),(1118,820)]:
        u,v = triangulate(first,(-10.84,202.41,60),pair,f)
        print('Imperio 013/014 cierre u/v',*pair,round(u,2),round(v,2))


def bosque(f):
    # Fuentes del Bosque. Octubre 2025, barridos de Imperio dir1 y Delibes dir2.
    first,second = (-82.8,204.5,30),(-72.94,204.37,0)
    pairs = [('mirador',559,497),('mirador',703,581),('mirador',805,648),
             ('mirador',967,770),('muro',349,386),('muro',780,604),
             ('técnico',1075,834),('técnico',1218,973)]
    for name,x,y in pairs:
        u,v = triangulate(first,second,(x,y),f)
        print('Bosque 007/008',name,x,y,round(u,2),round(v,2))
    # Desde Alto, tomas contiguas. Los ejes de ambas bandas y los vuelos.
    a = radians(120)-.601
    for pos,u,v,marks in [
        (15,-147.59,182.55,[(768,290,538,5,-110.59),(694,392,537,3,-111.34)]),
        (16,-147.07,192.51,[(349,299,439,3,-110.59),(606,290,536,5,-110.59),
                            (416,401,542,3,-111.34),(532,392,541,3,-111.34)])]:
        for x,high,low,intervals,wall in marks:
            k = (wall-u)/(f*sin(a)+(x-624.5)*cos(a))
            axis = v+k*(-f*cos(a)+(x-624.5)*sin(a))
            print('Bosque',pos,'eje v, paso',round(axis,2),round(k*(low-high)/intervals,3))


def jardines(f):
    # i1, octubre 2025. Coordenadas de píxel del centro de la carpintería.
    def sample(cam, face, pairs):
        a,b,heading=cam
        c,s=cos(radians(35)),sin(radians(35))
        def locate(x,y):
            u,k=plane(a,b,heading,x,f*c-(593.5-y)*s,face)
            return u,k*(f*s+(593.5-y)*c)
        pts=[locate(x,y) for x,y in pairs]
        h=[p[1] for p in pts]
        print('Jardines u, altura sobre cámara',[(round(u,2),round(d,2)) for u,d in pts])
        print('Jardines paso medio',round((h[-1]-h[0])/(len(h)-1),3))
    # i1-007-210-035 y 012-210-035. Zonas de seis y cuatro plantas.
    sample((-82.8,204.5,210),212.52,[(654,674),(650,513),(646,398),(642,310),(640,243),(636,189)])
    sample((-32.15,202.46,210),213.18,[(419,719),(446,591),(466,488),(482,413)])
    # Posición de la puerta, ventanilla y cerramiento sobre el plano catastral.
    for cam,columns in [((-82.8,204.5,210),[546,685,873]),
                        ((-42.54,202.66,210),[205,278,400,760,826,925,1064]),
                        ((2.32,204.08,210),[862,990,1042,1127])]:
        print('Jardines ejes bajos',[(x,round(plane(*cam,x,f,212.52)[0],2)) for x in columns])
    first=(-82.8,204.5,210)
    second=(-72.94,204.37,270)
    for pair in [(546,547),(685,602),(873,655)]:
        print('Jardines jambas 007/008',*pair,*[round(d,2) for d in triangulate(first,second,pair,f)])
    # Sin árbol delante en a1-016. Extremo del hueco, comienzo del toldo,
    # esquina del patio y bordes del casetón. Doble lectura con 017 y 018.
    a=(-147.37,212.17,150)
    b=(-147.32,222.36,120)
    c=(-147.32,232.52,120)
    for x,y,z in [(618,785,622),(635,806,640),(695,889,722),(490,656,515),(548,718,574)]:
        print('Jardines Alto 016 con 017 y 018',x,
              *[tuple(round(n,2) for n in p) for p in
                (triangulate(a,b,(x,y),f),triangulate(a,c,(x,z),f))])
    # Testero de Alto. Distancia perpendicular al plano de ladrillo.
    scale=(147.32-110.60)/(f*sin(radians(120)-.601)+(845-624.5)*cos(radians(120)-.601))
    print('Jardines Alto 017 intervalo de cuatro filas',round((541-389)*scale/3,3))


def report():
    estimates = [focal(*pair) for pair in ROTATIONS]
    f = median(estimates)
    print('Focal en px, mínimo / mediana / máximo', *(round(v, 2) for v in (min(estimates), f, max(estimates))))
    for pos,u,v,heading,readings in READINGS:
        for x,high,low in readings:
            axis,k = plane(u,v,heading,x,f)
            # Sensibilidad conjunta a 1 m de profundidad, 0,5 grados de orientación,
            # 3 px de focal y 2 px de lectura en cada extremo del intervalo.
            variants = [(low-high+dy)*plane(u,v+dv,heading+da,x,f+df)[1]/4
                        for dv,da,dy,df in product((-1,1),(-.5,.5),(-4,4),(-3,3))]
            print(pos, x, 'eje', round(axis,2), 'paso', round((low-high)*k/4,2),
                  'extremos', round(min(variants),2), round(max(variants),2))
    _,u,v,heading,_ = READINGS[1]
    for left,right in [(428,476),(490,617),(630,755),(770,908),(923,978)]:
        a,b = (plane(u,v,heading,x,f)[0] for x in (left,right))
        print(left,right,'centro',round((a+b)/2,2),'ancho',round(b-a,2))
    # Contacto con la acera parcialmente oculto. No usar como cota absoluta.
    for x,high,low in READINGS[1][-1]:
        _,k = plane(u,v,heading,x,f)
        print(x, 'primera fila sobre acera', round((618-low)*k,2), round((628-low)*k,2))
    other_blocks(f)
    depth15(f)
    depth25(f)
    attic25(f)
    passage25(f)
    igualdad25(f)
    skyline25(f)
    shops25(f)
    escobar75(f)
    alto(f)
    escobar46(f)
    imperio14(f)
    bosque(f)
    jardines(f)


if __name__ == '__main__':
    report()
