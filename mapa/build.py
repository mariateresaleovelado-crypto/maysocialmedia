"""Genera public/mapa.js: islas, territorios y dibujos del mapa de /servicios.
Uso: pip install shapely scipy numpy && python3 mapa/build.py"""
import json, math, pathlib, numpy as np
from scipy.spatial import Voronoi
from shapely.geometry import Polygon, Point
from shapely.ops import unary_union
R = pathlib.Path(__file__).resolve().parent.parent
L = {'h': dict(w=1600, h=900, c=(800, 452), p=[(345,190),(650,168),(958,168),(1262,190),(215,430),(505,425),(1098,425),(1390,430),(345,680),(650,700),(958,700),(1262,680)], rx=748, ry=402, k=3.4),
     'v': dict(w=800, h=1500, c=(400, 752), p=[(262,170),(545,170),(140,442),(400,425),(660,442),(150,742),(652,742),(140,1050),(400,1060),(660,1050),(262,1325),(545,1325)], rx=366, ry=700, k=3.2)}
def warp(x, y): return x+13*math.sin(y/61+1.3)+6*math.sin(y/23+x/90), y+12*math.sin(x/67+.4)+6*math.sin(x/27+y/80)
def dens(g, s=14):
    g = g.segmentize(s); return Polygon([warp(*p) for p in g.exterior.coords])
def path(g):
    if g.geom_type != 'Polygon': g = max(g.geoms, key=lambda a: a.area)
    c = list(g.simplify(1.1).exterior.coords)[:-1]; n = len(c); m = lambda a, b: ((a[0]+b[0])/2, (a[1]+b[1])/2)
    s = m(c[-1], c[0]); d = f'M{s[0]:.0f} {s[1]:.0f}'
    for i in range(n): e = m(c[i], c[(i+1) % n]); d += f'Q{c[i][0]:.0f} {c[i][1]:.0f} {e[0]:.0f} {e[1]:.0f}'
    return d+'Z'
out = {}
for k, o in L.items():
    cx, cy = o['c']; pts = []
    for i in range(220):
        t = 2*math.pi*i/220; r = (abs(math.cos(t))**o['k']+abs(math.sin(t))**o['k'])**(-1/o['k'])*(1+.022*math.sin(5*t+1)+.018*math.sin(9*t+2)+.01*math.sin(17*t))*.965
        pts.append((cx+o['rx']*r*math.cos(t), cy+o['ry']*r*math.sin(t)))
    isla = Polygon(pts).buffer(0); S = o['p']+[o['c']]; far = [(-4000,-4000),(5000,-4000),(-4000,6000),(6000,6000)]
    v = Voronoi(np.array(S+far)); zonas = []
    for i in range(len(S)):
        z = Polygon([v.vertices[j] for j in v.regions[v.point_region[i]]]).intersection(isla)
        zonas.append(path(dens(z).buffer(-30).buffer(26)))
    costa = dens(isla, 10)
    out[k] = dict(w=o['w'], h=o['h'], c=o['c'], p=o['p'], z=zonas, isla=path(costa), olas=[path(costa.buffer(b)) for b in (13, 30, 52)])
D = [  # cada dibujo ocupa ~130x115, con la base en y=50. a blanco · b rosa · c frambuesa · d ciruela · n sin relleno
'<path class="b" d="M-64 50-22-26 0 6 22-20 64 50Z"/><path class="a" d="M-22-26-36-1-25-8-17 3-9-8 -5-1Z"/><path class="n" d="M-22-26V-64"/><path class="c" d="M-22-64 10-54-22-43Z"/><path class="n" stroke-dasharray="5 6" d="M52 47C20 48 38 24 12 25S2 8-16 8"/>',
'<path class="a" d="M-60 12H-24V50H-60Z"/><path class="c" d="M-66 13-42-9-18 13Z"/><path class="b" d="M-18-2H24V50H-18Z"/><path class="d" d="M-25-1 3-26 31-1Z"/><path class="a" d="M30 20H62V50H30Z"/><path class="c" d="M25 21 46 3 67 21Z"/><path class="a" d="M-4 26H10V50H-4Z"/><path class="d" d="M-49 28H-36V40H-49ZM40 31H52V41H40Z"/><path class="a" d="M-60-58H-26V-34H-42L-50-25V-34H-60Z"/><path class="c" d="M34-54H66V-32H54L48-23 46-32H34Z"/><path class="n" d="M-52-50H-34M-52-42H-40"/>',
'<path class="n" d="M-36 28V50M36 28V50M-50 50H-22M22 50H50"/><path class="d" d="M-62-48H62V28H-62Z"/><path class="b" d="M-53-39H53V19H-53Z"/><path class="c" d="M-14-32 22-10-14 12Z"/><path class="a" d="M-62-62 58-74 61-60-59-48Z"/><path class="d" d="M-40-64-28-65-34-51-46-50ZM-8-67 4-68-2-54-14-53ZM24-70 36-71 30-57 18-56Z"/>',
'<path class="c" d="M-17-24H17V36H-17Z"/><path class="n" d="M-6-24V36M6-24V36"/><path class="a" d="M-17-24 0-62 17-24Z"/><path class="d" d="M-6-48 0-62 6-48Z"/><path class="b" d="M-17 36H17V50H-17Z"/><path class="a" d="M28 50V-14L66 50Z"/><path class="b" d="M38 40V18L51 40Z"/><path class="b" d="M-64 18H-50V50H-64Z"/><path class="a" d="M-50 6H-36V50H-50Z"/><path class="d" d="M-36-6H-22V50H-36Z"/>',
'<path class="d" d="M-7 12H9V50H-7Z"/><path class="c" d="M-28-38H30A22 22 0 0 1 52-16V14H-50V-16A22 22 0 0 1-28-38Z"/><path class="b" d="M-50 14V-16A22 22 0 0 1-6-16V14Z"/><path class="n" d="M-38-8H-18"/><path class="a" d="M30-38V-62H50V-49H36"/><g transform="translate(-44-58) rotate(-13)"><path class="a" d="M-19-13H19V13H-19Z"/><path class="n" d="M-19-13 0 4 19-13"/></g><path class="n" d="M-72-34-84-28M-66-24-76-16"/>',
'<path class="n" d="M-38 16V50M8 16V50"/><path class="a" d="M-64-48H34V16H-64Z"/><path class="b" d="M-57-41H27V9H-57Z"/><path class="c" d="M-36-21-2-37V5L-36-11Z"/><path class="d" d="M-46-22H-36V-10H-46Z"/><path class="n" d="M8-27Q18-16 8-5"/><path class="c" d="M50 50C28 22 32 2 50 2S72 22 50 50Z"/><path class="a" d="M43 14H57V28H43Z"/>',
'<path class="a" d="M-58 2H58V50H-58Z"/><path class="b" d="M-58 2H-38V50H-58ZM38 2H58V50H38Z"/><path class="c" d="M-68 4 0-44 68 4Q57 14 45 4 34 14 23 4 11 14 0 4-11 14-23 4-34 14-45 4-57 14-68 4Z"/><path class="a" d="M0-44-23 4Q-11 14 0 4 11 14 23 4Z"/><path class="d" d="M-15 50V26Q0 12 15 26V50Z"/><path class="n" d="M0-44V-68"/><path class="b" d="M0-68 24-60 0-52Z"/>',
'<path class="b" style="opacity:.75;stroke:none" d="M12-27 74-58V2ZM-12-27-74-58V2Z"/><path class="a" d="M-18 46-11-16H11L18 46Z"/><path class="c" d="M-16 32-14 14H14L16 32ZM-13 2-12-8H12L13 2Z"/><path class="b" d="M-12-36H12V-16H-12Z"/><path class="d" d="M-17-36 0-56 17-36Z"/><path class="d" d="M-46 50Q-38 34-20 42-4 34 14 42 36 32 46 50Z"/>',
'<path class="n" d="M0 24V42M-32-18V-12A32 34 0 0 0 32-12V-18"/><path class="c" d="M-20-40A20 20 0 0 1 20-40V-12A20 20 0 0 1-20-12Z"/><path class="n" d="M-20-34H-6M-20-22H-6M20-34H6M20-22H6"/><path class="d" d="M-32 50Q-26 38 0 38T32 50Z"/><path class="n" d="M46-40Q58-24 46-8M60-52Q80-24 60 4M-46-40Q-58-24-46-8M-60-52Q-80-24-60 4"/>',
'<path class="n" d="M0-42V-72"/><path class="b" d="M0-72 28-64 0-55Z"/><path class="c" d="M-62-12 0-44 62-12Z"/><path class="a" d="M-58-12H58V-2H-58Z"/><path class="b" d="M-48-2H48V38H-48Z"/><path class="a" d="M-52-2H-38V38H-52ZM-26-2H-12V38H-26ZM12-2H26V38H12ZM38-2H52V38H38Z"/><path class="d" d="M-9 10H9V38H-9Z"/><path class="d" d="M-64 38H64V50H-64Z"/>',
'<path class="b" d="M-50-16H50V50H-50Z"/><path class="a" d="M-56 16H56V50H-56Z"/><path class="c" d="M-44-50H44L60-16H-60Z"/><path class="a" d="M-26-50H-9L-12-16H-36ZM9-50H26L36-16H12Z"/><path class="n" d="M-60-16Q-48-2-36-16-24-2-12-16 0-2 12-16 24-2 36-16 48-2 60-16"/><path class="d" d="M-42 26H-14V40H-42Z"/><path class="c" d="M10 4H34V16H10Z"/><path class="n" d="M15 4Q22-8 29 4M4 28H42M4 38H30"/>',
'<path class="a" d="M0 44C-18 30-44 30-66 38V-10C-44-18-18-16 0-2Z"/><path class="b" d="M0 44C18 30 44 30 66 38V-10C44-18 18-16 0-2Z"/><path class="n" d="M-52 2Q-30-3-14 6M-52 16Q-30 11-14 20M52 2Q30-3 14 6M52 16Q30 11 14 20"/><path class="c" d="M-18-44V-26Q0-14 18-26V-44Z"/><path class="d" d="M0-72 40-54 0-36-40-54Z"/><path class="n" d="M30-50V-28"/>',
]
C = '<path class="a" d="M-52 0H52V52H-52Z"/><path class="c" d="M-46-34H46L60 2H-60Z"/><path class="b" d="M-27-34H-9L-12 2H-36ZM9-34H27L36 2H12Z"/><path class="d" d="M-40 18H-14V52H-40Z"/><path class="b" d="M0 18H40V40H0Z"/><path class="a" d="M-34-58H34V-34H-34Z"/><path class="n" d="M-20-46H20"/>'
(R/'public/mapa.js').write_text('/* Generado por mapa/build.py */\nconst MAPA='+json.dumps(dict(**out, d=D, n=C), separators=(',', ':'), ensure_ascii=False)+';\n')
print((R/'public/mapa.js').stat().st_size)
