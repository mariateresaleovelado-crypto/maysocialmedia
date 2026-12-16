// Páginas SEO independientes (Guadalajara, Madrid y Guías de marketing)
// Renderizadas en el borde por el Cloudflare Worker usando los precios reales de shared/catalog.json.
import catalog from '../shared/catalog.json' with { type: 'json' };

const SITE_URL = 'https://maysocialmedia.es';
const WA_BASE = 'https://wa.me/34636095622';

const planById = id => catalog.plans.find(p => p.id === id);
const pEsencial = planById('p-esencial');
const pCrece = planById('p-crece');
const p360 = planById('p-360');

const SHARED_CSS = `
:root{color-scheme:light dark;--bg:light-dark(#fff7fa,#190b15);--ink:light-dark(#35102c,#fbe9f1);--soft:light-dark(#7b5470,#cfaec1);--pink:light-dark(#f7c9da,#4a1d3b);--pk2:light-dark(#fde6ee,#26101f);--acc:light-dark(#c2185b,#ff86b2);--card:light-dark(#fff,#21101b);--line:light-dark(#ecc8d6,#46223c);--deep:light-dark(#35102c,#5c2149)}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:16.5px/1.65 Figtree,system-ui,sans-serif;overflow-x:clip}
a{color:inherit}
img{max-width:100%;height:auto;display:block}
h1,h2,h3{font-family:Fraunces,Georgia,serif;font-weight:400;line-height:1.08;margin:0 0 .4em;letter-spacing:-.02em;font-variation-settings:"opsz" 144}
h1{font-size:clamp(36px,5.2vw,68px)}
h2{font-size:clamp(28px,3.6vw,44px)}
h3{font-size:clamp(20px,2vw,26px)}
em{font-style:italic;color:var(--acc)}
.wrap{max-width:1180px;margin:0 auto;padding:0 clamp(18px,3.2vw,48px)}
.topnav{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.topnav .wrap{display:flex;align-items:center;gap:22px;height:66px}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;white-space:nowrap}
.logo img{height:34px;width:auto}
.sm{transform:translateY(4px);font:500 9px/1.35 Montserrat,sans-serif;letter-spacing:.26em;text-transform:uppercase;color:light-dark(#8e1449,#f7c9da)}
.links{display:flex;gap:22px;margin-left:auto;align-items:center}
.links a{text-decoration:none;font-weight:500;font-size:15.5px;position:relative}
.links a:hover{color:var(--acc)}
.links a[aria-current="page"]{color:var(--acc);font-weight:600}
.burger{display:none;margin-left:auto;width:42px;height:42px;border:1.5px solid var(--ink);border-radius:8px;background:var(--card);flex-direction:column;justify-content:center;align-items:center;gap:5px;cursor:pointer;flex:none}
.burger i{display:block;width:19px;height:2px;background:var(--ink)}
.kick{display:inline-flex;align-items:center;gap:10px;font-weight:700;font-size:13.5px;letter-spacing:.04em;color:var(--acc);margin-bottom:14px}
.kick::before{content:"";width:24px;height:2px;background:currentColor}
.crumb{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13.5px;color:var(--soft);margin-bottom:18px}
.crumb a{text-decoration:none}
.crumb a:hover{color:var(--acc);text-decoration:underline}
.hero{background:var(--pink);padding:clamp(40px,5vw,76px) 0;border-bottom:1.5px solid var(--ink)}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(260px,360px);gap:clamp(28px,4vw,56px);align-items:center}
.hero-img{border:1.5px solid var(--ink);border-radius:16px;box-shadow:8px 8px 0 var(--acc);width:100%;aspect-ratio:3/4;object-fit:cover;background:var(--card)}
.lead{font-size:clamp(17.5px,1.4vw,21px);color:var(--soft);max-width:60ch;margin:0 0 24px;line-height:1.55}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:8px;border:1.5px solid var(--ink);background:var(--ink);color:var(--bg);font:600 15.5px Figtree,sans-serif;text-decoration:none;cursor:pointer;transition:transform .16s,box-shadow .16s}
.btn:hover{transform:translate(-2px,-2px);box-shadow:4px 4px 0 var(--acc)}
.btn.gh{background:var(--card);color:var(--ink)}
.pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.pills span{padding:6px 13px;border-radius:99px;background:var(--card);border:1.5px solid var(--ink);font-size:13.5px;font-weight:600}
section{padding:clamp(44px,5vw,76px) 0}
section.alt{background:var(--pk2);border-block:1px solid var(--line)}
.grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:28px}
.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:28px}
.card{background:var(--card);border:1.5px solid var(--ink);border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:10px;box-shadow:6px 6px 0 var(--pink)}
.card.top{background:light-dark(#35102c,#4a1d3b);color:#fbe9f1;box-shadow:6px 6px 0 var(--acc)}
.card.top p,.card.top li,.card.top small{color:#e8c9d8}
.card.top h3,.card.top .price{color:#fff}
.card.top .btn{background:var(--pink);color:#35102c;border-color:var(--pink)}
.tag{display:inline-block;align-self:flex-start;padding:4px 10px;border-radius:99px;background:var(--acc);color:#fff;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.price{font:600 38px/1 Fraunces,Georgia,serif;margin:6px 0}
.price small{font:500 14px Figtree,sans-serif;opacity:.8}
.card ul{margin:8px 0 14px;padding:0;list-style:none;display:grid;gap:8px;font-size:15px}
.card li{display:flex;gap:8px;align-items:flex-start}
.card li::before{content:"✓";color:var(--acc);font-weight:700;flex:none}
.card.top li::before{color:#ff9fc2}
.card .btn{margin-top:auto}
.prose{max-width:760px}
.prose h2{margin-top:1.6em}
.prose h3{margin-top:1.3em}
.prose p{margin:0 0 1em;color:var(--ink)}
.prose ul,.prose ol{margin:0 0 1.2em;padding-left:22px;display:grid;gap:8px}
.callout{background:var(--card);border:1.5px solid var(--ink);border-left:5px solid var(--acc);border-radius:12px;padding:18px 22px;margin:24px 0}
.callout b{display:block;margin-bottom:4px;color:var(--acc)}
.faq{display:grid;gap:12px;margin-top:24px;max-width:860px}
.faq details{background:var(--card);border:1.5px solid var(--line);border-radius:12px;padding:16px 20px}
.faq summary{cursor:pointer;font-weight:600;font-size:17px;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-size:22px;color:var(--acc);font-weight:400;flex:none}
.faq details[open] summary::after{content:"−"}
.faq p{margin:12px 0 0;color:var(--soft)}
.ctabox{background:var(--deep);color:#fbe9f1;border-radius:20px;padding:clamp(28px,4vw,48px);border:1.5px solid var(--ink);box-shadow:8px 8px 0 var(--acc);display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:center}
.ctabox p{color:#e8c9d8;margin:0;max-width:56ch}
.ctabox h2{color:#fff;margin-bottom:10px}
.ctabox .btn{background:var(--pink);color:#35102c;border-color:var(--pink)}
.gcard{text-decoration:none;transition:transform .2s,box-shadow .2s}
.gcard:hover{transform:translate(-3px,-3px);box-shadow:8px 8px 0 var(--acc)}
.gcard .meta{font-size:13px;font-weight:700;color:var(--acc);text-transform:uppercase;letter-spacing:.06em}
.gcard .go{margin-top:auto;font-weight:700;color:var(--acc);padding-top:8px}
.bfilter{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px}
.bfilter button{padding:9px 16px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:600 14px Figtree,sans-serif;cursor:pointer;transition:background .16s,border-color .16s,color .16s,transform .16s}
.bfilter button:hover{border-color:var(--ink);transform:translateY(-1px)}
.bfilter button[aria-pressed="true"]{background:var(--deep);border-color:var(--deep);color:#fff;box-shadow:3px 3px 0 var(--acc)}
.gcard[hidden]{display:none}
footer{background:light-dark(#fff,#21101b);color:var(--ink);border-top:1.5px solid var(--line);padding:40px 0}
.fgrid{display:flex;flex-wrap:wrap;gap:20px 36px;align-items:center;justify-content:space-between}
.flinks{display:flex;flex-wrap:wrap;gap:14px 20px;font-size:14.5px}
.flinks a{text-decoration:none;color:var(--soft)}
.flinks a:hover{color:var(--acc);text-decoration:underline}
@media(max-width:900px){
  .hero-grid,.grid3,.grid2,.ctabox{grid-template-columns:minmax(0,1fr)}
  .hero-img{max-width:340px}
}
@media(max-width:820px){
  .burger{display:flex}
  .links{display:none;position:absolute;left:0;right:0;top:66px;background:var(--bg);border-bottom:1.5px solid var(--ink);padding:16px 20px;flex-direction:column;align-items:flex-start;gap:14px}
  .links.open{display:flex}
}
@media(max-width:400px){
  .topnav .wrap{gap:10px;padding:0 14px}
  .logo img{height:28px}
  .sm{font-size:8px;letter-spacing:.16em}
  .btn{width:100%}
}
`;

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function waLink(text) {
  return `${WA_BASE}?text=${encodeURIComponent(text)}`;
}

function renderPlanCards() {
  return `<div class="grid3">${catalog.plans.map(p => `
    <article class="card${p.top ? ' top' : ''}">
      ${p.top ? '<span class="tag">El más elegido</span>' : ''}
      <h3>Plan ${esc(p.name)}</h3>
      <p style="margin:0">${esc(p.for)}</p>
      <div class="price">${p.price} €<small>${esc(p.per)}</small></div>
      <ul>${p.items.map(it => `<li>${esc(it)}</li>`).join('')}</ul>
      <a class="btn" href="/planes">Ver detalles y comparativa →</a>
    </article>`).join('')}</div>`;
}

function renderLayout({ path, title, description, image = `${SITE_URL}/cat/p-1.jpg`, navCurrent = '', jsonLd, body }) {
  const canonical = `${SITE_URL}${path}`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="light dark">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="${path.startsWith('/blog/') ? 'article' : 'website'}">
<meta property="og:site_name" content="May Social Media">
<meta property="og:locale" content="es_ES">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${image}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${image}">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon.png">
<link rel="apple-touch-icon" href="/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Figtree:wght@400;500;600;700&family=Montserrat:wght@500&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>${SHARED_CSS}</style>
</head>
<body>
<nav class="topnav"><div class="wrap">
  <a class="logo" href="/" aria-label="May Social Media, inicio"><img src="/msm.png" alt="May Social Media" height="34"><span class="sm">May<br>Social Media</span></a>
  <button class="burger" id="burger" type="button" aria-label="Abrir menú" aria-expanded="false"><i></i><i></i><i></i></button>
  <div class="links" id="links">
    <a href="/">Inicio</a>
    <a href="/servicios">Servicios</a>
    <a href="/planes">Planes</a>
    <a href="/como-trabajo">Cómo trabajo</a>
    <a href="/sobre-mi">Sobre mí</a>
    <a href="/blog"${navCurrent === 'blog' ? ' aria-current="page"' : ''}>Blog</a>
    <a href="/contacto">Hablemos</a>
  </div>
</div></nav>
<main>${body}</main>
<footer><div class="wrap fgrid">
  <a class="logo" href="/"><img src="/logo.png" alt="May Social Media" style="height:40px"></a>
  <div class="flinks" aria-label="Enlaces SEO y servicios en toda España">
    <a href="/gestion-redes-sociales-espana">Redes sociales (toda España)</a>
    <a href="/edicion-reels-empresas">Edición de reels</a>
    <a href="/blog">Blog</a>
    <a href="/redes-sociales-guadalajara">Guadalajara</a>
    <a href="/redes-sociales-madrid">Madrid</a>
    <a href="/servicios">Servicios y precios</a>
    <a href="/planes">Planes</a>
  </div>
</div></footer>
<script>
const b=document.getElementById('burger'),l=document.getElementById('links');
if(b&&l)b.addEventListener('click',()=>{const o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)});
</script>
</body>
</html>`;
}

function buildLocalPage({ slug, city, region, areas, title, description, h1Html, intro, localText, photo, photoAlt, faqs, waMsg }) {
  const path = `/${slug}`;
  const canonical = `${SITE_URL}${path}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#business`,
        name: 'May Social Media',
        alternateName: 'May Social',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.png`,
        image: `${SITE_URL}${photo}`,
        telephone: '+34636095622',
        email: 'hola@maysocialmedia.es',
        priceRange: '€€',
        areaServed: areas.map(name => ({ '@type': 'Place', name })),
        sameAs: ['https://www.instagram.com/maysocialmedia/']
      },
      {
        '@type': 'Service',
        name: `Gestión de redes sociales y marketing en ${city}`,
        serviceType: 'Gestión de redes sociales, community manager y grabación de reels',
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: { '@type': 'City', name: city },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'EUR',
          lowPrice: String(pEsencial.price),
          highPrice: String(p360.price)
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: `Redes sociales en ${city}`, item: canonical }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a }
        }))
      }
    ]
  };

  const body = `
<header class="hero"><div class="wrap hero-grid">
  <div>
    <nav class="crumb" aria-label="Ruta"><a href="/">Inicio</a> <span>/</span> <span>Redes sociales en ${esc(city)}</span></nav>
    <div class="kick">Marketing y redes sociales en ${esc(city)}</div>
    <h1>${h1Html}</h1>
    <p class="lead">${esc(intro)}</p>
    <div class="cta">
      <a class="btn" href="${waLink(waMsg)}" target="_blank" rel="noopener">Reservar llamada gratis (30 min) →</a>
      <a class="btn gh" href="/servicios">Ver todos los servicios y precios</a>
    </div>
    <div class="pills">
      <span>Sin permanencia</span>
      <span>Grabación en tu local</span>
      <span>Desde ${pEsencial.price} €/mes</span>
      <span>Trato directo con May</span>
    </div>
  </div>
  <img class="hero-img" src="${photo}" alt="${esc(photoAlt)}" width="768" height="1024">
</div></header>

<section><div class="wrap">
  <div class="kick">Qué hago por negocios en ${esc(city)}</div>
  <h2>Redes sociales pensadas para <em>atraer clientes de verdad</em></h2>
  <p class="lead">${esc(localText)}</p>
  <div class="grid3">
    <div class="card">
      <h3>Gestión de redes y estrategia</h3>
      <p>Calendario mensual, textos (copies), programación, stories y respuesta a comentarios y mensajes en Instagram, TikTok o Facebook. Nada se publica sin tu visto bueno.</p>
    </div>
    <div class="card">
      <h3>Grabación y edición de reels en ${esc(city)}</h3>
      <p>Voy a tu negocio media jornada (120 € con 4 reels editados) para grabar a tu equipo, tu local y tu producto sin poses artificiales, con subtítulos, música y portada.</p>
    </div>
    <div class="card">
      <h3>Presencia local y anuncios en Meta</h3>
      <p>Optimización de tu ficha de Google (50 €) para salir arriba en el mapa de ${esc(city)} y campañas en Instagram y Facebook (90 €/mes) segmentadas a clientes de tu zona.</p>
    </div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <div class="kick">Precios claros</div>
  <h2>Planes mensuales <em>sin permanencia</em></h2>
  <p class="lead">Elige el ritmo que necesita tu negocio en ${esc(city)} o combina servicios sueltos a medida. Precios sin IVA.</p>
  ${renderPlanCards()}
</div></section>

<section><div class="wrap">
  <div class="kick">Dudas frecuentes en ${esc(city)}</div>
  <h2>Preguntas antes de empezar</h2>
  <div class="faq">
    ${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
  </div>
</div></section>

<section><div class="wrap">
  <div class="ctabox">
    <div>
      <h2>¿Hablamos de tu negocio en ${esc(city)}?</h2>
      <p>Tenemos una primera llamada gratis de 30 minutos para ver tus redes, qué quieres conseguir y enviarte una propuesta con precio cerrado en 48 horas.</p>
    </div>
    <a class="btn" href="${waLink(waMsg)}" target="_blank" rel="noopener">Escribir a May por WhatsApp →</a>
  </div>
</div></section>`;

  return renderLayout({ path, title, description, image: `${SITE_URL}${photo}`, jsonLd, body });
}

const GUIDES = [
  {
    slug: 'cuanto-cuesta-gestionar-redes-sociales',
    tag: 'Precios y planes',
    readTime: '4 min de lectura',
    title: 'Cuánto cuesta gestionar las redes sociales de un negocio (guía clara de precios)',
    metaTitle: 'Cuánto cuesta gestionar las redes sociales de un negocio · May Social Media',
    description: 'Descubre cuánto cuesta contratar gestión de redes sociales o un community manager para tu negocio en España, qué incluye cada tarifa y cómo elegir sin tirar dinero.',
    image: '/img/tab-estrategia.jpg?v=3',
    excerpt: 'Qué incluye realmente llevar las redes de un negocio, rangos de precios reales en España y cómo saber si te compensa un plan mensual o servicios sueltos.',
    content: () => `
      <p>Una de las preguntas que más me hacen dueños de negocios locales y pymes es: <strong>«¿Cuánto cuesta que alguien me lleve las redes sociales bien hechas?»</strong>. Cuando buscas precios en internet suele pasar lo mismo: nadie publica tarifas claras o encuentras presupuestos que van desde 50 € hasta 2.000 € al mes sin explicar la diferencia.</p>

      <h2>Qué influye de verdad en el precio</h2>
      <p>No cuesta lo mismo publicar 8 fotos estáticas al mes que diseñar una estrategia, grabar vídeo en tu local, editar reels, responder mensajes y analizar métricas. Los cinco factores que marcan la tarifa son:</p>
      <ul>
        <li><strong>Número de redes sociales:</strong> llevar solo Instagram no requiere el mismo trabajo que adaptar contenido a Instagram, TikTok y Facebook.</li>
        <li><strong>Formato del contenido:</strong> los <strong>reels y vídeos editados</strong> con subtítulos y ritmo dan mucho más alcance, pero llevan más horas de guion, grabación y montaje.</li>
        <li><strong>Grabación presencial vs. material propio:</strong> si grabas tú el material y yo edito, el coste baja; si voy a grabar media jornada a tu negocio (en Guadalajara y Madrid), ahorras tiempo y mejoras la calidad visual.</li>
        <li><strong>Community management:</strong> responder comentarios y mensajes directos con el tono de tu marca convierte seguidores en citas o ventas.</li>
        <li><strong>Estrategia, anuncios y email:</strong> añadir campañas en Meta o newsletter mensual convierte tus redes en un sistema completo de captación.</li>
      </ul>

      <h2>Rangos de precios transparentes en May Social Media</h2>
      <p>Para que tengas una referencia real y sin sorpresas, estos son mis tres planes mensuales sin permanencia (precios sin IVA):</p>
      <ul>
        <li><strong>Plan ${esc(pEsencial.name)} (${pEsencial.price} €/mes):</strong> ${esc(pEsencial.for)} Incluye ${esc(pEsencial.items.join(', ').toLowerCase())}.</li>
        <li><strong>Plan ${esc(pCrece.name)} (${pCrece.price} €/mes):</strong> ${esc(pCrece.for)} Incluye ${esc(pCrece.items.join(', ').toLowerCase())}.</li>
        <li><strong>Plan ${esc(p360.name)} (${p360.price} €/mes):</strong> ${esc(p360.for)} Incluye ${esc(p360.items.join(', ').toLowerCase())}.</li>
      </ul>

      <div class="callout">
        <b>¿Y si todavía no quieres una cuota mensual?</b>
        Puedes empezar con servicios sueltos: una <strong>auditoría de redes sociales (49 €)</strong> para saber qué falla hoy, un <strong>pack de 4 reels editados (85 €)</strong> o el <strong>Pack Arranque (199 €)</strong> con estrategia, perfil optimizado y 10 plantillas editables para lanzar tu cuenta con orden.
      </div>

      <h2>Cómo saber qué opción te compensa</h2>
      <p>Si ahora mismo llevas semanas sin publicar por falta de tiempo, el <strong>Plan Esencial</strong> te devuelve presencia constante desde el primer mes. Si quieres crecer de verdad en tu zona y conseguir clientes nuevos, el vídeo manda: el <strong>Plan Crecimiento</strong> con reels semanales suele ser el punto dulce para comercios, clínicas, cafeterías, gimnasios y servicios locales.</p>
      <p>Y recuerda algo clave: <strong>desconfía de las permanencias largas</strong>. En redes recomiendo constancia mínima de 3 meses para medir bien resultados, pero debes quedarte porque ves trabajo serio y resultados, no por un contrato.</p>`
  },
  {
    slug: 'ideas-reels-negocios-locales',
    tag: 'Vídeo y reels',
    readTime: '4 min de lectura',
    title: 'Ideas de reels para negocios locales que funcionan (sin bailar ni hacer el ridículo)',
    metaTitle: 'Ideas de reels para negocios locales que funcionan · May Social Media',
    description: '7 formatos de reels fáciles y efectivos para comercios, restaurantes, clínicas, gimnasios y servicios locales. Atrae clientes en Instagram y TikTok sin bailes.',
    image: '/img/tab-video.jpg?v=3',
    excerpt: 'Siete formatos probados para que cafeterías, tiendas, gimnasios, clínicas y negocios de barrio ganen alcance real en Instagram y TikTok enseñando su trabajo.',
    content: () => `
      <p>Muchos dueños de negocios frenan con el vídeo porque piensan que hacer reels significa bailar delante del móvil o seguir tendencias absurdas. <strong>Nada más lejos de la realidad.</strong> Los vídeos que más clientes traen a un negocio local son los que enseñan cómo trabajas de verdad.</p>

      <h2>7 ideas de reels que funcionan en casi cualquier negocio</h2>
      <ol>
        <li><strong>El «antes y después» en 10 segundos:</strong> perfecto para talleres, lavaderos, peluquerías, clínicas estéticas, reformas o decoración. Empieza enseñando el resultado final durante 2 segundos para enganchar, y luego el proceso rápido.</li>
        <li><strong>Un día preparando tu apertura (detrás de cámaras):</strong> abrir la persiana, preparar el café, colocar el género en la frutería o montar el material en el gimnasio genera cercanía inmediata.</li>
        <li><strong>Responde la pregunta que te hacen todos los días:</strong> si tus clientes siempre dudan sobre precios, cuidados, tiempos o qué elegir, graba un vídeo de 25 segundos resolviéndolo con claridad.</li>
        <li><strong>Desmonta un mito de tu sector:</strong> «3 errores que arruinan…» o «Lo que nadie te cuenta antes de…». Posiciona tu marca como experta en segundos.</li>
        <li><strong>Presenta al equipo y tu historia:</strong> la gente compra a personas. Contar en 30 segundos quién está detrás del mostrador multiplica la confianza en negocios de barrio y servicios.</li>
        <li><strong>Detalle de producto en primer plano (ASMR o textura):</strong> planos cortos bien iluminados, cortes rápidos cada 1,5–2 segundos y un texto claro en pantalla explicando qué es y dónde encontrarte.</li>
        <li><strong>Prueba social real:</strong> un cliente satisfecho, un pedido saliendo o una reseña real convertida en vídeo corto explicando el caso.</li>
      </ol>

      <div class="callout">
        <b>Truco de edición que marca la diferencia</b>
        Más del 60 % de la gente ve reels sin sonido al principio. Usa siempre <strong>subtítulos claros en pantalla</strong>, un gancho visual en los primeros 2 segundos y menciona tu ciudad (por ejemplo, Guadalajara o Madrid) en el texto para que el algoritmo te muestre a gente de tu zona.
      </div>

      <h2>¿Sin tiempo para grabar o editar?</h2>
      <p>Si ya tienes clips en el móvil, edito cada reel suelto por <strong>25 €</strong> (o <strong>pack de 4 reels por 85 €</strong> con cortes, subtítulos, música y portada). Y si estás en <strong>Guadalajara o Madrid</strong>, voy media jornada a grabar a tu negocio y te entrego <strong>4 reels editados por 120 €</strong>.</p>`
  },
  {
    slug: 'optimizar-ficha-google-negocio',
    tag: 'Presencia local',
    readTime: '3 min de lectura',
    title: 'Cómo optimizar la ficha de Google de tu negocio para salir primero en el mapa',
    metaTitle: 'Cómo optimizar tu ficha de Google (Google Business Profile) · May Social Media',
    description: 'Checklist práctica para optimizar tu Perfil de Empresa en Google, aparecer arriba en Google Maps y conseguir más llamadas y visitas a tu negocio local.',
    image: '/img/tab-publicidad.jpg?v=3',
    excerpt: 'Checklist paso a paso para poner a punto tu Perfil de Empresa en Google y captar clientes que ya están buscando lo que vendes cerca de ti.',
    content: () => `
      <p>Cuando alguien busca en el móvil <em>«cafetería cerca de mí»</em>, <em>«fisioterapeuta Guadalajara»</em> o <em>«gimnasio en Madrid»</em>, lo primero que ve no son las webs: es el <strong>mapa de Google con 3 negocios destacados</strong>. Si tu ficha está a medias o sin actualizar, estás regalando clientes listos para comprar.</p>

      <h2>Checklist en 6 pasos para mejorar tu ficha hoy mismo</h2>
      <ol>
        <li><strong>Elige bien la categoría principal y secundarias:</strong> es el factor que más pesa para salir en búsquedas. Sé lo más específico posible (mejor «Agencia de marketing» o «Clínica dental» que algo genérico).</li>
        <li><strong>Completa horarios, teléfono, WhatsApp y web:</strong> coherencia total entre tu ficha, tu web y tus redes sociales. Mantén actualizados los festivos para que Google no penalice tu ficha.</li>
        <li><strong>Redacta una descripción natural con tu servicio y zona:</strong> explica en los primeros 250 caracteres qué haces, para quién y en qué ciudades trabajas.</li>
        <li><strong>Sube fotos reales cada mes:</strong> fachada (para que te reconozcan al llegar), interior, equipo trabajando y productos. Las fichas con fotos reales recientes reciben muchos más clics en «Cómo llegar» y «Llamar».</li>
        <li><strong>Añade tus servicios con descripción y precio orientativo:</strong> Google lee esos campos y los usa para mostrarte en búsquedas concretas.</li>
        <li><strong>Pide y responde TODAS las reseñas:</strong> comparte el enlace directo de reseñas por WhatsApp a tus clientes contentos y responde siempre usando un tono cercano (mencionando de forma natural el servicio que contrataron).</li>
      </ol>

      <div class="callout">
        <b>¿Prefieres que te la deje lista yo?</b>
        En May Social Media dejo tu <strong>ficha de Google optimizada por 50 €</strong> (pago único): categorías, descripción pensada para posicionar, servicios, fotos ordenadas y consejos para multiplicar tus reseñas.
      </div>

      <p>Combinar una ficha de Google cuidada con unas redes sociales activas hace que cuando un cliente te encuentre en el mapa y busque tu Instagram para comprobar si eres de fiar, <strong>te elija sin dudarlo</strong>.</p>`
  }
];

function renderBlogIndex() {
  const path = '/blog';
  const title = 'Blog de marketing y redes sociales para negocios · May Social Media';
  const description = 'Artículos y consejos prácticos divididos por secciones: precios y planes, ideas de reels y presencia local en Google. Por May Social Media.';
  const sections = [...new Set(GUIDES.map(g => g.tag))];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        url: `${SITE_URL}${path}`,
        name: title,
        description,
        inLanguage: 'es-ES',
        isPartOf: { '@id': `${SITE_URL}/#website` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}${path}` }
        ]
      }
    ]
  };

  const body = `
<header class="hero"><div class="wrap">
  <nav class="crumb" aria-label="Ruta"><a href="/">Inicio</a> <span>/</span> <span>Blog</span></nav>
  <div class="kick">Blog de May Social Media</div>
  <h1>Marketing y redes sociales, <em>explicado claro</em></h1>
  <p class="lead">Artículos prácticos organizados por secciones para dueños de negocios que quieren entender precios, crear mejores reels y destacar en Google.</p>
</div></header>

<section><div class="wrap">
  <div class="bfilter" id="bfilter" role="group" aria-label="Secciones del blog">
    <button type="button" data-sec="all" aria-pressed="true">Todos (${GUIDES.length})</button>
    ${sections.map(s => `<button type="button" data-sec="${esc(s)}" aria-pressed="false">${esc(s)}</button>`).join('')}
  </div>
  <div class="grid3" id="blist">
    ${GUIDES.map(g => `
      <a class="card gcard" href="/blog/${g.slug}" data-sec="${esc(g.tag)}">
        <span class="meta">${esc(g.tag)} · ${esc(g.readTime)}</span>
        <h3>${esc(g.title)}</h3>
        <p style="margin:0;color:var(--soft)">${esc(g.excerpt)}</p>
        <span class="go">Leer artículo →</span>
      </a>`).join('')}
  </div>
  <script>
  (function(){
    var f=document.getElementById('bfilter'),cards=[...document.querySelectorAll('#blist .gcard')];
    if(!f)return;
    f.addEventListener('click',function(e){
      var b=e.target.closest('button[data-sec]');if(!b)return;
      var sec=b.dataset.sec;
      f.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      cards.forEach(function(c){c.hidden=sec!=='all'&&c.dataset.sec!==sec});
    });
  })();
  </script>
</div></section>

<section class="alt"><div class="wrap">
  <div class="kick">¿Buscas ayuda presencial?</div>
  <h2>Trabajo online en toda España y <em>grabo en persona</em></h2>
  <div class="grid2">
    <a class="card gcard" href="/redes-sociales-guadalajara">
      <span class="meta">Presencial y online</span>
      <h3>Gestión de redes sociales en Guadalajara</h3>
      <p style="margin:0;color:var(--soft)">Estrategia, gestión mensual y grabación de reels directamente en tu negocio en Guadalajara y el Corredor del Henares.</p>
      <span class="go">Ver servicios en Guadalajara →</span>
    </a>
    <a class="card gcard" href="/redes-sociales-madrid">
      <span class="meta">Presencial y online</span>
      <h3>Gestión de redes sociales en Madrid</h3>
      <p style="margin:0;color:var(--soft)">Planes sin permanencia y sesiones de grabación de vídeo en tu local en Madrid y alrededores.</p>
      <span class="go">Ver servicios en Madrid →</span>
    </a>
  </div>
</div></section>`;

  return renderLayout({ path, title, description, navCurrent: 'blog', jsonLd, body });
}

function renderBlogArticle(g) {
  const path = `/blog/${g.slug}`;
  const canonical = `${SITE_URL}${path}`;
  const others = GUIDES.filter(x => x.slug !== g.slug);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: g.title,
        description: g.description,
        articleSection: g.tag,
        image: `${SITE_URL}${g.image.split('?')[0]}`,
        inLanguage: 'es-ES',
        datePublished: '2026-12-15',
        dateModified: '2026-12-16',
        mainEntityOfPage: canonical,
        author: { '@type': 'Person', name: 'May', url: `${SITE_URL}/sobre-mi` },
        publisher: {
          '@type': 'Organization',
          name: 'May Social Media',
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` }
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: g.title, item: canonical }
        ]
      }
    ]
  };

  const body = `
<header class="hero"><div class="wrap">
  <nav class="crumb" aria-label="Ruta"><a href="/">Inicio</a> <span>/</span> <a href="/blog">Blog</a> <span>/</span> <span>${esc(g.tag)}</span></nav>
  <div class="kick">${esc(g.tag)} · ${esc(g.readTime)}</div>
  <h1>${esc(g.title)}</h1>
  <p class="lead">${esc(g.excerpt)}</p>
</div></header>

<section><div class="wrap prose">
  ${g.content()}
</div></section>

<section class="alt"><div class="wrap">
  <div class="ctabox">
    <div>
      <h2>¿Quieres que lo apliquemos a tu negocio?</h2>
      <p>Cuéntame a qué te dedicas en una primera llamada gratis de 30 minutos y en 48 h te paso una propuesta clara con precio cerrado.</p>
    </div>
    <a class="btn" href="${waLink('Hola May, acabo de leer tu artículo en el blog y me gustaría hablar de mi negocio.')}" target="_blank" rel="noopener">Hablar con May por WhatsApp →</a>
  </div>
  <h2 style="margin-top:44px">Más artículos del blog</h2>
  <div class="grid2">
    ${others.map(o => `
      <a class="card gcard" href="/blog/${o.slug}">
        <span class="meta">${esc(o.tag)} · ${esc(o.readTime)}</span>
        <h3>${esc(o.title)}</h3>
        <p style="margin:0;color:var(--soft)">${esc(o.excerpt)}</p>
        <span class="go">Leer artículo →</span>
      </a>`).join('')}
  </div>
</div></section>`;

  return renderLayout({
    path,
    title: g.metaTitle,
    description: g.description,
    image: `${SITE_URL}${g.image.split('?')[0]}`,
    navCurrent: 'blog',
    jsonLd,
    body
  });
}

const LOCAL_PAGES = {
  '/redes-sociales-guadalajara': () => buildLocalPage({
    slug: 'redes-sociales-guadalajara',
    city: 'Guadalajara',
    region: 'Castilla-La Mancha',
    areas: ['Guadalajara', 'Azuqueca de Henares', 'Alovera', 'Cabanillas del Campo', 'Marchamalo', 'Corredor del Henares'],
    title: 'Gestión de redes sociales y marketing en Guadalajara · May Social Media',
    description: 'Community manager y gestión de redes sociales en Guadalajara sin permanencia. Grabación de reels en tu negocio, estrategia, diseño y anuncios desde 149 €/mes.',
    h1Html: 'Gestión de redes sociales y marketing en <em>Guadalajara</em>',
    intro: 'Ayudo a comercios, restaurantes, clínicas, gimnasios y profesionales de Guadalajara y el Corredor del Henares a tener redes vivas, vídeos reales grabados en tu local y clientes nuevos cada mes.',
    localText: 'No hace falta contratar una gran agencia impersonal donde nadie pisa tu negocio. Con May Social Media hablas directamente conmigo: voy a tu local en Guadalajara a grabar tu día a día, preparo el calendario y me encargo de publicar, responder y medir resultados.',
    photo: '/img/tab-redes.jpg?v=3',
    photoAlt: 'May Social Media gestionando redes sociales para negocios en Guadalajara',
    waMsg: 'Hola May, tengo un negocio en Guadalajara y me gustaría información sobre gestión de redes sociales.',
    faqs: [
      ['¿Te desplazas a grabar a negocios de toda Guadalajara?', 'Sí, voy en persona a Guadalajara capital, Azuqueca de Henares, Alovera, Cabanillas del Campo, Marchamalo y alrededores del Corredor del Henares.'],
      ['¿Cuánto cuesta llevar las redes sociales de un negocio en Guadalajara?', 'Los planes mensuales empiezan en 149 €/mes sin permanencia (Plan Esencial), 299 €/mes con reels editados (Plan Crecimiento) y 549 €/mes para marketing completo (Marketing 360). También puedes contratar grabación y 4 reels sueltos por 120 €.'],
      ['¿Hay permanencia en los planes?', 'No. Puedes cancelar o cambiar de plan avisando con 15 días de antelación.'],
      ['¿Apruebo el contenido antes de publicarlo?', 'Siempre. Te envío el calendario y las piezas para que les des el visto bueno antes de salir en tus redes.']
    ]
  }),
  '/redes-sociales-madrid': () => buildLocalPage({
    slug: 'redes-sociales-madrid',
    city: 'Madrid',
    region: 'Comunidad de Madrid',
    areas: ['Madrid', 'Alcalá de Henares', 'Torrejón de Ardoz', 'Coslada', 'San Fernando de Henares', 'Comunidad de Madrid'],
    title: 'Gestión de redes sociales y grabación de reels en Madrid · May Social Media',
    description: 'Gestión de redes sociales, community manager y grabación de reels en tu local en Madrid y Corredor del Henares. Planes desde 149 €/mes sin permanencia.',
    h1Html: 'Gestión de redes sociales y reels en <em>Madrid</em>',
    intro: 'Llevo las redes sociales y el marketing de pymes y negocios locales en Madrid y el Corredor del Henares: estrategia clara, edición profesional y grabación presencial en tu local.',
    localText: 'En un mercado tan competitivo como Madrid, publicar por publicar no basta. Trabajo con pocos negocios a la vez para conocer bien tu marca, grabar contenido auténtico en tu espacio y convertir tus perfiles de Instagram y TikTok en un escaparate que atraiga reservas y clientes.',
    photo: '/img/tab-video.jpg?v=3',
    photoAlt: 'May Social Media grabando y editando reels para negocios en Madrid',
    waMsg: 'Hola May, tengo un negocio en Madrid y me gustaría hablar sobre gestión de redes sociales y reels.',
    faqs: [
      ['¿En qué zonas de Madrid grabas contenido presencial?', 'Me desplazo tanto a Madrid capital como al Corredor del Henares (Alcalá de Henares, Torrejón de Ardoz, Coslada, San Fernando) y municipios cercanos.'],
      ['¿Puedo contratar solo la grabación y edición de reels en Madrid?', 'Sí. El servicio de grabación en tu negocio (media jornada) con 4 reels editados cuesta 120 € (sin IVA), y si prefieres enviarme tus propios vídeos, el pack de 4 reels editados cuesta 85 €.'],
      ['¿También gestionas campañas de anuncios en Instagram y Facebook?', 'Sí, está incluido en el Plan Marketing 360 (549 €/mes) o como servicio independiente (90 €/mes de gestión; la inversión publicitaria la pagas directamente a Meta).'],
      ['¿Cómo empezamos?', 'Hacemos una llamada gratis de 30 minutos para conocer tu negocio y en 48 horas recibes una propuesta clara con precio cerrado y sin permanencia.']
    ]
  }),
  '/gestion-redes-sociales-espana': () => buildLocalPage({
    slug: 'gestion-redes-sociales-espana',
    city: 'toda España',
    region: 'España',
    areas: ['España', 'Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Guadalajara', 'Bilbao', 'Málaga', 'Zaragoza'],
    title: 'Gestión de redes sociales para negocios en toda España · May Social Media',
    description: 'Gestión profesional de redes sociales, community manager y marketing digital para negocios y pymes en toda España. Online y con desplazamiento presencial bajo presupuesto. Desde 149 €/mes sin permanencia.',
    h1Html: 'Gestión de redes sociales para negocios en <em>toda España</em>',
    intro: 'Llevo el marketing y las redes sociales de negocios, marcas y pymes de cualquier punto de España: estrategia, diseño, edición de reels, anuncios y trato directo conmigo. Online cada mes, y también puedo desplazarme a grabar a tu ciudad acordando presupuesto.',
    localText: 'No importa en qué ciudad esté tu negocio: trabajamos con una metodología ágil 100 % online (llamada inicial, calendario mensual para tu aprobación, edición de tus vídeos e informe de métricas), y si necesitas una jornada de grabación presencial en tu local o evento, me desplazo a cualquier punto de España con presupuesto cerrado.',
    photo: '/img/tab-estrategia.jpg?v=3',
    photoAlt: 'May Social Media diseñando estrategias de redes sociales para negocios en toda España',
    waMsg: 'Hola May, tengo un negocio y me gustaría información sobre gestión de redes sociales para toda España.',
    faqs: [
      ['¿Cómo funciona la gestión de redes sociales online en toda España?', 'Empezamos con una videollamada gratis de 30 minutos para conocer tu negocio. En 48 h te envío propuesta cerrada; cada mes preparo estrategia, diseños, textos y reels, los apruebas y los publico y mido resultados contigo.'],
      ['¿Puedes desplazarte fuera de Madrid y Guadalajara para grabar?', 'Sí. Puedo desplazarme a cualquier punto de España para grabar contenido en tu local o cubrir un evento acordando el presupuesto de desplazamiento previamente.'],
      ['¿Qué precios tienen los planes mensuales?', `Plan Esencial desde ${pEsencial.price} €/mes (1 red social), Plan Crecimiento ${pCrece.price} €/mes (2 redes con 4 reels editados) y Marketing 360 ${p360.price} €/mes (3 redes, 6 reels, newsletter y anuncios en Meta). Todos sin permanencia y precios sin IVA.`],
      ['¿Trabajas con cualquier sector?', 'Sí: comercios, hostelería, clínicas, gimnasios, belleza, marcas personales, tiendas online y servicios profesionales en toda España.']
    ]
  }),
  '/edicion-reels-empresas': () => buildLocalPage({
    slug: 'edicion-reels-empresas',
    city: 'toda España',
    region: 'España',
    areas: ['España'],
    title: 'Edición y grabación de reels para empresas y marcas en España · May Social Media',
    description: 'Servicio de edición de reels y vídeos cortos para Instagram y TikTok en toda España (desde 25 €/reel o pack de 4 por 85 €). También grabación presencial con desplazamiento.',
    h1Html: 'Edición y grabación de <em>reels para empresas</em> en toda España',
    intro: 'Convierto los clips de tu móvil o grabo directamente en tu negocio para crear reels con ritmo, subtítulos, música y portada que aumentan tu alcance en Instagram y TikTok.',
    localText: 'El vídeo vertical es el formato que más clientes nuevos atrae hoy, pero editar quita horas que no tienes. Me envías tus clips desde cualquier punto de España por Drive o WhatsApp y recibes tus reels listos para publicar — o pactamos una jornada de grabación presencial en tu empresa en cualquier ciudad de España.',
    photo: '/img/tab-video.jpg?v=3',
    photoAlt: 'May Social Media editando y produciendo reels para empresas en España',
    waMsg: 'Hola May, me interesa el servicio de edición o grabación de reels para mi negocio.',
    faqs: [
      ['¿Cuánto cuesta editar reels para mi empresa?', 'Un reel suelto editado con tu material cuesta 25 € (cortes, subtítulos, música y portada), y el pack de 4 reels al mes cuesta 85 €. Para vídeo largo (YouTube o web, hasta 15 min) son 60 €. Precios sin IVA.'],
      ['¿Cómo te envío mis vídeos si estoy en otra ciudad de España?', 'Muy fácil: creamos una carpeta compartida en Google Drive (o por WhatsApp/WeTransfer) donde subes tus clips sin editar y yo te devuelvo los reels listos con guion de portada y copy sugerido.'],
      ['¿También puedes venir a grabar a mi empresa?', 'Sí. En Guadalajara y Madrid media jornada de grabación + 4 reels editados cuesta 120 €, y puedo desplazarme a cualquier otra ciudad de España acordando un presupuesto cerrado.'],
      ['¿Me ayudas con las ideas y qué grabar?', 'Sí, antes de grabar te doy indicaciones sencillas de qué planos hacer con tu móvil (luz, encuadre y frases clave) para que el resultado quede profesional sin perder tiempo.']
    ]
  })
};

export const SEO_PAGE_PATHS = [
  ...Object.keys(LOCAL_PAGES),
  '/blog',
  ...GUIDES.map(g => `/blog/${g.slug}`)
];

export function renderExtraSeoPage(pathname) {
  if (LOCAL_PAGES[pathname]) return LOCAL_PAGES[pathname]();
  if (pathname === '/blog') return renderBlogIndex();
  if (pathname.startsWith('/blog/')) {
    const slug = pathname.slice('/blog/'.length);
    const guide = GUIDES.find(g => g.slug === slug);
    if (guide) return renderBlogArticle(guide);
  }
  return null;
}
