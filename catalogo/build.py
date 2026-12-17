"""Genera el catálogo (PDF + páginas JPG) desde shared/catalog.json.
Uso: pip install playwright segno && python3 catalogo/build.py
Salida: public/cat/ (catálogo completo) y catalogo/version-corta.pdf"""
import json, io, pathlib, segno
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent
D = json.loads((R/'shared/catalog.json').read_text())
C = {c['name']: c for c in D['cats']}
IMG = (R/'public/img').as_uri(); PUB = (R/'public').as_uri(); FT = (R/'catalogo/fonts').as_uri()
eur = lambda n: f'{n:,}'.replace(',', '.') + ' €'
b = io.BytesIO(); segno.make('https://wa.me/34636095622', error='m').save(b, kind='svg', omitsize=True, border=0, dark='#35102c', xmldecl=False); QR = b.getvalue().decode()

CSS = f"""
@font-face{{font-family:Fr;src:url({FT}/fraunces-latin-opsz-normal.woff2);font-weight:100 900}}
@font-face{{font-family:Fr;font-style:italic;src:url({FT}/fraunces-latin-opsz-italic.woff2);font-weight:100 900}}
@font-face{{font-family:Fi;src:url({FT}/figtree-latin-wght-normal.woff2);font-weight:300 900}}
@font-face{{font-family:Mo;src:url({FT}/montserrat-latin-wght-normal.woff2);font-weight:100 900}}
""" + """
@page{size:794px 1123px;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font:400 14px/1.45 Fi;color:#35102c;-webkit-print-color-adjust:exact}
.p{width:794px;height:1123px;position:relative;overflow:hidden;background:#fff7fa;padding:46px 52px 68px;display:flex;flex-direction:column;break-after:page}
.p:last-child{break-after:auto}
h1,h2,h3{font-family:Fr;font-weight:500;font-variation-settings:"opsz" 72;line-height:1.1;word-spacing:.06em}
h1{font-size:38px;letter-spacing:-.015em}em{color:#c2185b;font-style:italic}
.k{font:600 13px Fi;color:#c2185b;margin-bottom:9px;display:flex;gap:10px;align-items:center}.k:before{content:"";width:22px;height:2px;background:currentColor}
.l{font-size:15px;color:#6a4460;margin-top:9px;max-width:660px}
.ft{position:absolute;left:52px;right:52px;bottom:22px;border-top:1.5px solid #ecc8d6;padding-top:9px;display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:#6a4460}
.ft span:first-child{display:flex;align-items:center;gap:9px;font:500 10px Mo;letter-spacing:.16em;color:#8a0f43}.ft img{height:20px}
.b{flex:1;min-height:0;margin-top:20px;display:flex;flex-direction:column;gap:16px}
.g{display:grid;grid-template-columns:1fr 1fr;gap:18px}.col{display:flex;flex-direction:column;gap:16px;min-height:0}
.c{background:#fff;border:1.5px solid #35102c;border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
.c>header{background:#35102c;color:#fff;padding:13px 17px}.c>header h3{font-size:21px}.c>header p{font-size:13px;color:#f0cfdd;margin-top:2px}
.r{flex:1;display:grid;grid-template-columns:1fr auto;gap:2px 12px;padding:11px 17px;border-bottom:1px dashed #e9b9cb;align-content:center}.r:last-child{border:0}
.r b{font-size:14.5px;line-height:1.25}.r p{font-size:13px;line-height:1.38;color:#5d3853}.r .pr{grid-row:1/3;grid-column:2;text-align:right}
.pr{font:600 21px/1.1 Fr;color:#c2185b;white-space:nowrap}.pr small{display:block;font:500 12px Fi;color:#6a4460}
.ph{flex:1;min-height:0;border:1.5px solid #35102c;border-radius:12px;background-size:cover}
.n{background:#fde6ee;border:1.5px solid #c2185b;border-radius:12px;padding:17px 19px}.n h3{font-size:21px;margin-bottom:5px}
.dk{background:#35102c;color:#fbe9f1;border-radius:14px;padding:26px 28px}.dk h2,.dk h3{color:#fff}.dk em{color:#ff9fc2}.dk .k{color:#f7c9da}
ul{list-style:none}li{position:relative;padding:7px 0 7px 20px;border-bottom:1px dashed #e9b9cb;font-size:13.5px;line-height:1.35}li:last-child{border:0}li:before{content:"✓";position:absolute;left:0;color:#c2185b;font-weight:700}
.dk li,.top li{border-color:#6d4560}.dk li:before,.top li:before{color:#ff9fc2}
.pl{display:grid;grid-template-columns:repeat(3,1fr);border:1.5px solid #35102c;border-radius:14px;overflow:hidden;background:#fff}.pl>div{padding:20px 18px}.top{background:#35102c;color:#fbe9f1}
.tg{display:inline-block;font:600 11.5px Fi;padding:4px 9px;border-radius:5px;background:#fde6ee;color:#8a0f43;margin-bottom:10px}.top .tg{background:#c2185b;color:#fff}
.pl h3{font-size:23px;min-height:1.1em}.pl .fo{font-size:13.5px;margin:6px 0 10px;color:#6a4460;min-height:78px}.top .fo{color:#f0cfdd!important}
.tight .pl>div{padding:16px 16px 12px}.tight li{padding:5.5px 0 5.5px 18px;font-size:13px}.tight .pl .fo{font-size:13px;min-height:76px}.tight .big{font-size:31px}
.pl,.c{flex-shrink:0}.big{font:600 34px/1 Fr;margin-bottom:10px;white-space:nowrap}.big small{font:500 13px Fi}
table{width:100%;border-collapse:collapse;background:#fff;font-size:13.5px}td,th{padding:8.5px 13px;border-bottom:1px solid #efd9e2;text-align:center}td:first-child,th:first-child{text-align:left}td+td{color:#b01150;font-weight:600}th{background:#f7c9da;font:600 15px Fr;border-bottom:1.5px solid #35102c}table{border:1px solid #ecc8d6}
"""
def ft(n, t=''): return f'<div class="ft"><span><img src="{PUB}/msm.png">MAY SOCIAL MEDIA</span><span>{t}</span><span>{n:02d}</span></div>'
def page(n, k, h, l, body, t='Precios sin IVA'):
    return f'<section class="p"><div class="k">{k}</div><h1>{h}</h1>' + (f'<p class="l">{l}</p>' if l else '') + f'<div class="b">{body}</div>{ft(n,t)}</section>'
def row(i, d=False):
    return f'<div class="r"><b>{i[0]}</b><p>{i[3]}</p><div class="pr">{"<small>desde</small>" if d else ""}{eur(i[1])}{f"<small>{i[2]}</small>" if i[2] else ""}</div></div>'
def card(name, sub=None, fl=''):
    c = C[name]; d = c.get('consult', False)
    return f'<div class="c" style="{fl}"><header><h3>{name}</h3><p>{sub or c["text"]}</p></header>' + ''.join(row(i, d) for i in c['items']) + '</div>'
li = lambda a: '<ul>' + ''.join(f'<li>{x}</li>' for x in a) + '</ul>'
def plans(ps, tags): return '<div class="pl">' + ''.join(f'<div class="{"top" if p.get("top") else ""}"><span class="tg">{t}</span><h3>{p["name"]}</h3><p class="fo">{p["for"]}</p><div class="big">{"<small>desde </small>" if p.get("from") else ""}{eur(p["price"])}<small>/mes</small></div>{li(p["items"])}</div>' for p, t in zip(ps, tags)) + '</div>'
def table(h, rows): return '<table><tr>' + ''.join(f'<th>{x}</th>' for x in h) + '</tr>' + ''.join('<tr>' + ''.join(f'<td>{x}</td>' for x in r) + '</tr>' for r in rows) + '</table>'

def cover():
    xs = [95, 236, 377, 518, 659]; hs = [95, 165, 250, 350, 465]; base = 560
    cols = ['#f3b4ca', '#ec8fb2', '#e46a97', '#c2185b', '#8a0f43']
    lab = [('V', 'Más alcance'), ('O', 'Más contactos'), ('I', 'Más imagen'), ('C', 'Más ventas'), ('E', 'Más presencia')]
    s = ''.join(f'<rect x="{x-50}" y="{base-h}" width="100" height="{h}" rx="8" fill="{c}"/>' for x, h, c in zip(xs, hs, cols))
    pts = [(x, base-h-24) for x, h in zip(xs, hs)]
    s += '<polyline points="' + ' '.join(f'{x},{y}' for x, y in pts) + '" fill="none" stroke="#35102c" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>'
    for (x, y), (a, t) in zip(pts, lab):
        s += f'<circle cx="{x}" cy="{y}" r="7" fill="#fff" stroke="#35102c" stroke-width="4"/><text x="{x+6}" y="{y-41}" text-anchor="end" font-family="Fr" font-weight="700" font-size="32" fill="#c2185b">{a}</text><text x="{x+6}" y="{y-20}" text-anchor="end" font-family="Fi" font-weight="700" font-size="15" fill="#35102c">{t}</text>'
    s += f'<path d="M30 {base}H724" stroke="#35102c" stroke-width="3"/>'
    cap = 'font:500 11px Mo;letter-spacing:.15em;color:#8a0f43'
    return f'''<section class="p" style="background:linear-gradient(160deg,#f9d3e0,#fdeaf1 55%,#f6c3d5);padding:46px 52px"><div style="display:flex;justify-content:space-between;{cap}"><span>CATÁLOGO DE SERVICIOS</span><span>MARKETING · REPRESENTACIÓN · VENTAS</span></div>
<img src="{PUB}/logo.png" style="width:235px;margin:44px 0 34px"><h1 style="font-size:60px;line-height:1.04">Más <em>alcance</em>,<br>más clientes,<br><em style="font-style:normal;font-weight:700;word-spacing:.14em">MÁS VENTAS</em></h1>
<p style="font-size:17px;max-width:400px;margin-top:18px">Mucho más que redes sociales: estrategia, SEO en Google, vídeo con portavoz, eventos y área comercial con el <b>Método VOICE</b>.</p>
<svg viewBox="0 0 754 565" style="position:absolute;left:20px;width:754px;bottom:118px">{s}</svg>
<div style="position:absolute;left:52px;right:52px;bottom:36px;border-top:1.5px solid #35102c;padding-top:14px;display:flex;justify-content:space-between;align-items:end"><div><div style="{cap};font-size:10px">REDES · SEO · PORTAVOZ · EVENTOS · VENTAS</div><div style="font-size:13.5px;margin-top:5px">Sin permanencia · Online, Guadalajara, Madrid y toda España</div></div><h2 style="font-size:42px"><em>2027</em></h2></div></section>'''

def about(n):
    pt = [('Hablas siempre conmigo', 'Llevo tu estrategia y reviso cada acción. Si un proyecto necesita a alguien más, te lo digo antes, en la propuesta.'), ('Todo en un mismo sitio', 'Redes, vídeo, SEO en Google, anuncios, eventos y ventas: 12 áreas y 47 servicios.'), ('Informes que se entienden', 'Cada mes ves qué se ha hecho, qué ha funcionado y qué cambio para el siguiente.'), ('Online y en persona', 'Trabajo con toda España, y voy a tu negocio en Guadalajara y Madrid. Más lejos, con presupuesto.')]
    st = [('Hablamos', 'Llamada gratis de 30 minutos para conocer tu negocio y ver qué te encaja.'), ('Propuesta', 'En 48 horas tienes objetivos, acciones concretas y precio cerrado.'), ('Arranque', 'Preparo estrategia, calendario y guiones. Nada sale sin tu visto bueno.'), ('Mejora', 'Cada mes reviso los resultados contigo y ajusto el plan.')]
    return f'''<section class="p"><div style="display:grid;grid-template-columns:236px 1fr;gap:38px;align-items:center"><div style="height:300px;border-radius:118px 118px 12px 12px;border:1.5px solid #35102c;box-shadow:9px 9px 0 #c2185b;background:url({IMG}/retrato.jpg) 50% 30%/cover"></div><div><div class="k">Sobre mí</div><h1 style="font-size:46px">Hola, soy <em>May</em></h1><p class="l" style="font-size:16px">Soy Técnica Superior en Marketing y Publicidad y dirijo <b>May Social Media</b>. Antes llevé las redes y el marketing de varias marcas.</p><p class="l" style="font-size:16px">Trabajo con pocos negocios a la vez para implicarme de verdad: puedo llevar solo tus redes o encargarme de tu marketing, tu imagen, tus eventos y tus ventas con el <b>Método VOICE</b>.</p></div></div>
<div class="g" style="margin:44px 0 36px;gap:26px 36px">{''.join(f'<div style="border-top:2px solid #c2185b;padding-top:11px"><h3 style="font-size:20px;margin-bottom:4px">{a}</h3><p style="color:#5d3853;font-size:14.5px">{b}</p></div>' for a,b in pt)}</div>
<div class="dk" style="flex:1;display:flex;flex-direction:column;justify-content:center"><div class="k">Cómo trabajo</div><h2 style="font-size:30px">De tu primer mensaje <em>a ver resultados</em></h2><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:24px">{''.join(f'<div><div style="font:600 34px/1 Fr;color:#ff9fc2">{i+1}</div><h3 style="font-size:19px;margin:8px 0 5px">{a}</h3><p style="font-size:13.5px;color:#f0cfdd">{b}</p></div>' for i,(a,b) in enumerate(st))}</div></div>{ft(n,'Respondo en menos de 24 horas')}</section>'''

def planes(n):
    return page(n, 'Planes mensuales de redes', 'Constancia cada mes, <em>sin permanencia</em>', 'Elige un plan y olvídate de pensar qué publicar. Puedes cambiar, ampliar o pausar cuando quieras.',
     plans(D['plans'], ['Para empezar', 'El que te recomiendo', 'Todo en marcha']) + '<div style="margin:auto 0">' + table(['Comparativa', 'Esencial', 'Crecimiento', 'Marketing 360'], [['Redes sociales', 1, 2, 3], ['Publicaciones al mes, con diseño', 8, 12, 16], ['De ellas, reels editados', '—', 4, 6], ['Stories semanales', '—', '✓', '✓'], ['Comentarios y mensajes', 'Comentarios', '✓', '✓'], ['Informe de métricas', 'Sencillo', 'Con propuestas', 'Con reunión'], ['Newsletter y anuncios en Meta', '—', '—', '✓'], ['Plan trimestral y acción especial', '—', '—', '✓']]) + '</div>', 'Precios sin IVA · Sin permanencia')
OFFER = '<div style="background:#c2185b;color:#fff;border-radius:12px;padding:22px 26px;display:flex;gap:26px;align-items:center"><div style="font:italic 700 56px/1 Fr;white-space:nowrap">-20 %</div><div><h3 style="font-size:24px">El primer mes</h3><p style="font-size:15px;margin-top:4px">En los planes mensuales de redes, para los 5 primeros negocios que contraten. Hasta el 31 de enero de 2027.</p></div></div>'
def packs(n):
    P = [(D['packs'][0], ['Auditoría completa de tus redes', 'Estrategia de contenidos a medida', 'Bio y perfil optimizados', '10 plantillas editables de diseño', 'Calendario del primer mes'], 'Para lanzarte o empezar de cero con criterio.', '<p style="font-size:14px;font-weight:600;margin:4px 0 8px">Por separado: 299 €. Te ahorras 100 €.</p>'), (D['packs'][1], ['Plan de comunicación de lanzamiento', '6 piezas de diseño con tu identidad', '3 reels editados', 'Campaña de anuncios de 2 semanas (inversión aparte)', 'Sorteo o acción de lanzamiento'], 'Para abrir un negocio o sacar un producto nuevo.', '<p style="font-size:14px;font-weight:600;margin:4px 0 8px">Todo el lanzamiento en un solo precio.</p>')]
    q = [('Publicas cuando te acuerdas y quieres constancia', 'Plan Esencial', '149 €/mes'), ('Ya publicas, pero no llegas a gente nueva', 'Plan Crecimiento', '299 €/mes'), ('Tienes el perfil descuidado o empiezas de cero', 'Pack Arranque', '199 €'), ('Abres un negocio o sacas un producto', 'Pack Lanzamiento', '390 €'), ('No te encuentran al buscar en Google', 'Ficha de Google optimizada', '50 €')]
    return page(n, 'Packs de pago único', 'Para empezar <em>con buen pie</em>', 'Precio cerrado y sin cuota mensual, para lanzar tu negocio o renovar tus perfiles.',
     '<div class="g">' + ''.join(f'<div style="background:#f9d7e3;border:1.5px solid #35102c;border-radius:12px;box-shadow:7px 7px 0 #35102c;padding:22px 24px"><h3 style="font-size:25px">{p["name"]}</h3><div class="pr" style="font-size:38px;margin-top:6px">{eur(p["price"])}</div>{x}{li(i)}<p style="font-size:14px;color:#5d3853;margin-top:8px">{t}</p></div>' for p, i, t, x in P) + '</div><div style="height:4px"></div>' + OFFER +
     '<div class="c" style="flex:1"><header><h3>¿Por dónde empiezas?</h3><p>Busca tu caso. Si dudas, lo vemos en la llamada gratis.</p></header>' + ''.join(f'<div class="r" style="grid-template-columns:1fr 190px 90px;align-items:center"><span style="font-size:14.5px">{a}</span><b>{b}</b><b style="color:#c2185b;text-align:right">{c}</b></div>' for a, b, c in q) + '</div>')
def contact(n):
    cs = [('WhatsApp y teléfono', '636 09 56 22'), ('Web', 'maysocialmedia.es')]
    return f'''<section class="p" style="background:#35102c;color:#fbe9f1;padding:64px 58px"><img src="{PUB}/logo.png" style="width:230px;filter:brightness(0) invert(1)"><div style="margin:auto 0"><div class="k" style="color:#f7c9da">Contacto</div><h1 style="font-size:66px;color:#fff">Cuéntame <em style="color:#ff9fc2">tu proyecto</em></h1><p style="font-size:18px;max-width:540px;margin-top:18px;color:#f0cfdd">Te respondo en menos de 24 horas. La primera llamada, de 30 minutos, es gratis y sin compromiso.</p>
<div style="display:grid;grid-template-columns:1fr 250px;gap:44px;margin-top:56px;align-items:center"><div>{''.join(f'<div style="border-bottom:1px solid #7a5570;padding:16px 0"><div style="font-size:14px;color:#f0cfdd">{a}</div><div style="font:500 33px/1.25 Fr;color:#fff">{b}</div></div>' for a,b in cs)}</div><div style="background:#f9d7e3;border-radius:12px;padding:18px;text-align:center;color:#35102c"><div style="background:#fff;padding:16px;border-radius:6px"><style>.q svg{{width:100%;height:auto;display:block}}</style><div class="q">{QR}</div></div><b style="display:block;margin-top:11px;font-size:15px">Escanea y escríbeme<br>por WhatsApp</b></div></div></div>
<p style="border-top:1px solid #7a5570;padding-top:14px;font-size:13.5px;color:#f0cfdd;display:flex;justify-content:space-between"><span>Sin permanencia · Propuesta en 48 h · Toda España · Precios sin IVA</span><span>{n:02d}</span></p></section>'''

ph = lambda f, pos: f'<div class="ph" style="background-image:url({IMG}/{f});background-position:{pos}"></div>'
V = D['voicePlans']
full = [cover(), about(2),
 page(3, 'Servicios sueltos · Redes y contenido', 'Contrata solo <em>lo que necesitas</em>', 'Precios claros para cubrir justo lo que tu negocio necesita hoy.', '<div class="g" style="flex:1;min-height:0"><div class="col">' + card('Estrategia', fl='flex:1') + card('Vídeo y reels', fl='flex:1') + '</div><div class="col">' + card('Gestión de redes') + '<div class="n"><h3>Combina y ahorra</h3><p>Si sumas varios servicios o los añades a un plan mensual, te preparo un precio conjunto más ajustado.</p></div>' + ph('estrategia.jpg', '60% 30%') + '</div></div>'),
 page(4, 'Servicios sueltos · Diseño, email, anuncios y eventos', 'Que te vean y <em>que te recuerden</em>', 'Imagen de marca, newsletter, anuncios en Meta y Google y eventos.', '<div class="g" style="flex:1;min-height:0;grid-template-rows:auto auto">' + ''.join(card(x) for x in ['Diseño gráfico', 'Email y newsletter', 'Publicidad y presencia local', 'Eventos y acciones']) + '</div>', 'Precios sin IVA · Inversión en anuncios aparte'),
 planes(5), packs(6),
 page(7, 'Servicios a medida · 1 de 3', 'SEO en Google <em>e imagen portavoz</em>', 'Aquí cada empresa parte de un punto distinto. Ves el precio de partida y lo cierro contigo tras una llamada gratis.', '<div class="g" style="flex:1;min-height:0"><div class="col">' + card('SEO y web', 'Que te encuentren en Google y te contacten.', 'flex:1') + '<div class="n"><h3>Lo que debes saber del SEO</h3><p>Posicionar en Google lleva meses y nadie puede garantizarte un puesto. Cada mes te enseño qué búsquedas suben y qué hago después.</p></div></div><div class="col">' + card('Imagen y portavoz', 'Doy la cara por tu marca en vídeo.') + ph('edicion-video.jpg', '50% 40%') + '</div></div>', 'Precios de partida, sin IVA'),
 page(8, 'Servicios a medida · 2 de 3', 'Representación <em>y consultoría</em>', 'Llevo tu marca a ferias y eventos, y te ayudo a vender mejor desde dentro.', card('Representación y RR. PP.', 'Tu marca presente donde se hacen los negocios.', 'flex:5') + card('Consultoría y formación', 'Estrategia y formación práctica para tu negocio.', 'flex:3'), 'Precios de partida, sin IVA · Desplazamientos fuera de Guadalajara y Madrid aparte'),
 page(9, 'Servicios a medida · 3 de 3', 'Que ningún cliente <em>se te escape</em>', 'Para que ningún contacto se quede sin respuesta ni ningún presupuesto sin seguimiento.', card('Comercial y ventas', 'Convierto el interés en clientes.', 'flex:1') + '<div class="dk"><div class="k">¿Lo quieres todo junto?</div><h2 style="font-size:30px">Descubre el <em>Método VOICE</em></h2><p style="margin:10px 0 8px;font-size:15px">Si cada mes necesitas marketing, SEO, portavoz, eventos y ventas, un plan te sale mejor que contratarlo por separado.</p>' + li(['Dirección de Marketing, sin área comercial: 1.190 €/mes', 'Método VOICE Completo, con representación y área comercial: 1.990 €/mes']) + '<p style="font-weight:700;margin-top:10px">Pasa la página para verlo →</p></div>', 'Precios de partida, sin IVA'),
 page(10, 'Mi método de trabajo', '<em>Método VOICE</em>: el área de marketing y ventas que te falta', 'Para pymes que quieren crecer y no tienen a nadie que se ocupe de esto.',
  '<div class="c" style="flex:1">' + ''.join(f'<div class="r" style="grid-template-columns:58px 1fr;padding:13px 20px;align-items:center"><div style="font:700 46px/1 Fr;color:#c2185b">{a}</div><div><b style="font-size:17px">{t}</b><p style="font-size:14px">{x}</p></div></div>' for a, t, x in [('V', 'Visibilidad', 'Redes sociales, SEO, Google Maps y anuncios en Meta y Google para que te encuentren.'), ('O', 'Outreach: captación activa', 'Atención de WhatsApp y llamadas, prospección a empresas, filtrado de contactos y agenda de citas.'), ('I', 'Imagen y portavoz', 'Doy la cara por tu marca en vídeos promocionales y corporativos, con guion propio.'), ('C', 'Conversión: ventas y cierre', 'Visitas y reuniones comerciales, seguimiento de presupuestos y CRM.'), ('E', 'Eventos y relaciones públicas', 'Represento a tu empresa en ferias, ponencias, networking y acuerdos locales.')]) + '</div>'
  '<div style="margin-top:14px"><div class="k">Por qué te compensa</div><h2 style="font-size:28px">Te cuesta menos que un empleado <em>y cubres más áreas</em></h2></div><div class="g"><div class="c" style="padding:22px 24px"><h3 style="font-size:21px">Contratar a una persona</h3><div class="pr" style="font-size:29px;margin:8px 0 2px">2.000 – 2.400 €</div><p style="font-size:13px;color:#6a4460;margin-bottom:8px">/mes, coste aproximado con Seguridad Social y pagas</p><ul class="x">' + ''.join(f'<li>{x}</li>' for x in ['Vacaciones y posibles bajas', 'Meses de selección y formación', 'Es difícil que una persona domine redes, vídeo, SEO, eventos y ventas']) + '</ul></div><div class="dk" style="padding:22px 24px;border-radius:12px"><h3 style="font-size:21px">Método VOICE Completo</h3><div class="pr" style="font-size:29px;color:#ff9fc2;margin:8px 0 2px">1.990 €</div><p style="font-size:13px;color:#f0cfdd;margin-bottom:8px">/mes, sin permanencia</p>' + li(['Marketing, representación y ventas con un mismo plan', 'Sin selección, altas ni formación', 'Amplías o reduces según tu momento']) + '</div></div><style>.x li:before{content:"×"}</style>'),
 page(11, 'Planes Método VOICE · Plazas limitadas', 'Tu marketing y tus ventas, <em>llave en mano</em>', 'Tres niveles de implicación. Antes de empezar hablamos, para ver si te encaja y si tengo disponibilidad.', '<div class="tight">' + plans(V, [v['badge'] for v in V]) + '</div>' + '<div style="margin:auto 0">' + table(['Qué incluye', 'Dirección', 'VOICE Completo', 'Representante'], [['Redes, reels, newsletter y Meta Ads', '✓', '✓', '✓'], ['SEO mensual y Google Ads', '✓', '✓', '✓'], ['Vídeos como portavoz', '2–4 al mes', '2–4 al mes', 'A medida'], ['Representación en eventos y ferias', 'Opcional', '1–2 al mes', 'Agenda completa'], ['Área comercial: contactos, citas y CRM', '—', '✓', 'Intensiva'], ['Reunión de dirección conmigo', 'Quincenal', 'Quincenal', 'Semanal']]) + '</div>', 'Precios sin IVA · Inversión en anuncios aparte'),
 contact(12)]
pick = lambda c, *n: [C[c]['items'][i] for i in n]
sc = lambda h, s, its: f'<div class="c"><header><h3>{h}</h3><p>{s}</p></header>' + ''.join(row(i) for i in its) + '</div>'
short = [cover(), planes(2),
 page(3, 'Servicios sueltos', 'Contrata solo <em>lo que necesitas</em>', 'Estos son los más prácticos para empezar. El catálogo completo está en maysocialmedia.es.', '<div class="g" style="flex:1;grid-template-rows:1fr 1fr">' + sc('Vídeo y reels', 'El formato que más alcance da.', pick('Vídeo y reels', 0, 1, 2)) + sc('Que te encuentren', 'En Google, Instagram y Facebook.', pick('Publicidad y presencia local', 0, 1, 2)) + sc('Diseño', 'Que tu marca se reconozca.', pick('Diseño gráfico', 0, 1, 2)) + sc('Para empezar bien', 'Pago único.', pick('Estrategia', 0, 1) + [['Pack Arranque', 199, '', 'Auditoría, estrategia, perfil optimizado, 10 plantillas y calendario del primer mes.']]) + '</div>' + OFFER), contact(4)]

doc = lambda ps, t: f'<!doctype html><html lang="es"><meta charset="utf-8"><title>{t}</title><style>{CSS}</style><body>' + ''.join(ps) + '</body></html>'
with sync_playwright() as pw:
    br = pw.chromium.launch(); out = R/'public/cat'
    pg = br.new_page(viewport={'width': 794, 'height': 1123}, device_scale_factor=1157/794)
    for ps, t, pdf in [(short, 'Catálogo breve — May Social Media', R/'catalogo/version-corta.pdf'), (full, 'Catálogo 2027 — May Social Media', out/'catalogo-may-social-media.pdf')]:
        tmp = R/'catalogo/.tmp.html'; tmp.write_text(doc(ps, t)); pg.goto(tmp.as_uri()); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(500)
        bad = pg.evaluate('''()=>[...document.querySelectorAll('.p')].flatMap((p,i)=>{const f=p.querySelector('.ft'),lim=f?f.getBoundingClientRect().top:p.getBoundingClientRect().bottom;return [...p.querySelectorAll('*')].filter(e=>!e.closest('.ft')&&!e.closest('svg')).filter(e=>{const r=e.getBoundingClientRect();return r.bottom>lim+1||r.right>p.getBoundingClientRect().right-40||(e.matches('.c,.ph,.dk,.pl,.pl>div')&&e.scrollHeight>e.clientHeight+2)||(e.matches('.ph')&&r.height<150)}).map(e=>(i+1)+' '+e.tagName+'.'+e.className+' '+e.textContent.slice(0,40))})''')
        print(t, 'DESBORDES:', bad); pg.pdf(path=str(pdf), width='794px', height='1123px', print_background=True)
    for i, e in enumerate(pg.query_selector_all('.p')): e.screenshot(path=str(out/f'p-{i+1}.jpg'), type='jpeg', quality=86)
    tmp.unlink(); br.close()
