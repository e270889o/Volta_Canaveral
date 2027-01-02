"""Prueba de detalle aislada, ejecutar con Blender en segundo plano desde la raíz."""
import json
from math import radians
from pathlib import Path
import subprocess

import bpy

out = Path('work/delibes25/blender').resolve()
out.mkdir(parents=True, exist_ok=True)
source = """
import {control25,views25} from './tools/canaveral/control25.js';
console.log(JSON.stringify([control25(),views25]));
"""
parts, views = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', source]))
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 3
scene.cycles.use_denoising = True
scene.render.resolution_x, scene.render.resolution_y = 840, 690
scene.render.resolution_percentage = 100
scene.world = bpy.data.worlds.new('Exterior')
scene.world.use_nodes = True
scene.world.node_tree.nodes.get('Background').inputs[0].default_value = (.55, .66, .8, 1)
bpy.ops.object.light_add(type='SUN', rotation=(radians(35), radians(-28), 0))
bpy.context.object.data.energy = 2.5
bpy.ops.object.camera_add()
cam = scene.camera = bpy.context.object
cam.data.sensor_fit = 'VERTICAL'
cam.data.angle_y = radians(68)

vertices, faces, colors = [], [], []
for x, y, z, w, h, d, color, *_ in parts:
    start = len(vertices)
    vertices.extend((x+a*w/2, -z+b*d/2, y+c*h/2) for c in (-1, 1)
                    for a, b in ((-1,-1), (1,-1), (1,1), (-1,1)))
    for face in [(3,2,1,0), (4,5,6,7), (0,1,5,4), (1,2,6,5), (2,3,7,6), (3,0,4,7)]:
        faces.append([start+i for i in face])
        colors.append(color)
mesh = bpy.data.meshes.new('Delibes')
mesh.from_pydata(vertices, [], faces)
obj = bpy.data.objects.new('Delibes', mesh)
scene.collection.objects.link(obj)
palette = sorted(set(colors))


def linear(channel):
    value = channel / 255
    return value / 12.92 if value <= .04045 else ((value + .055) / 1.055) ** 2.4


for color in palette:
    material = bpy.data.materials.new(f'{color:06x}')
    material.diffuse_color = [linear((color >> shift) & 255) for shift in (16,8,0)] + [1]
    material.use_nodes = True
    material.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value = material.diffuse_color
    mesh.materials.append(material)
for poly, color in zip(mesh.polygons, colors):
    poly.material_index = palette.index(color)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)
cam.select_set(False)

for variant in ['cajas', 'bisel']:
    if variant == 'bisel':
        bevel = obj.modifiers.new('Bisel de cantos', 'BEVEL')
        bevel.width = .012
        bevel.segments = 2
        bevel.harden_normals = True
        bpy.ops.object.modifier_apply(modifier=bevel.name)
    mesh.calc_loop_triangles()
    glb = out / (variant+'.glb')
    bpy.ops.export_scene.gltf(filepath=str(glb), use_selection=True, export_format='GLB')
    print('CONTROL', variant, len(mesh.loop_triangles), glb.stat().st_size, flush=True)
    for name, (u, v, heading, pitch, *height) in views.items():
        cam.location = (u, -v, height[0] if height else 1.65)
        cam.rotation_euler = (radians(90+pitch), 0, .601-radians(heading))
        scene.render.filepath = str(out/f'{variant}-{name}.png')
        bpy.ops.render.render(write_still=True)
