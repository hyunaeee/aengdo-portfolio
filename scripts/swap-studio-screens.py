"""Put fresh screen captures into assets/hyunae-mac-studio.glb without touching its geometry.

  python scripts/swap-studio-screens.py [path to the .glb]

The model on the site carries hand finishing that build-studio-scene.py does not reproduce, so when only the
words on the screens change (scripts/studio-screen/screen.html), re-capture display.png and macbook.png as that
file describes and run this: the two pictures inside the model, named "display" and "macbook", are replaced
with JPEGs of the captures and every other byte of the mesh data is carried over as it is.
For the still picture (assets/hyunae-mac-studio.png) render the scene with build-studio-scene.py and keep the PNG.
Needs Pillow.
"""
import io, json, os, struct, sys
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
PATH = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', 'assets', 'hyunae-mac-studio.glb')
raw = open(PATH, 'rb').read()
jlen = struct.unpack('<I', raw[12:16])[0]
doc = json.loads(raw[20:20 + jlen])
blen = struct.unpack('<I', raw[20 + jlen:24 + jlen])[0]
old = raw[28 + jlen:28 + jlen + blen]


def jpeg(name):
    out = io.BytesIO()
    Image.open(os.path.join(HERE, 'studio-screen', name + '.png')).convert('RGB').save(out, 'JPEG', quality=90)
    return out.getvalue()


fresh = {im['bufferView']: jpeg(im['name']) for im in doc['images']}
views = sorted(range(len(doc['bufferViews'])), key=lambda i: doc['bufferViews'][i].get('byteOffset', 0))
end = 0
for i in views:  # the rebuild below assumes the views sit one after another
    v = doc['bufferViews'][i]
    assert v.get('byteOffset', 0) >= end, 'buffer views overlap'
    end = v.get('byteOffset', 0) + v['byteLength']
new = bytearray()
for i in views:
    v = doc['bufferViews'][i]
    data = fresh.get(i) or old[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]
    while len(new) % 4:
        new.append(0)
    v['byteOffset'], v['byteLength'] = len(new), len(data)
    new.extend(data)
while len(new) % 4:
    new.append(0)
doc['buffers'][0]['byteLength'] = len(new)
js = json.dumps(doc, separators=(',', ':')).encode('utf-8')
js += b' ' * (-len(js) % 4)
out = struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(new)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(new), b'BIN\x00') + bytes(new)
open(PATH, 'wb').write(out)
print('wrote', PATH, len(out), 'bytes;', ', '.join('%s %d bytes' % (im['name'], len(fresh[im['bufferView']])) for im in doc['images']))
