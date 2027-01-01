import json
import tempfile
import unittest
from pathlib import Path
from PIL import Image, TiffImagePlugin
from geo import E, N, GPS
from references import Survey, scan, sweeps


class References(unittest.TestCase):
    def test_sweep_without_exif(self):
        survey = Survey(dict(origin=[E,N], crs="EPSG:25830", side=512, buildings=[], roads=[]))
        lon, lat = GPS.transform(E,N)
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder).resolve()
            index = dict(version=2, sweeps=[dict(sweep_id='test',total_shots=2,
                                                 paths=dict(manifest='manifest.json'))])
            (root/'index.json').write_text(json.dumps(index),encoding='utf-8-sig')
            shots = []
            for pitch in [0,20]:
                path = root/f'view{pitch}.png'
                Image.new('RGB',(4,4)).save(path)
                shots.append(dict(file=path.name, bytes=path.stat().st_size, node_id='a',
                                  gps_lat=lat, gps_lng=lon, heading=210, pitch=pitch))
            manifest = root/'manifest.json'
            manifest.write_text(json.dumps(dict(shots=shots)),encoding='utf8')
            low,high = sweeps(root,survey)
            self.assertEqual((low['x'],low['z'],high['pitch'],high['heading']),(0,0,20,210))
            self.assertNotEqual(low['id'],high['id'])
            shots[0]['bytes'] += 1
            manifest.write_text(json.dumps(dict(shots=shots)),encoding='utf8')
            with self.assertRaises(ValueError):
                list(sweeps(root,survey))

    def test_photo_direction_duplicates_and_errors(self):
        def plot(ref, x):
            return dict(id="ES.SDGC.BU."+ref+"_part1",
                        rings=[[(x,-5),(x+6,-5),(x+6,5),(x,5)]])
        survey = Survey(dict(origin=[E,N], crs="EPSG:25830", side=512,
                             buildings=[plot("behind",-10),plot("ahead",40)], roads=[]))
        lon, lat = GPS.transform(E,N)
        def dms(v):
            d = int(abs(v))
            m = int((abs(v)-d)*60)
            return tuple(TiffImagePlugin.IFDRational(n,1000) for n in (d*1000,m*1000,round(((abs(v)-d)*60-m)*60000)))
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            image = Image.new("RGB",(4,4))
            exif = Image.Exif()
            exif[34853] = {1:"N",2:dms(lat),3:"W",4:dms(lon),16:"T",17:90}
            image.save(root/"a.jpg",exif=exif)
            (root/"b.jpg").write_bytes((root/"a.jpg").read_bytes())
            image.save(root/"c.jpg")
            (root/"d.jpg").write_bytes(b"bad")
            a,c,d = list(scan(root,survey))
            self.assertEqual(len(a["files"]),2)
            self.assertEqual(a["candidates"][0]["ref"],"ahead")
            self.assertEqual(c["status"],"sin GPS")
            self.assertEqual(d["status"],"error")
            a["north"]="M"
            survey.locate(a)
            self.assertFalse(any(v["onRay"] for v in a["candidates"]))
            outside = dict(lat=0,lon=0)
            survey.locate(outside)
            self.assertEqual(outside["status"],"fuera del piloto")


if __name__ == "__main__":
    unittest.main()
