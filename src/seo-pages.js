// Páginas SEO independientes (España, Reels, Guadalajara, Madrid y Blog)
// Renderizadas en el borde por el Cloudflare Worker usando los precios reales de shared/catalog.json.
import catalog from '../shared/catalog.json' with { type: 'json' };

const SITE_URL = 'https://maysocialmedia.es';
const WA_BASE = 'https://wa.me/34636095622';

const planById = id => catalog.plans.find(p => p.id === id);
const pEsencial = planById('p-esencial');
const pCrece = planById('p-crece');
const p360 = planById('p-360');

const SHARED_CSS = `
:root{color-scheme:light dark;--bg:light-dark(#fff7fa,#190b15);--ink:light-dark(#35102c,#fbe9f1);--soft:light-dark(#7b5470,#cfaec1);--pink:light-dark(#f7c9da,#4a1d3b);--pk2:light-dark(#fde6ee,#26101f);--acc:light-dark(#c2185b,#ff86b2);--card:light-dark(#fff,#21101b);--line:light-dark(#ecc8d6,#46223c);--deep:light-dark(#35102c,#5c2149);--glow:light-dark(rgba(194,24,91,.12),rgba(255,134,178,.16))}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:clamp(16px,1vw,20px)/1.65 Figtree,system-ui,sans-serif;overflow-x:clip}
a{color:inherit}
img{max-width:100%;height:auto;display:block}
h1,h2,h3,h4{font-family:Fraunces,Georgia,serif;font-weight:400;line-height:1.06;margin:0 0 .4em;letter-spacing:-.02em;font-variation-settings:"opsz" 144}
h1{font-size:clamp(38px,4.8vw,92px)}
h2{font-size:clamp(30px,3.2vw,64px)}
h3{font-size:clamp(21px,1.55vw,32px);font-variation-settings:"opsz" 32}
h4{font-variation-settings:"opsz" 28}
em{font-style:italic;color:var(--acc)}
.wrap{max-width:none;margin:0;padding:0 clamp(16px,2.8vw,56px)}

/* Reading progress bar (blog articles) */
.rprog{position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,var(--acc),light-dark(#ff5c93,#ffd1e2));z-index:60;transition:width .08s linear;pointer-events:none}

/* Top nav (misma escala y proporciones que index.html) */
.topnav{position:sticky;top:0;z-index:30;background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.topnav .wrap{display:flex;align-items:center;gap:clamp(12px,1.8vw,24px);height:66px;position:relative}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;white-space:nowrap}
.logo img{height:36px;width:auto}
.sm{transform:translateY(6px);font:500 9px/1.35 Montserrat,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:light-dark(#8e1449,#f7c9da)}
.links{display:flex;gap:clamp(10px,1.2vw,22px);margin-left:auto;align-items:center}
.links a{text-decoration:none;font-weight:500;font-size:clamp(14.5px,.88vw,19px);position:relative;padding:4px 0;white-space:nowrap}
.links a::after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:2px;background:var(--acc);transform:scaleX(0);transform-origin:left;transition:transform .2s}
.links a:hover::after,.links a[aria-current="page"]::after{transform:scaleX(1)}
.links a:hover,.links a[aria-current="page"]{color:var(--acc)}
.links a[aria-current="page"]{font-weight:600}
.ncart{position:relative;display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);text-decoration:none;flex:none;transition:transform .16s,background .16s}
.ncart:hover{transform:translateY(-1px);background:var(--pink)}
.ncart svg{width:21px;height:21px}
.ncart span{position:absolute;top:-5px;right:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;background:var(--acc);color:#fff;font:700 11px/20px Figtree,sans-serif;text-align:center;border:2px solid var(--bg);display:none}
.ncart.has span{display:block}
.ncart.bump{animation:bump .42s cubic-bezier(.2,1.6,.4,1)}
@keyframes bump{0%{transform:scale(1)}45%{transform:scale(1.18)}100%{transform:scale(1)}}
.burger{display:none;width:44px;height:44px;border:1.5px solid var(--ink);border-radius:8px;background:var(--card);flex-direction:column;justify-content:center;align-items:center;gap:5px;cursor:pointer;flex:none}
.burger i{display:block;width:20px;height:2px;background:var(--ink)}

/* Toast */
.ctoast{position:fixed;right:20px;bottom:20px;z-index:70;background:var(--deep);color:#fff;border:1.5px solid var(--ink);border-radius:14px;padding:12px 16px;box-shadow:6px 6px 0 var(--acc);display:flex;align-items:center;gap:14px;font:600 14.5px Figtree,sans-serif;opacity:0;transform:translateY(14px);pointer-events:none;transition:opacity .25s,transform .25s}
.ctoast.on{opacity:1;transform:translateY(0);pointer-events:auto}
.ctoast a{color:light-dark(#ffd4e5,#ff9fc2);font-weight:700;text-decoration:none;white-space:nowrap}
.ctoast a:hover{text-decoration:underline}

/* Shared typography & controls */
.kick{display:inline-flex;align-items:center;gap:10px;font-weight:700;font-size:clamp(13.5px,.85vw,17px);letter-spacing:.06em;text-transform:uppercase;color:var(--acc);margin-bottom:14px}
.kick::before{content:"";width:28px;height:2px;background:currentColor}
.crumb{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:clamp(14px,.88vw,17px);color:var(--soft);margin-bottom:16px}
.crumb a{text-decoration:none}
.crumb a:hover{color:var(--acc);text-decoration:underline}
.lead{font-size:clamp(18px,1.25vw,25px);color:var(--soft);max-width:74ch;margin:0 0 22px;line-height:1.55}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 24px;border-radius:10px;border:1.5px solid var(--ink);background:var(--ink);color:var(--bg);font:600 clamp(16px,.95vw,20px) Figtree,sans-serif;text-decoration:none;cursor:pointer;transition:transform .16s,box-shadow .16s,background .16s,color .16s}
.btn:hover{transform:translate(-2px,-2px);box-shadow:4px 4px 0 var(--acc)}
.btn.gh{background:var(--pk2);color:var(--ink);box-shadow:4px 4px 0 var(--acc)}
.btn.gh:hover{background:var(--pink);box-shadow:6px 6px 0 var(--acc)}
.btn.sm-btn{min-height:44px;padding:0 18px;font-size:15px}
.btn.add-btn{background:var(--pk2);color:var(--ink);box-shadow:3px 3px 0 var(--acc)}
.btn.add-btn.on{background:var(--acc);border-color:var(--acc);color:#fff;box-shadow:3px 3px 0 var(--ink)}

/* Editorial Hero */
.hero{position:relative;overflow:hidden;background:radial-gradient(920px 460px at 88% 12%,var(--glow),transparent 65%),var(--pink);padding:clamp(44px,4.5vw,76px) 0;border-bottom:1.5px solid var(--ink)}
.hero::before{content:"";position:absolute;inset:0;background-image:radial-gradient(color-mix(in srgb,var(--ink) 14%,transparent) 1px,transparent 1px);background-size:24px 24px;opacity:.38;pointer-events:none}
.hero .wrap{position:relative;z-index:1}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(300px,460px);gap:clamp(28px,4.5vw,72px);align-items:center}
.hero-media{position:relative}
.hero-frame{position:relative;border:1.5px solid var(--ink);border-radius:20px;overflow:hidden;box-shadow:10px 10px 0 var(--acc);background:var(--card)}
.hero-img{width:100%;aspect-ratio:3/4;object-fit:cover;display:block}
.hero-float{position:absolute;left:-16px;bottom:18px;background:var(--card);color:var(--ink);border:1.5px solid var(--ink);border-radius:14px;padding:11px 15px;box-shadow:5px 5px 0 var(--ink);display:flex;align-items:center;gap:11px;max-width:calc(100% + 12px)}
.hero-float .dot{width:10px;height:10px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 4px var(--glow);flex:none}
.hero-float b{display:block;font-size:14.5px;line-height:1.25}
.hero-float small{display:block;font-size:12.5px;color:var(--soft)}
.hero-chip{position:absolute;top:14px;right:14px;padding:6px 12px;border-radius:999px;background:color-mix(in srgb,var(--deep) 92%,transparent);color:#fff;font-size:12.5px;font-weight:700;letter-spacing:.03em;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.22)}
.pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.pills span{padding:7px 14px;border-radius:99px;background:color-mix(in srgb,var(--card) 92%,transparent);border:1.5px solid var(--ink);font-size:14px;font-weight:600}

/* Trust metrics strip */
.mstrip-sec{padding:0;background:var(--card);border-bottom:1.5px solid var(--line)}
.mstrip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.mitem{padding:24px 20px;border-right:1px solid var(--line);display:flex;flex-direction:column;gap:3px}
.mitem:last-child{border-right:0}
.mitem b{font:600 clamp(24px,2.4vw,34px)/1.1 Fraunces,Georgia,serif;color:var(--acc)}
.mitem span{font-size:14.5px;color:var(--soft);font-weight:500}

/* Sections & Grids */
section{padding:clamp(48px,4.8vw,84px) 0}
section.alt{background:var(--pk2);border-block:1px solid var(--line)}
.sechead{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:8px}
.grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:28px}
.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:28px}
.grid4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:24px}

/* Visual Feature Cards */
.fcard{background:var(--card);border:1.5px solid var(--ink);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:6px 6px 0 var(--pink);transition:transform .2s,box-shadow .2s}
.fcard:hover{transform:translate(-3px,-3px);box-shadow:9px 9px 0 var(--acc)}
.fcard-media{position:relative;aspect-ratio:3/4;overflow:hidden;background:transparent}
.fcard-media img{width:100%;height:100%;object-fit:cover;object-position:50% 22%;transition:transform .45s ease;-webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 84%,transparent 100%);mask-image:linear-gradient(to bottom,#000 0%,#000 84%,transparent 100%)}
.fcard:hover .fcard-media img{transform:scale(1.03)}
.fcard-num{position:absolute;top:12px;left:12px;background:var(--deep);color:#fff;font:700 12px/1 Figtree,sans-serif;padding:6px 10px;border-radius:99px;letter-spacing:.08em}
.fcard-price{position:absolute;bottom:14px;right:12px;background:var(--card);color:var(--ink);border:1.5px solid var(--ink);font:700 13.5px/1 Figtree,sans-serif;padding:6px 11px;border-radius:99px;box-shadow:3px 3px 0 var(--acc)}
.fcard-body{padding:14px 24px 24px;display:flex;flex-direction:column;gap:10px;flex:1}
.fcard-body p{margin:0;color:var(--soft);font-size:clamp(15px,.95vw,18px)}
.fcard-foot{margin-top:auto;padding-top:12px;display:flex;gap:10px;align-items:center}
.fcard-foot .btn{width:100%}

/* Real Business Sectors Gallery */
.biz-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:18px;margin-top:26px}
.biz-tile{position:relative;border-radius:16px;overflow:hidden;border:1.5px solid var(--ink);aspect-ratio:3/4;box-shadow:4px 4px 0 var(--pink);background:var(--deep)}
.biz-tile img{width:100%;height:100%;object-fit:cover;transition:transform .4s ease}
.biz-tile:hover img{transform:scale(1.06)}
.biz-tile::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 48%,rgba(28,8,22,.86) 100%)}
.biz-tile figcaption{position:absolute;left:14px;right:14px;bottom:14px;z-index:2;color:#fff;font:600 15.5px/1.25 Figtree,sans-serif}
.biz-tile figcaption small{display:block;font-weight:400;font-size:12.5px;color:#f7c9da;margin-top:2px}

/* Plan Cards */
.card{background:var(--card);border:1.5px solid var(--ink);border-radius:18px;padding:28px;display:flex;flex-direction:column;gap:10px;box-shadow:6px 6px 0 var(--pink);transition:transform .18s,box-shadow .18s}
.card.top{background:linear-gradient(165deg,light-dark(#35102c,#4a1d3b),light-dark(#521742,#2e1125));color:#fbe9f1;box-shadow:7px 7px 0 var(--acc)}
.card.top p,.card.top li,.card.top small{color:#e8c9d8}
.card.top h3,.card.top .price{color:#fff}
.card.top .btn.add-btn{background:var(--pink);color:#35102c;border-color:var(--pink)}
.card.top .btn.add-btn.on{background:var(--acc);color:#fff;border-color:#fff}
.card.top .plan-link{color:#ffd4e5}
.tag{display:inline-block;align-self:flex-start;padding:6px 13px;border-radius:99px;background:var(--acc);color:#fff;font-size:clamp(11.5px,.78vw,14px);font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.price{font:600 42px/1 Fraunces,Georgia,serif;margin:6px 0}
.price small{font:500 14.5px Figtree,sans-serif;opacity:.82}
.card ul{margin:8px 0 14px;padding:0;list-style:none;display:grid;gap:8px;font-size:15.5px}
.card li{display:flex;gap:8px;align-items:flex-start}
.card li::before{content:"✓";color:var(--acc);font-weight:700;flex:none}
.card.top li::before{color:#ff9fc2}
.plan-actions{margin-top:auto;display:grid;gap:8px;padding-top:8px}
.plan-link{text-align:center;font-size:14px;font-weight:600;color:var(--soft);text-decoration:none;padding:4px}
.plan-link:hover{color:var(--acc);text-decoration:underline}

/* Blog Featured & Cards */
.bspot{display:grid;grid-template-columns:clamp(320px,34vw,600px) minmax(0,1fr);align-items:stretch;background:linear-gradient(125deg,var(--pk2) 0%,var(--card) 58%);border:1.5px solid var(--ink);border-radius:22px;overflow:hidden;box-shadow:9px 9px 0 var(--acc);text-decoration:none;transition:transform .2s,box-shadow .2s;margin-top:28px}
.bspot:hover{transform:translate(-3px,-3px);box-shadow:12px 12px 0 var(--acc)}
.bspot-media{position:relative;min-height:clamp(360px,28vw,480px);overflow:hidden;background:transparent}
.bspot-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;transition:transform .45s ease;-webkit-mask-image:linear-gradient(to left,transparent 0%,#000 14%,#000 100%);mask-image:linear-gradient(to left,transparent 0%,#000 14%,#000 100%)}
.bspot:hover .bspot-media img{transform:scale(1.03)}
.bspot-body{padding:clamp(28px,3.8vw,64px);display:flex;flex-direction:column;justify-content:center;gap:18px}
.bspot-body h2{font-size:clamp(28px,2.6vw,54px);line-height:1.08;margin:0;font-variation-settings:"opsz" 72}
.bspot-body p{margin:0;color:var(--soft);font-size:clamp(17px,1.15vw,23px);line-height:1.55;max-width:none}
.bspot-body .go{font-size:clamp(16px,1.05vw,22px)}
.bfilter{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:26px}
.bfilter button{padding:10px 20px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:600 clamp(14px,.9vw,17px) Figtree,sans-serif;cursor:pointer;transition:background .16s,border-color .16s,color .16s,transform .16s}
.bfilter button:hover{border-color:var(--ink);transform:translateY(-1px)}
.bfilter button[aria-pressed="true"]{background:var(--deep);border-color:var(--deep);color:#fff;box-shadow:3px 3px 0 var(--acc)}
.gcard{padding:0;overflow:hidden;text-decoration:none;transition:transform .2s,box-shadow .2s}
.gcard:hover{transform:translate(-3px,-3px);box-shadow:8px 8px 0 var(--acc)}
.gcard-media{position:relative;aspect-ratio:3/4;overflow:hidden;background:transparent}
.gcard-media img{width:100%;height:100%;object-fit:cover;object-position:50% 22%;transition:transform .45s ease;-webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 84%,transparent 100%);mask-image:linear-gradient(to bottom,#000 0%,#000 84%,transparent 100%)}
.gcard:hover .gcard-media img{transform:scale(1.03)}
.gcard-badge{position:absolute;top:12px;left:12px;padding:5px 11px;border-radius:999px;background:color-mix(in srgb,var(--card) 94%,transparent);color:var(--acc);border:1.5px solid var(--ink);font-size:12.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}
.gcard-body{padding:14px 24px 24px;display:flex;flex-direction:column;gap:10px;flex:1}
.gcard .meta{font-size:13.5px;font-weight:600;color:var(--soft)}
.gcard .go{margin-top:auto;font-weight:700;color:var(--acc);padding-top:8px;display:inline-flex;align-items:center;gap:6px}
.gcard[hidden]{display:none}

/* Article layout & sidebar */
.author-chip{display:inline-flex;align-items:center;gap:12px;margin-top:18px;padding:8px 14px 8px 8px;border-radius:999px;background:var(--card);border:1.5px solid var(--ink)}
.author-chip img{width:42px;height:42px;border-radius:50%;object-fit:cover;border:1.5px solid var(--acc)}
.author-chip b{display:block;font-size:15px;line-height:1.2}
.author-chip small{display:block;font-size:13px;color:var(--soft)}
.art-grid{display:grid;grid-template-columns:minmax(0,1fr) clamp(320px,24vw,440px);gap:clamp(32px,4vw,68px);align-items:start}
.prose{max-width:none;font-size:clamp(17px,1.05vw,21px);line-height:1.72}
.prose h2{margin-top:1.7em;padding-top:.4em;scroll-margin-top:90px}
.prose h3{margin-top:1.3em}
.prose p{margin:0 0 1.05em;color:var(--ink)}
.prose ul,.prose ol{margin:0 0 1.25em;padding-left:22px;display:grid;gap:9px}
.prose li strong{color:var(--ink)}
.callout{background:linear-gradient(135deg,var(--card),var(--pk2));border:1.5px solid var(--ink);border-left:6px solid var(--acc);border-radius:14px;padding:20px 24px;margin:26px 0;box-shadow:5px 5px 0 var(--pink)}
.callout b{display:block;margin-bottom:5px;color:var(--acc);font-size:clamp(16.5px,1vw,20px)}
.aside-col{position:sticky;top:92px;display:grid;gap:20px}
.aside-box{background:var(--card);border:1.5px solid var(--ink);border-radius:18px;padding:24px;box-shadow:6px 6px 0 var(--pink)}
.aside-box h4{font-size:clamp(20px,1.25vw,26px);margin-bottom:12px}
.toc{list-style:none;margin:0;padding:0;display:grid;gap:11px;font-size:clamp(15px,.95vw,18.5px);line-height:1.4}
.toc a{text-decoration:none;color:var(--soft);display:flex;gap:8px;align-items:flex-start}
.toc a::before{content:"→";color:var(--acc);font-weight:700;flex:none}
.toc a:hover{color:var(--acc)}
.svc-mini{padding:0;overflow:hidden}
.svc-mini img{width:100%;aspect-ratio:3/4;object-fit:cover;object-position:50% 20%;-webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 84%,transparent 100%);mask-image:linear-gradient(to bottom,#000 0%,#000 84%,transparent 100%)}
.svc-mini-in{padding:14px 20px 20px;display:grid;gap:10px}
.svc-mini-top{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.svc-mini-top strong{font:600 28px/1 Fraunces,Georgia,serif;color:var(--acc)}
.svc-mini p{margin:0;font-size:clamp(14.5px,.9vw,17px);color:var(--soft)}

/* FAQ & CTA Box */
.faq{display:grid;gap:14px;margin-top:24px;max-width:none}
.faq details{background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:17px 22px;transition:border-color .16s}
.faq details[open]{border-color:var(--ink);box-shadow:4px 4px 0 var(--pink)}
.faq summary{cursor:pointer;font-weight:600;font-size:clamp(17px,1.05vw,21px);list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-size:22px;color:var(--acc);font-weight:400;flex:none}
.faq details[open] summary::after{content:"−"}
.faq p{margin:12px 0 0;color:var(--soft)}
.ctabox{background:linear-gradient(135deg,var(--deep),light-dark(#561745,#36132b));color:#fbe9f1;border-radius:22px;padding:clamp(28px,4vw,48px);border:1.5px solid var(--ink);box-shadow:9px 9px 0 var(--acc);display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:24px;align-items:center}
.ctabox .cta-av{width:76px;height:76px;border-radius:50%;object-fit:cover;border:2.5px solid var(--pink);flex:none}
.ctabox p{color:#e8c9d8;margin:0;max-width:68ch}
.ctabox h2{color:#fff;margin-bottom:8px}
.ctabox .btn{background:var(--pink);color:#35102c;border-color:var(--pink)}

/* Footer */
footer{background:light-dark(#fff,#21101b);color:var(--ink);border-top:1.5px solid var(--line);padding:40px 0 max(44px,calc(32px + env(safe-area-inset-bottom)))}
.fgrid{display:flex;flex-wrap:wrap;gap:20px 36px;align-items:center;justify-content:space-between}
.flinks{display:flex;flex-wrap:wrap;gap:12px 20px;font-size:15px;align-items:center}
.flinks a,.flinks button{text-decoration:none;color:var(--soft);background:none;border:0;padding:0;font:inherit;cursor:pointer}
.flinks a:hover,.flinks button:hover{color:var(--acc);text-decoration:underline}

@media(max-width:1120px){
  .burger{display:flex}
  .ncart{margin-left:auto}
  .links{display:none;position:absolute;left:0;right:0;top:66px;background:var(--bg);border-bottom:1.5px solid var(--ink);padding:16px 20px;flex-direction:column;align-items:flex-start;gap:14px}
  .links.open{display:flex}
  .links a{font-size:18px}
}
@media(max-width:1020px){
  .art-grid{grid-template-columns:minmax(0,1fr)}
  .aside-col{position:static;grid-template-columns:repeat(2,minmax(0,1fr))}
  .biz-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .grid3{grid-template-columns:repeat(2,minmax(0,1fr))}
  .grid4{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:900px){
  .hero-grid,.grid2,.ctabox{grid-template-columns:minmax(0,1fr)}
  .hero-media{max-width:360px;width:100%;margin:0 auto}
  .hero-float{left:10px;right:10px;bottom:12px;max-width:none}
  .mstrip{grid-template-columns:repeat(2,minmax(0,1fr))}
  .mitem{border-bottom:1px solid var(--line)}
  .mitem:nth-child(2n){border-right:0}
  .ctabox{justify-items:start}
  .bspot{grid-template-columns:minmax(0,1fr);border-radius:20px}
  .bspot-media{min-height:0}
  .bspot-media img{position:static;height:auto;max-height:460px;aspect-ratio:3/4;object-fit:cover;object-position:50% 20%;-webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 82%,transparent 100%);mask-image:linear-gradient(to bottom,#000 0%,#000 82%,transparent 100%)}
  .bspot-body{padding:18px 24px 28px}
}
@media(max-width:760px){
  .ctabox{text-align:center;justify-items:center}
  .ctabox .btn{width:100%}
  footer{padding:36px 0 max(58px,calc(38px + env(safe-area-inset-bottom)))}
  .fgrid{flex-direction:column;align-items:center;text-align:center;gap:18px}
  .flinks{justify-content:center;gap:10px 18px}
}
@media(max-width:640px){
  .grid3{grid-template-columns:minmax(0,1fr)}
  .biz-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .biz-tile:last-child{grid-column:1 / -1;max-width:56%;width:100%;justify-self:center;aspect-ratio:3/4}
  .aside-col,.grid4{grid-template-columns:minmax(0,1fr)}
  .ctoast{left:14px;right:14px;bottom:14px;justify-content:space-between}
}
@media(max-width:560px){
  .cta .btn{width:100%}
  .bfilter{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:6px;margin-bottom:20px}
  .bfilter::-webkit-scrollbar{display:none}
  .bfilter button{flex:none}
}
@media(max-width:400px){
  .topnav .wrap{gap:10px;padding:0 14px}
  .logo img{height:28px}
  .sm{font-size:8px;letter-spacing:.16em}
  .btn{width:100%}
  .mstrip{grid-template-columns:minmax(0,1fr)}
  .mitem{border-right:0}
}
/* ===== Blog moderno (estilo Método VOICE) ===== */
.bh{position:relative;overflow:hidden;padding:clamp(40px,5vw,80px) 0 clamp(46px,5vw,84px);color:#fff;background:radial-gradient(60% 70% at 85% 0%,rgba(255,79,147,.28),transparent 70%),radial-gradient(50% 60% at 0% 100%,rgba(194,24,91,.3),transparent 70%),#2a0b22}
.bh::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:38px 38px;-webkit-mask-image:radial-gradient(70% 80% at 30% 30%,#000,transparent);mask-image:radial-gradient(70% 80% at 30% 30%,#000,transparent);pointer-events:none}
.bh .wrap{position:relative}
.bh-ghost{position:absolute;right:-.04em;top:-.18em;font:italic 600 clamp(180px,24vw,420px)/1 Fraunces,Georgia,serif;color:transparent;-webkit-text-stroke:1.5px rgba(247,168,196,.16);pointer-events:none;user-select:none}
.bh .crumb,.bh .crumb a{color:#cfaec1}
.bh-kick{display:inline-flex;align-items:center;gap:10px;margin:14px 0 12px;color:#f7a8c4;font:700 13.5px/1.2 Figtree,sans-serif;letter-spacing:.12em;text-transform:uppercase}
.bh-kick i{width:9px;height:9px;border-radius:50%;background:#ff4f93;box-shadow:0 0 0 4px rgba(255,79,147,.2),0 0 14px #ff4f93}
.bh h1{position:relative;color:#fff;font-size:clamp(40px,5.4vw,96px);line-height:.98;max-width:16ch;margin:0}
.bh h1 em{color:#f7a8c4}
.bh-lead{position:relative;max-width:52ch;margin:18px 0 0;color:#e6c6d6;font-size:clamp(17px,1.3vw,22px);line-height:1.5}
.bh-wave{display:flex;align-items:center;gap:clamp(3px,.5vw,7px);height:48px;margin:30px 0 34px;max-width:620px}
.bh-wave i{flex:1;height:var(--h);border-radius:99px;background:linear-gradient(#f7a8c4,#c2185b);opacity:.85;animation:bhw 1.4s ease-in-out var(--d) infinite alternate}
@keyframes bhw{from{transform:scaleY(.4)}to{transform:scaleY(1)}}
.bh-feat{position:relative;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);border-radius:24px;overflow:hidden;border:1px solid rgba(247,168,196,.3);background:rgba(255,255,255,.05);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:10px 10px 0 var(--acc);text-decoration:none;color:#fff;transition:transform .3s,box-shadow .3s}
.bh-feat-media{position:relative;min-height:clamp(300px,26vw,440px);overflow:hidden}
.bh-feat-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;transition:transform .6s}
.bh-feat-media::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 55%,rgba(42,11,34,.85))}
.bh-feat-body{display:flex;flex-direction:column;justify-content:center;gap:16px;padding:clamp(26px,3.6vw,60px)}
.bh-pill{align-self:flex-start;padding:7px 14px;border-radius:99px;background:linear-gradient(135deg,#ff4f93,#c2185b);font:700 12.5px/1.2 Figtree,sans-serif;letter-spacing:.08em;text-transform:uppercase}
.bh-feat h2{color:#fff;margin:0;font-size:clamp(28px,2.8vw,52px);line-height:1.05}
.bh-feat p{margin:0;color:#e6c6d6;font-size:clamp(16.5px,1.15vw,20px);line-height:1.55}
.bh-go{display:inline-flex;align-items:center;gap:10px;color:#f7a8c4;font-weight:700;font-size:clamp(15.5px,1vw,18px)}
.bh-go b{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#fbd9e5;color:#35102c;transition:transform .3s}
@media(hover:hover){.bh-feat:hover{transform:translate(-3px,-3px);box-shadow:14px 14px 0 var(--acc)}.bh-feat:hover img{transform:scale(1.05)}.bh-feat:hover .bh-go b{transform:translateX(5px)}}
/* lista de artículos */
.bl-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap;margin-bottom:26px}
.bl .bfilter{display:flex;flex-wrap:wrap;gap:8px;margin:0}
.bl .bfilter button{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:99px;border:1.5px solid var(--ink);background:var(--card);color:var(--ink);font:600 15px/1 Figtree,sans-serif;cursor:pointer;transition:background .25s,color .25s}
.bl .bfilter button span{display:grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:99px;background:var(--pk2);color:var(--acc);font-size:12.5px}
.bl .bfilter button[aria-pressed=true]{background:var(--ink);color:var(--bg)}.bl .bfilter button[aria-pressed=true] span{background:var(--acc);color:#fff}
.bl-list{display:grid;border-top:1.5px solid var(--ink)}
.bl-row{position:relative;display:grid;grid-template-columns:clamp(70px,8vw,130px) minmax(0,1fr) clamp(140px,16vw,240px) 56px;align-items:center;gap:clamp(16px,2.6vw,40px);padding:clamp(22px,2.6vw,38px) 0;border-bottom:1.5px solid var(--line);color:var(--ink);text-decoration:none;transition:background .3s}
.bl-row[hidden]{display:none}
.bl-n{font:italic 600 clamp(52px,6vw,104px)/1 Fraunces,Georgia,serif;color:transparent;-webkit-text-stroke:1.5px var(--acc);transition:color .3s}
.bl-tag{color:var(--acc);font:700 13px/1.2 Figtree,sans-serif;letter-spacing:.1em;text-transform:uppercase}
.bl-b h3{margin:10px 0 8px;font-size:clamp(23px,2vw,36px);line-height:1.12}
.bl-b p{margin:0;color:var(--soft);font-size:clamp(15.5px,1.05vw,18px);line-height:1.5;max-width:60ch}
.bl-img{aspect-ratio:4/3;border-radius:16px;overflow:hidden;border:1.5px solid var(--ink);box-shadow:6px 6px 0 var(--pink);transition:transform .4s,box-shadow .4s}
.bl-img img{width:100%;height:100%;object-fit:cover;transition:transform .6s}
.bl-go{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;border:1.5px solid var(--ink);font-size:22px;transition:background .3s,color .3s,transform .3s}
@media(hover:hover){.bl-row:hover .bl-n{color:var(--acc)}.bl-row:hover .bl-img{transform:rotate(-2deg) scale(1.03);box-shadow:8px 8px 0 var(--acc)}.bl-row:hover .bl-img img{transform:scale(1.08)}.bl-row:hover .bl-go{background:var(--acc);border-color:var(--acc);color:#fff;transform:rotate(-45deg)}}
/* artículo */
.bh-art{padding-bottom:clamp(40px,4vw,70px)}
.bh-art h1{font-size:clamp(34px,3.8vw,68px);max-width:20ch;margin:0 0 20px}
.bh-art .lead{color:#e6c6d6}
.bh-art .author-chip{background:rgba(255,255,255,.08);border-color:rgba(247,168,196,.35);color:#fff}
.bh-art .author-chip small{color:#cfaec1}
.bh-art .hero-frame{border-color:rgba(247,168,196,.4)!important;box-shadow:10px 10px 0 var(--acc)!important}
.bart .prose>p:first-child::first-letter{float:left;font:600 4.4em/.82 Fraunces,Georgia,serif;color:var(--acc);margin:.06em .12em 0 0}
.bart .prose{counter-reset:h2n}
.bart .prose h2{counter-increment:h2n;position:relative;padding-left:clamp(54px,4.5vw,74px)}
.bart .prose h2::before{content:counter(h2n,decimal-leading-zero);position:absolute;left:0;top:.42em;font:italic 600 clamp(30px,2.4vw,42px)/1 Fraunces,Georgia,serif;color:transparent;-webkit-text-stroke:1.2px var(--acc)}
.bart .prose ol li::marker,.bart .prose ul li::marker{color:var(--acc);font-weight:700}
.bart .callout{position:relative;overflow:hidden;background:radial-gradient(70% 90% at 100% 0%,rgba(255,79,147,.3),transparent 70%),#2a0b22;color:#f3d6e3;border:0;border-radius:20px;padding:26px 28px;box-shadow:8px 8px 0 var(--acc)}
.bart .callout b{color:#f7a8c4}.bart .callout strong{color:#fff}
.bart .aside-box{border-radius:20px}
.bart .toc a{position:relative;padding-left:14px;transition:color .25s}
.bart .toc a::before{content:"";position:absolute;left:0;top:.35em;width:3px;height:1em;border-radius:3px;background:var(--line);transition:background .25s}
.bart .toc a.on{color:var(--acc);font-weight:600}.bart .toc a.on::before{background:var(--acc)}
.rprog{background:linear-gradient(90deg,#f7a8c4,#ff4f93,#c2185b)!important;box-shadow:0 0 10px rgba(255,79,147,.6)}
@media(max-width:860px){.bh-feat{grid-template-columns:1fr}.bh-feat-media{min-height:260px}.bh-feat-media::after{background:linear-gradient(180deg,transparent 55%,rgba(42,11,34,.85))}
 .bl-row{grid-template-columns:auto minmax(0,1fr);grid-template-areas:"n img" "b b";gap:14px 16px}.bl-n{grid-area:n;font-size:56px}.bl-img{grid-area:img;justify-self:end;width:min(150px,40vw)}.bl-b{grid-area:b}.bl-go{display:none}.bh-ghost{font-size:180px;top:0}}
@media(prefers-reduced-motion:reduce){.bh-wave i{animation:none}}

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
      ${p.top ? '<span class="tag">Recomendado</span>' : ''}
      <h3>Plan ${esc(p.name)}</h3>
      <p style="margin:0">${esc(p.for)}</p>
      <div class="price"><small>desde </small>${p.price} €<small>${esc(p.per)}</small></div>
      <ul>${p.items.map(it => `<li>${esc(it)}</li>`).join('')}</ul>
      <div class="plan-actions">
        <button type="button" class="btn add-btn" data-cart-id="${esc(p.id)}" data-cart-name="Plan ${esc(p.name)}" data-cart-price="${p.price}" data-cart-label="+ Añadir a mi selección" aria-pressed="false">+ Añadir a mi selección</button>
        <a class="plan-link" href="/planes">Ver comparativa completa →</a>
      </div>
    </article>`).join('')}</div>`;
}

function renderBizStrip() {
  const sectors = [
    ['/img/cafeteria.jpg', 'Hostelería y cafeterías', 'Reels de producto y ambiente'],
    ['/img/gimnasio.jpg', 'Gimnasios y deporte', 'Clases, comunidad y retos'],
    ['/img/farmacia.jpg', 'Clínicas y salud', 'Confianza y consejos útiles'],
    ['/img/fruteria.jpg', 'Comercio de proximidad', 'Producto real cada semana'],
    ['/img/lavadero.jpg', 'Servicios y talleres', 'Antes y después de cada trabajo']
  ];
  return `<div class="biz-grid">${sectors.map(([src, title, sub]) => `
    <figure class="biz-tile" style="margin:0">
      <img src="${src}" alt="${esc(title)}" loading="lazy" decoding="async">
      <figcaption>${esc(title)}<small>${esc(sub)}</small></figcaption>
    </figure>`).join('')}</div>`;
}

function renderLayout({ path, title, description, image = `${SITE_URL}/og-logo.jpg?v=61`, navCurrent = '', showProgress = false, jsonLd, body, cfg = {} }) {
  const canonical = `${SITE_URL}${path}`;
  const safeCfg = JSON.stringify({
    ga4: cfg.ga4 || '',
    clarity: cfg.clarity || ''
  }).replace(/</g, '\\u003c');
  const isOgLogo = image === `${SITE_URL}/og-logo.jpg?v=61`;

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
<meta property="og:image:secure_url" content="${image}">
<meta property="og:image:type" content="image/jpeg">
${isOgLogo ? '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n' : ''}<meta property="og:image:alt" content="${esc(title)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${image}">
<link rel="icon" href="/favicon.ico?v=61" sizes="48x48">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png?v=61">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png?v=61">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon.png?v=61">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=61">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Figtree:wght@400;500;600;700&family=Montserrat:wght@500&display=swap" rel="stylesheet">
<script>window.__MAY_CFG=${safeCfg};</script>
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>${SHARED_CSS}</style>
<script defer src="/analytics.js?v=2"></script>
</head>
<body>
${showProgress ? '<div class="rprog" id="rprog" aria-hidden="true"></div>' : ''}
<nav class="topnav"><div class="wrap">
  <a class="logo" href="/" aria-label="May Social Media, inicio"><img src="/msm.png" alt="May Social Media" height="36"><span class="sm">May<br>Social Media</span></a>
  <div class="links" id="links">
    <a href="/">Inicio</a>
    <a href="/servicios">Servicios</a>
    <a href="/planes">Planes</a>
    <a href="/metodo-voice">Método VOICE</a>
    <a href="/como-trabajo">Cómo trabajo</a>
    <a href="/sobre-mi">Sobre mí</a>
    <a href="/blog"${navCurrent === 'blog' ? ' aria-current="page"' : ''}>Blog</a>
    <a href="/#catalogo">Catálogo</a>
    <a href="/contacto">Hablemos</a>
  </div>
  <a class="ncart" id="ncart" href="/carrito" aria-label="Ver mi selección y conocernos"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg><span id="ccount">0</span></a>
  <button class="burger" id="burger" type="button" aria-label="Abrir menú" aria-expanded="false"><i></i><i></i><i></i></button>
</div></nav>
<main>${body}</main>
<div class="ctoast" id="ctoast" role="status" aria-live="polite"><span id="ctoast-msg">Añadido a tu selección ✓</span><a href="/carrito">Ver selección →</a></div>
<footer><div class="wrap fgrid">
  <a class="logo" href="/"><img src="/logo.png" alt="May Social Media" style="height:40px"></a>
  <div class="flinks" aria-label="Enlaces SEO y servicios en toda España">
    <a href="/metodo-voice">Método VOICE</a>
    <a href="/gestion-redes-sociales-espana">Redes sociales (toda España)</a>
    <a href="/edicion-reels-empresas">Edición de reels</a>
    <a href="/blog">Blog</a>
    <a href="/redes-sociales-guadalajara">Guadalajara</a>
    <a href="/redes-sociales-madrid">Madrid</a>
    <a href="/servicios">Servicios y precios</a>
    <a href="/planes">Planes</a>
    <button type="button" data-open-cookies>Cookies</button>
  </div>
</div></footer>
<script>
(function(){
  var b=document.getElementById('burger'),l=document.getElementById('links');
  if(b&&l)b.addEventListener('click',function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)});

  var nc=document.getElementById('ncart'),cc=document.getElementById('ccount'),toast=document.getElementById('ctoast'),tmsg=document.getElementById('ctoast-msg'),tt;
  function getCart(){try{var a=JSON.parse(localStorage.getItem('may-sel3')||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
  function setCart(a){try{localStorage.setItem('may-sel3',JSON.stringify(a))}catch(e){}}
  function syncCartUI(animate){
    var sel=getCart();
    if(cc)cc.textContent=sel.length;
    if(nc){
      nc.classList.toggle('has',sel.length>0);
      if(animate){nc.classList.remove('bump');void nc.offsetWidth;nc.classList.add('bump')}
    }
    document.querySelectorAll('[data-cart-id]').forEach(function(btn){
      var on=sel.indexOf(btn.dataset.cartId)!==-1;
      btn.classList.toggle('on',on);
      btn.setAttribute('aria-pressed',on);
      btn.textContent=on?'✓ En tu selección':(btn.dataset.cartLabel||'+ Añadir a mi selección');
    });
  }
  syncCartUI(false);
  document.addEventListener('click',function(e){
    var btn=e.target.closest('[data-cart-id]');
    if(!btn)return;
    var id=btn.dataset.cartId,sel=getCart();
    if(id.indexOf('p-')===0)sel=sel.filter(function(x){return x.indexOf('p-')!==0||x===id});
    var had=sel.indexOf(id)!==-1;
    sel=had?sel.filter(function(x){return x!==id}):sel.concat([id]);
    setCart(sel);
    syncCartUI(!had);
    if(window.mayTrack)window.mayTrack(had?'remove_from_cart':'add_to_cart',{item_id:id,item_name:btn.dataset.cartName||id,value:Number(btn.dataset.cartPrice||0),currency:'EUR'});
    if(!had&&toast&&tmsg){
      tmsg.textContent=(btn.dataset.cartName||'Servicio')+' añadido ✓';
      toast.classList.add('on');
      clearTimeout(tt);
      tt=setTimeout(function(){toast.classList.remove('on')},3400);
    }
  });

  var rp=document.getElementById('rprog');
  if(rp){
    window.addEventListener('scroll',function(){
      var h=document.documentElement.scrollHeight-window.innerHeight;
      rp.style.width=(h>0?Math.min(100,Math.max(0,(window.scrollY/h)*100)):0)+'%';
    },{passive:true});
  }
})();
</script>
</body>
</html>`;
}

function buildLocalPage({
  slug, city, badge, floatTitle, floatSub, areas, title, description,
  h1Html, intro, localText, photo, photoAlt, pillars, faqs, waMsg, cfg
}) {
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
        image: `${SITE_URL}${photo.split('?')[0]}`,
        telephone: '+34636095622',
        email: 'hola@maysocialmedia.es',
        priceRange: '€€',
        areaServed: areas.map(name => ({ '@type': 'Place', name })),
        sameAs: ['https://www.instagram.com/maysocialmedia/']
      },
      {
        '@type': 'Service',
        name: title.split(' · ')[0],
        serviceType: 'Gestión de redes sociales, community manager y grabación de reels',
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: areas.map(name => ({ '@type': 'Place', name })),
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'EUR',
          lowPrice: '25',
          highPrice: String(p360.price)
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: title.split(' · ')[0], item: canonical }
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
    <nav class="crumb" aria-label="Ruta"><a href="/">Inicio</a> <span>/</span> <span>${esc(badge)}</span></nav>
    <div class="kick">${esc(badge)}</div>
    <h1>${h1Html}</h1>
    <p class="lead">${esc(intro)}</p>
    <div class="cta">
      <a class="btn" href="${waLink(waMsg)}" target="_blank" rel="noopener">Reservar llamada gratis (30 min) →</a>
      <a class="btn gh" href="/servicios">Explorar catálogo completo</a>
    </div>
    <div class="pills">
      <span>Redes sin permanencia</span>
      <span>Trato directo con May</span>
      <span>Desde ${pEsencial.price} €/mes</span>
      <span>Online y presencial</span>
    </div>
  </div>
  <div class="hero-media">
    <div class="hero-frame">
      <img class="hero-img" src="${photo}" alt="${esc(photoAlt)}" width="768" height="1024">
      <span class="hero-chip">Respuesta &lt; 24 h</span>
    </div>
    <div class="hero-float">
      <span class="dot" aria-hidden="true"></span>
      <div><b>${esc(floatTitle)}</b><small>${esc(floatSub)}</small></div>
    </div>
  </div>
</div></header>

<div class="mstrip-sec"><div class="wrap mstrip">
  <div class="mitem"><b>30 min</b><span>Primera llamada gratis y sin compromiso</span></div>
  <div class="mitem"><b>48 horas</b><span>Propuesta clara con precio cerrado</span></div>
  <div class="mitem"><b>0 meses</b><span>Sin permanencia en los planes de redes</span></div>
  <div class="mitem"><b>Toda España</b><span>Online y desplazamientos a medida</span></div>
</div></div>

<section><div class="wrap">
  <div class="sechead">
    <div>
      <div class="kick">Qué hago por negocios en ${esc(city)}</div>
      <h2>Marketing pensado para <em>atraer clientes reales</em></h2>
    </div>
    <a class="btn gh sm-btn" href="/servicios">Ver los 50 servicios →</a>
  </div>
  <p class="lead">${esc(localText)}</p>
  <div class="grid3">
    ${pillars.map((p, idx) => `
      <article class="fcard">
        <div class="fcard-media">
          <img src="${p.img}" alt="${esc(p.title)}" loading="lazy" decoding="async" style="object-position:${p.pos || '50% 25%'}">
          <span class="fcard-num">0${idx + 1}</span>
          <span class="fcard-price">${esc(p.priceLabel)}</span>
        </div>
        <div class="fcard-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.text)}</p>
          <div class="fcard-foot">
            <button type="button" class="btn sm-btn add-btn" data-cart-id="${esc(p.cartId)}" data-cart-name="${esc(p.cartName)}" data-cart-price="${p.cartPrice}" data-cart-label="+ Añadir a mi selección" aria-pressed="false">+ Añadir a mi selección</button>
          </div>
        </div>
      </article>`).join('')}
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <div class="sechead">
    <div>
      <div class="kick">Precios claros</div>
      <h2>Planes mensuales <em>sin permanencia</em></h2>
    </div>
    <a class="btn gh sm-btn" href="/carrito">Ver mi selección →</a>
  </div>
  <p class="lead">Añade tu plan o combínalo con servicios sueltos sin pagar nada ahora y pasamos a conocernos para hablar del futuro de tu negocio. Precios sin IVA y 20 % dto. el primer mes con la oferta de Navidad.</p>
  ${renderPlanCards()}
</div></section>

<section><div class="wrap">
  <div class="kick">Negocios reales, contenido real</div>
  <h2>Ideal para <em>marcas cercanas y pymes</em></h2>
  <p class="lead">Adapto la estrategia, el diseño y los vídeos al ritmo y personalidad de tu sector — con contenidos propios y personalizados.</p>
  ${renderBizStrip()}
</div></section>

<section class="alt"><div class="wrap">
  <div class="kick">Dudas frecuentes</div>
  <h2>Preguntas antes de <em>empezar</em></h2>
  <div class="faq">
    ${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
  </div>
</div></section>

<section><div class="wrap">
  <div class="ctabox">
    <img class="cta-av" src="/img/avatar.jpg" alt="May, fundadora de May Social Media" width="76" height="76" loading="lazy">
    <div>
      <h2>¿Hablamos de tu negocio?</h2>
      <p>Reserva tu primera llamada gratis de 30 minutos para revisar tus redes, ver qué necesitas y enviarte una propuesta cerrada en 48 horas.</p>
    </div>
    <a class="btn" href="${waLink(waMsg)}" target="_blank" rel="noopener">Escribir a May →</a>
  </div>
</div></section>`;

  return renderLayout({ path, title, description, image: `${SITE_URL}${photo.split('?')[0]}`, jsonLd, body, cfg });
}

const GUIDES = [
  {
    slug: 'cuanto-cuesta-gestionar-redes-sociales',
    tag: 'Precios y planes',
    readTime: '4 min de lectura',
    title: 'Cuánto cuesta gestionar las redes sociales de un negocio (guía clara de precios)',
    metaTitle: 'Cuánto cuesta gestionar las redes sociales de un negocio · May Social Media',
    description: 'Descubre cuánto cuesta contratar gestión de redes sociales o un community manager para tu negocio en España, qué incluye cada tarifa y cómo elegir la opción más rentable.',
    image: '/img/tab-estrategia.jpg?v=3',
    coverPos: '50% 24%',
    excerpt: 'Qué incluye realmente llevar las redes de un negocio, rangos de precios reales en España y cómo saber si te compensa un plan mensual o servicios sueltos.',
    toc: [
      ['#que-influye', 'Qué influye de verdad en el precio'],
      ['#rangos-precios', 'Rangos de precios transparentes'],
      ['#que-compensa', 'Cómo saber qué opción te compensa']
    ],
    promo: {
      img: '/img/estrategia.jpg?v=2',
      title: 'Auditoría de redes sociales',
      price: '49 €',
      text: 'Reviso tus perfiles y te entrego un informe claro con los puntos fuertes, los puntos débiles y las mejoras recomendadas.',
      cartId: 's0-0',
      cartName: 'Auditoría de redes sociales',
      cartPrice: 49
    },
    content: () => `
      <p>Una de las preguntas que más me hacen dueños de negocios y pymes en España es: <strong>«¿Cuánto cuesta una gestión profesional de las redes sociales?»</strong>. Cuando buscas precios en internet suele pasar lo mismo: casi nadie publica tarifas claras o encuentras presupuestos de 50 € a 2.000 € al mes sin explicar la diferencia.</p>

      <h2 id="que-influye">Qué influye de verdad en el precio</h2>
      <p>No cuesta lo mismo publicar 8 fotos estáticas al mes que diseñar una estrategia, editar reels con ritmo, responder mensajes y analizar métricas cada mes. Los cinco factores que marcan la tarifa son:</p>
      <ul>
        <li><strong>Número de redes sociales:</strong> llevar solo Instagram no requiere el mismo trabajo que adaptar contenido a Instagram, TikTok y Facebook.</li>
        <li><strong>Formato del contenido:</strong> los <strong>reels y vídeos editados</strong> con subtítulos y buen ritmo dan mucho más alcance, pero llevan más horas de guion y montaje.</li>
        <li><strong>Material propio vs. grabación presencial:</strong> si grabas clips con tu móvil y yo los edito online para toda España, la inversión es menor; si me desplazo a grabar media jornada a tu negocio (habitualmente en Guadalajara y Madrid, y con desplazamiento a toda España acordando presupuesto), ahorras tiempo y subes el nivel visual.</li>
        <li><strong>Community management:</strong> responder comentarios y mensajes directos con el tono de tu marca convierte seguidores en citas o ventas.</li>
        <li><strong>Estrategia, anuncios y email:</strong> añadir campañas en Meta o newsletter mensual convierte tus redes en un sistema completo de captación.</li>
      </ul>

      <h2 id="rangos-precios">Rangos de precios transparentes en May Social Media</h2>
      <p>Como referencia, estos son mis tres planes mensuales sin permanencia (precios sin IVA):</p>
      <ul>
        <li><strong>Plan ${esc(pEsencial.name)} (desde ${pEsencial.price} €/mes):</strong> ${esc(pEsencial.for)} Incluye ${esc(pEsencial.items.join(', ').toLowerCase())}.</li>
        <li><strong>Plan ${esc(pCrece.name)} (desde ${pCrece.price} €/mes):</strong> ${esc(pCrece.for)} Incluye ${esc(pCrece.items.join(', ').toLowerCase())}.</li>
        <li><strong>Plan ${esc(p360.name)} (desde ${p360.price} €/mes):</strong> ${esc(p360.for)} Incluye ${esc(p360.items.join(', ').toLowerCase())}.</li>
      </ul>

      <div class="callout">
        <b>¿Y si todavía no quieres una cuota mensual?</b>
        Puedes empezar con servicios sueltos: una <strong>auditoría de redes sociales (49 €)</strong> para detectar los puntos de mejora, un <strong>pack de 4 reels editados (85 €)</strong> o el <strong>Pack Arranque (199 €)</strong> con estrategia, perfil optimizado y 10 plantillas editables para lanzar tu cuenta con orden.
      </div>

      <h2 id="que-compensa">Cómo saber qué opción te compensa</h2>
      <p>Si ahora mismo llevas semanas sin publicar por falta de tiempo, el <strong>Plan Esencial</strong> te devuelve presencia constante desde el primer mes. Si quieres crecer de verdad y atraer clientes nuevos, el vídeo es el formato más eficaz: el <strong>Plan Crecimiento</strong> con reels semanales suele ser la opción más equilibrada para comercios, clínicas, cafeterías, gimnasios y marcas de servicios.</p>
      <p>Y recuerda algo clave: <strong>valora bien las permanencias largas</strong>. En redes recomiendo constancia mínima de 3 meses para medir bien resultados, pero la continuidad debe basarse en la calidad del trabajo, no en un contrato.</p>`
  },
  {
    slug: 'ideas-reels-negocios-locales',
    tag: 'Vídeo y reels',
    readTime: '4 min de lectura',
    title: 'Ideas de reels para negocios que funcionan (sin recurrir a tendencias ni bailes)',
    metaTitle: 'Ideas de reels para negocios locales que funcionan · May Social Media',
    description: '7 formatos de reels fáciles y efectivos para comercios, restaurantes, clínicas, gimnasios y marcas. Atrae clientes en Instagram y TikTok mostrando tu trabajo.',
    image: '/img/tab-video.jpg?v=3',
    coverPos: '50% 22%',
    excerpt: 'Siete formatos probados para que cafeterías, tiendas, gimnasios, clínicas y servicios ganen alcance real en Instagram y TikTok enseñando su trabajo.',
    toc: [
      ['#7-ideas', '7 ideas de reels que funcionan'],
      ['#sin-tiempo', '¿Sin tiempo para grabar o editar?']
    ],
    promo: {
      img: '/img/edicion-video.jpg',
      title: 'Pack de 4 reels editados',
      price: '85 €',
      text: 'Me envías tus clips desde cualquier punto de España y te entrego 4 reels con cortes, subtítulos, música y portada.',
      cartId: 's2-1',
      cartName: 'Pack de 4 reels',
      cartPrice: 85
    },
    content: () => `
      <p>Muchos dueños de negocios frenan con el vídeo porque piensan que hacer reels significa bailar o seguir cada tendencia. <strong>Nada más lejos de la realidad.</strong> Los vídeos que más clientes traen a un negocio son los que enseñan cómo trabajas de verdad.</p>

      <h2 id="7-ideas">7 ideas de reels que funcionan en casi cualquier negocio</h2>
      <ol>
        <li><strong>El «antes y después» en 10 segundos:</strong> perfecto para talleres, lavaderos, peluquerías, clínicas estéticas, reformas o decoración. Empieza enseñando el resultado final durante 2 segundos para enganchar, y luego el proceso rápido.</li>
        <li><strong>Un día preparando tu apertura (detrás de cámaras):</strong> abrir la persiana, preparar el café, colocar el género o montar el estudio genera cercanía inmediata.</li>
        <li><strong>Responde la pregunta que te hacen todos los días:</strong> si tus clientes siempre dudan sobre precios, cuidados, tiempos o qué elegir, graba un vídeo de 25 segundos resolviéndolo con claridad.</li>
        <li><strong>Aclara un mito de tu sector:</strong> «3 errores que arruinan…» o «Lo que nadie te cuenta antes de…». Posiciona tu marca como experta en segundos.</li>
        <li><strong>Presenta al equipo y tu historia:</strong> las personas confían en personas. Contar en 30 segundos quién está detrás multiplica la confianza.</li>
        <li><strong>Detalle de producto en primer plano (textura o detalle):</strong> planos cortos bien iluminados, cortes rápidos cada 1,5–2 segundos y un texto claro en pantalla explicando qué es y dónde encontrarte.</li>
        <li><strong>Prueba social real:</strong> un cliente satisfecho, un pedido saliendo o una reseña real convertida en vídeo corto explicando el caso.</li>
      </ol>

      <div class="callout">
        <b>Truco de edición que marca la diferencia</b>
        Muchas personas ven los reels sin sonido. Usa siempre <strong>subtítulos claros en pantalla</strong>, un gancho visual en los primeros 2 segundos y palabras clave de tu sector y ciudad en el texto para que el algoritmo te muestre a tus clientes ideales.
      </div>

      <h2 id="sin-tiempo">¿Sin tiempo para grabar o editar?</h2>
      <p>Si ya tienes clips en el móvil, edito cada reel suelto por <strong>25 €</strong> (o <strong>pack de 4 reels por 85 €</strong> con cortes, subtítulos, música y portada, para toda España). Y si prefieres grabación presencial, voy media jornada a tu negocio con <strong>4 reels editados por 180 €</strong> en Guadalajara y Madrid, y también me desplazo a cualquier punto de España acordando presupuesto.</p>`
  },
  {
    slug: 'optimizar-ficha-google-negocio',
    tag: 'Presencia local',
    readTime: '3 min de lectura',
    title: 'Cómo optimizar la ficha de Google de tu negocio para salir primero en el mapa',
    metaTitle: 'Cómo optimizar tu ficha de Google (Google Business Profile) · May Social Media',
    description: 'Checklist práctica para optimizar tu Perfil de Empresa en Google, aparecer arriba en Google Maps y conseguir más llamadas y visitas a tu negocio.',
    image: '/img/tab-publicidad.jpg?v=3',
    coverPos: '50% 24%',
    excerpt: 'Checklist paso a paso para poner a punto tu Perfil de Empresa en Google y captar clientes que ya están buscando lo que vendes.',
    toc: [
      ['#checklist', 'Checklist en 6 pasos para mejorar tu ficha'],
      ['#combinar', 'Cómo combinar Google Maps y redes sociales']
    ],
    promo: {
      img: '/img/plan-redes.jpg?v=2',
      title: 'Ficha de Google optimizada',
      price: '50 €',
      text: 'Dejo tu Perfil de Empresa en Google completo con categorías, descripción, servicios y fotos ordenadas (pago único).',
      cartId: 's5-1',
      cartName: 'Ficha de Google optimizada',
      cartPrice: 50
    },
    content: () => `
      <p>Cuando alguien busca en el móvil <em>«cafetería cerca de mí»</em>, <em>«fisioterapeuta»</em> o <em>«gimnasio»</em> en su ciudad, lo primero que ve no son las webs: es el <strong>mapa de Google con 3 negocios destacados</strong>. Si tu ficha está a medias o sin actualizar, estás perdiendo clientes con intención de compra.</p>

      <h2 id="checklist">Checklist en 6 pasos para mejorar tu ficha hoy mismo</h2>
      <ol>
        <li><strong>Elige bien la categoría principal y secundarias:</strong> es el factor que más pesa para salir en búsquedas. Sé lo más específico posible (mejor «Agencia de marketing» o «Clínica dental» que algo genérico).</li>
        <li><strong>Completa horarios, teléfono, WhatsApp y web:</strong> coherencia total entre tu ficha, tu web y tus redes sociales. Mantén actualizados los festivos para que Google no penalice tu ficha.</li>
        <li><strong>Redacta una descripción natural con tu servicio y zona:</strong> explica en los primeros 250 caracteres qué haces, para quién y dónde trabajas.</li>
        <li><strong>Sube fotos reales cada mes:</strong> fachada (para que te reconozcan al llegar), interior, equipo trabajando y productos. Las fichas con fotos reales recientes reciben muchos más clics en «Cómo llegar» y «Llamar».</li>
        <li><strong>Añade tus servicios con descripción y precio orientativo:</strong> Google lee esos campos y los usa para mostrarte en búsquedas concretas.</li>
        <li><strong>Pide y responde TODAS las reseñas:</strong> comparte el enlace directo de reseñas por WhatsApp a tus clientes satisfechos y responde siempre usando un tono cercano (mencionando de forma natural el servicio que contrataron).</li>
      </ol>

      <div class="callout">
        <b>¿Prefieres delegar la optimización?</b>
        En May Social Media dejo tu <strong>ficha de Google optimizada por 50 €</strong> (pago único, para negocios de toda España): categorías, descripción pensada para posicionar, servicios, fotos ordenadas y consejos para multiplicar tus reseñas.
      </div>

      <h2 id="combinar">Cómo combinar Google Maps y redes sociales</h2>
      <p>Combinar una ficha de Google cuidada con unas redes sociales activas hace que cuando un cliente te encuentre en el mapa y busque tu Instagram para comprobar tu fiabilidad, <strong>te elija sin dudarlo</strong>.</p>`
  }
];

function renderBlogIndex(cfg) {
  const path = '/blog';
  const title = 'Blog de marketing y redes sociales para negocios · May Social Media';
  const description = 'Artículos y consejos prácticos divididos por secciones: precios y planes, ideas de reels y presencia local en Google. Por May Social Media.';
  const sections = [...new Set(GUIDES.map(g => g.tag))];
  const featured = GUIDES[0];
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
<header class="bh"><div class="wrap">
  <span class="bh-ghost" aria-hidden="true">Blog</span>
  <nav class="crumb" aria-label="Ruta"><a href="/">Inicio</a> <span>/</span> <span>Blog</span></nav>
  <div class="bh-kick"><i></i>Blog de May Social Media</div>
  <h1>Marketing y redes sociales, <em>explicado claro</em></h1>
  <p class="bh-lead">Guías visuales, ideas de reels y consejos prácticos para negocios que quieren atraer clientes de forma eficiente.</p>
  <div class="bh-wave" aria-hidden="true">${Array.from({length:42},(_,i)=>`<i style="--h:${18+((i*37)%9)*9}%;--d:${(i%7)*.12}s"></i>`).join('')}</div>
  <a class="bh-feat" href="/blog/${featured.slug}">
    <div class="bh-feat-media"><img src="${featured.image}" alt="${esc(featured.title)}" width="768" height="1024"></div>
    <div class="bh-feat-body">
      <span class="bh-pill">Destacado · ${esc(featured.tag)}</span>
      <h2>${esc(featured.title)}</h2>
      <p>${esc(featured.excerpt)}</p>
      <span class="bh-go">Leer artículo · ${esc(featured.readTime)} <b>→</b></span>
    </div>
  </a>
</div></header>

<section class="bl"><div class="wrap">
  <div class="bl-head">
    <div>
      <div class="kick">Explora por sección</div>
      <h2>Todos los <em>artículos</em></h2>
    </div>
    <div class="bfilter" id="bfilter" role="group" aria-label="Secciones del blog">
      <button type="button" data-sec="all" aria-pressed="true">Todos <span>${GUIDES.length}</span></button>
      ${sections.map(s => `<button type="button" data-sec="${esc(s)}" aria-pressed="false">${esc(s)} <span>${GUIDES.filter(g=>g.tag===s).length}</span></button>`).join('')}
    </div>
  </div>
  <div class="bl-list" id="blist">
    ${GUIDES.map((g,i) => `
      <a class="bl-row" href="/blog/${g.slug}" data-sec="${esc(g.tag)}">
        <span class="bl-n" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
        <div class="bl-b">
          <span class="bl-tag">${esc(g.tag)} · ${esc(g.readTime)}</span>
          <h3>${esc(g.title)}</h3>
          <p>${esc(g.excerpt)}</p>
        </div>
        <div class="bl-img"><img src="${g.image}" alt="" loading="lazy" decoding="async" style="object-position:${g.coverPos || '50% 24%'}"></div>
        <span class="bl-go" aria-hidden="true">→</span>
      </a>`).join('')}
  </div>
  <script>
  (function(){
    var f=document.getElementById('bfilter'),cards=[].slice.call(document.querySelectorAll('#blist .bl-row'));
    if(!f)return;
    f.addEventListener('click',function(e){
      var b=e.target.closest('button[data-sec]');if(!b)return;
      var sec=b.dataset.sec;
      f.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      cards.forEach(function(c){c.hidden=sec!=='all'&&c.dataset.sec!==sec});
      if(window.mayTrack)window.mayTrack('blog_filter',{section:sec});
    });
  })();
  </script>
</div></section>

<section class="alt"><div class="wrap">
  <div class="kick">Servicios para toda España</div>
  <h2>Online en cualquier ciudad y <em>grabación presencial</em></h2>
  <p class="lead">Elige el servicio que mejor encaje con tu negocio: gestión mensual, edición de reels a distancia o jornadas presenciales.</p>
  <div class="grid4">
    <a class="card gcard" href="/gestion-redes-sociales-espana">
      <div class="gcard-media"><img src="/img/tab-estrategia.jpg?v=3" alt="Gestión de redes en toda España" loading="lazy"><span class="gcard-badge">Nacional</span></div>
      <div class="gcard-body"><h3>Redes sociales en toda España</h3><p style="margin:0;color:var(--soft);font-size:14.5px">Gestión online cada mes y desplazamientos acordando presupuesto.</p><span class="go">Ver servicio →</span></div>
    </a>
    <a class="card gcard" href="/edicion-reels-empresas">
      <div class="gcard-media"><img src="/img/tab-video.jpg?v=3" alt="Edición de reels para empresas" loading="lazy"><span class="gcard-badge">Vídeo</span></div>
      <div class="gcard-body"><h3>Edición y grabación de reels</h3><p style="margin:0;color:var(--soft);font-size:14.5px">Desde 25 €/reel o pack de 4 por 85 € para marcas de toda España.</p><span class="go">Ver reels →</span></div>
    </a>
    <a class="card gcard" href="/redes-sociales-guadalajara">
      <div class="gcard-media"><img src="/img/tab-redes.jpg?v=3" alt="Redes sociales en Guadalajara" loading="lazy"><span class="gcard-badge">Presencial</span></div>
      <div class="gcard-body"><h3>Redes sociales en Guadalajara</h3><p style="margin:0;color:var(--soft);font-size:14.5px">Estrategia, gestión y grabación en tu local en Guadalajara.</p><span class="go">Ver Guadalajara →</span></div>
    </a>
    <a class="card gcard" href="/redes-sociales-madrid">
      <div class="gcard-media"><img src="/img/grabando.jpg" alt="Redes sociales en Madrid" loading="lazy"><span class="gcard-badge">Presencial</span></div>
      <div class="gcard-body"><h3>Redes sociales en Madrid</h3><p style="margin:0;color:var(--soft);font-size:14.5px">Planes sin permanencia y grabación de vídeo en Madrid.</p><span class="go">Ver Madrid →</span></div>
    </a>
  </div>
</div></section>`;

  return renderLayout({ path, title, description, navCurrent: 'blog', jsonLd, body, cfg });
}

function renderBlogArticle(g, cfg) {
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
<header class="hero bh bh-art"><div class="wrap hero-grid">
  <div>
    <nav class="crumb" aria-label="Ruta"><a href="/">Inicio</a> <span>/</span> <a href="/blog">Blog</a> <span>/</span> <span>${esc(g.tag)}</span></nav>
    <div class="bh-kick"><i></i>${esc(g.tag)} · ${esc(g.readTime)}</div>
    <h1>${esc(g.title)}</h1>
    <p class="lead">${esc(g.excerpt)}</p>
    <div class="author-chip">
      <img src="/img/avatar.jpg" alt="May" width="40" height="40">
      <div><b>Escrito por May</b><small>Marketing y Publicidad · May Social Media</small></div>
    </div>
  </div>
  <div class="hero-media">
    <div class="hero-frame">
      <img class="hero-img" src="${g.image}" alt="${esc(g.title)}" width="768" height="1024">
    </div>
  </div>
</div></header>

<section class="bart"><div class="wrap art-grid">
  <article class="prose">
    ${g.content()}
  </article>
  <aside class="aside-col" aria-label="Resumen y servicio recomendado">
    <div class="aside-box">
      <h4>En este artículo</h4>
      <ul class="toc">
        ${(g.toc || []).map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('')}
      </ul>
    </div>
    ${g.promo ? `
    <div class="aside-box svc-mini">
      <img src="${g.promo.img}" alt="${esc(g.promo.title)}" loading="lazy" decoding="async">
      <div class="svc-mini-in">
        <span class="tag">Servicio recomendado</span>
        <div class="svc-mini-top">
          <h4 style="margin:0">${esc(g.promo.title)}</h4>
          <strong>${esc(g.promo.price)}</strong>
        </div>
        <p>${esc(g.promo.text)}</p>
        <button type="button" class="btn sm-btn add-btn" data-cart-id="${esc(g.promo.cartId)}" data-cart-name="${esc(g.promo.cartName)}" data-cart-price="${g.promo.cartPrice}" data-cart-label="+ Añadir a mi selección" aria-pressed="false">+ Añadir a mi selección</button>
        <a class="plan-link" href="/servicios">Ver todos los servicios →</a>
      </div>
    </div>` : ''}
  </aside>
</div></section>
<script>
(function(){var ls=[].slice.call(document.querySelectorAll('.toc a'));if(!ls.length||!('IntersectionObserver' in window))return;
var m={};ls.forEach(function(a){var t=document.getElementById(a.getAttribute('href').slice(1));if(t)m[t.id]=a});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&m[e.target.id]){ls.forEach(function(x){x.classList.remove('on')});m[e.target.id].classList.add('on')}})},{rootMargin:'-20% 0px -70% 0px'});Object.keys(m).forEach(function(id){io.observe(document.getElementById(id))});
})();
</script>

<section class="alt"><div class="wrap">
  <div class="ctabox">
    <img class="cta-av" src="/img/avatar.jpg" alt="May" width="76" height="76" loading="lazy">
    <div>
      <h2>¿Quieres que lo apliquemos a tu negocio?</h2>
      <p>Cuéntame a qué te dedicas en una primera llamada gratis de 30 minutos y en 48 h te envío una propuesta clara con precio cerrado.</p>
    </div>
    <a class="btn" href="${waLink('Hola May, acabo de leer tu artículo en el blog y me gustaría hablar de mi negocio.')}" target="_blank" rel="noopener">Hablar con May →</a>
  </div>
  <h2 style="margin-top:48px">Más artículos del <em>blog</em></h2>
  <div class="grid2">
    ${others.map(o => `
      <a class="card gcard" href="/blog/${o.slug}">
        <div class="gcard-media">
          <img src="${o.image}" alt="${esc(o.title)}" loading="lazy" decoding="async" style="object-position:${o.coverPos || '50% 24%'}">
          <span class="gcard-badge">${esc(o.tag)}</span>
        </div>
        <div class="gcard-body">
          <span class="meta">${esc(o.readTime)}</span>
          <h3>${esc(o.title)}</h3>
          <p style="margin:0;color:var(--soft)">${esc(o.excerpt)}</p>
          <span class="go">Leer artículo →</span>
        </div>
      </a>`).join('')}
  </div>
</div></section>`;

  return renderLayout({
    path,
    title: g.metaTitle,
    description: g.description,
    image: `${SITE_URL}${g.image.split('?')[0]}`,
    navCurrent: 'blog',
    showProgress: true,
    jsonLd,
    body,
    cfg
  });
}

const LOCAL_PAGES = {
  '/gestion-redes-sociales-espana': cfg => buildLocalPage({
    slug: 'gestion-redes-sociales-espana',
    city: 'toda España',
    badge: 'Servicios para toda España',
    floatTitle: 'Online + desplazamientos',
    floatSub: 'En cualquier ciudad de España',
    areas: ['España', 'Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Guadalajara', 'Bilbao', 'Málaga', 'Zaragoza'],
    title: 'Gestión de redes sociales para negocios en toda España · May Social Media',
    description: 'Gestión profesional de redes sociales, community manager y marketing digital para negocios y pymes en toda España. Online y con desplazamiento presencial bajo presupuesto. Desde 149 €/mes sin permanencia.',
    h1Html: 'Gestión de redes sociales para negocios en <em>toda España</em>',
    intro: 'Gestiono el marketing y las redes sociales de negocios, marcas y pymes de cualquier punto de España: estrategia, diseño, edición de reels, anuncios y trato directo conmigo. Online cada mes, y también me desplazo a grabar a tu ciudad acordando presupuesto.',
    localText: 'No importa en qué ciudad esté tu negocio: trabajamos con una metodología ágil 100 % online (llamada inicial, calendario mensual para tu aprobación, edición de tus vídeos e informe de métricas), y si necesitas una jornada de grabación presencial en tu local o evento, me desplazo a cualquier punto de España con presupuesto cerrado.',
    photo: '/img/tab-estrategia.jpg?v=3',
    photoAlt: 'May Social Media diseñando estrategias de redes sociales para negocios en toda España',
    waMsg: 'Hola May, tengo un negocio y me gustaría información sobre gestión de redes sociales para toda España.',
    pillars: [
      {
        img: '/img/plan-redes.jpg?v=2',
        pos: '50% 22%',
        priceLabel: 'Desde 130 €/mes',
        title: 'Gestión de redes y estrategia',
        text: 'Textos, hashtags y programación de 12 publicaciones al mes con tus fotos y vídeos. Con diseño, reels o respuesta a mensajes, tienes planes desde 149 €.',
        cartId: 's1-0',
        cartName: 'Gestión de una red social',
        cartPrice: 130
      },
      {
        img: '/img/edicion-video.jpg',
        pos: '50% 25%',
        priceLabel: 'Pack 4 · 85 €',
        title: 'Edición y grabación de reels',
        text: 'Me envías tus clips por Drive o WhatsApp desde cualquier ciudad de España, o me desplazo a grabar a tu local acordando presupuesto.',
        cartId: 's2-1',
        cartName: 'Pack de 4 reels',
        cartPrice: 85
      },
      {
        img: '/img/estrategia.jpg?v=2',
        pos: '45% 25%',
        priceLabel: '90 €/mes',
        title: 'Publicidad en Meta y Google',
        text: 'Campañas en Instagram y Facebook segmentadas a tu público ideal y ficha de Google optimizada (50 €) para captar clientes cada semana.',
        cartId: 's5-0',
        cartName: 'Campaña de anuncios en Meta',
        cartPrice: 90
      }
    ],
    faqs: [
      ['¿Cómo funciona la gestión de redes sociales online en toda España?', 'Empezamos con una videollamada gratis de 30 minutos para conocer tu negocio. En 48 h te envío propuesta cerrada; cada mes preparo estrategia, diseños, textos y reels, los apruebas y los publico y mido resultados contigo.'],
      ['¿Puedes desplazarte fuera de Madrid y Guadalajara para grabar?', 'Sí. Puedo desplazarme a cualquier punto de España para grabar contenido en tu local o cubrir un evento acordando el presupuesto de desplazamiento previamente.'],
      ['¿Qué precios tienen los planes mensuales?', `Plan Esencial desde ${pEsencial.price} €/mes (1 red social), Plan Crecimiento desde ${pCrece.price} €/mes (2 redes con 4 reels editados) y Marketing 360 desde ${p360.price} €/mes (3 redes, 6 reels, newsletter y anuncios en Meta). Todos sin permanencia y precios sin IVA.`],
      ['¿Trabajas con cualquier sector?', 'Sí: comercios, hostelería, clínicas, gimnasios, belleza, marcas personales, tiendas online y servicios profesionales en toda España.']
    ],
    cfg
  }),
  '/edicion-reels-empresas': cfg => buildLocalPage({
    slug: 'edicion-reels-empresas',
    city: 'toda España',
    badge: 'Vídeo vertical y reels · Toda España',
    floatTitle: 'Desde 25 €/reel',
    floatSub: 'Pack de 4 reels por 85 €',
    areas: ['España'],
    title: 'Edición y grabación de reels para empresas y marcas en España · May Social Media',
    description: 'Servicio de edición de reels y vídeos cortos para Instagram y TikTok en toda España (desde 25 €/reel o pack de 4 por 85 €). También grabación presencial con desplazamiento.',
    h1Html: 'Edición y grabación de <em>reels para empresas</em> en toda España',
    intro: 'Convierto los clips de tu móvil o grabo directamente en tu negocio para crear reels con ritmo, subtítulos, música y portada orientados a ampliar tu alcance en Instagram y TikTok.',
    localText: 'El vídeo vertical es el formato que más clientes nuevos atrae hoy, pero la edición requiere tiempo y experiencia. Me envías tus clips desde cualquier punto de España por Drive o WhatsApp y recibes tus reels listos para publicar — o pactamos una jornada de grabación presencial en tu empresa en cualquier ciudad.',
    photo: '/img/tab-video.jpg?v=3',
    photoAlt: 'May Social Media editando y produciendo reels para empresas en España',
    waMsg: 'Hola May, me interesa el servicio de edición o grabación de reels para mi negocio.',
    pillars: [
      {
        img: '/img/edicion-video.jpg',
        pos: '50% 25%',
        priceLabel: '25 € / reel',
        title: 'Edición de reel con tu material',
        text: 'A partir de tus clips grabados con el móvil, creo en un reel con ritmo, cortes limpios, subtítulos cuidados, música y portada.',
        cartId: 's2-0',
        cartName: 'Edición de reel',
        cartPrice: 25
      },
      {
        img: '/img/tab-video.jpg?v=3',
        pos: '50% 22%',
        priceLabel: 'Pack 4 · 85 €',
        title: 'Pack mensual de 4 reels',
        text: 'Cuatro reels editados al mes para mantener tu cuenta de Instagram y TikTok activa y constante cada semana.',
        cartId: 's2-1',
        cartName: 'Pack de 4 reels',
        cartPrice: 85
      },
      {
        img: '/img/grabando.jpg',
        pos: '50% 25%',
        priceLabel: 'Desde 180 €',
        title: 'Grabación presencial + 4 reels',
        text: 'Media jornada grabando tu local, equipo y producto (Guadalajara y Madrid, y desplazamientos a toda España acordando presupuesto).',
        cartId: 's2-2',
        cartName: 'Grabación y edición en tu negocio',
        cartPrice: 180
      }
    ],
    faqs: [
      ['¿Cuánto cuesta editar reels para mi empresa?', 'Un reel suelto editado con tu material cuesta 25 € (cortes, subtítulos, música y portada), y el pack de 4 reels al mes cuesta 85 €. Para vídeo largo (YouTube o web, hasta 15 min) son 60 €. Precios sin IVA.'],
      ['¿Cómo te envío mis vídeos si estoy en otra ciudad de España?', 'Creamos una carpeta compartida en Google Drive (o por WhatsApp/WeTransfer) donde subes tus clips sin editar y yo te devuelvo los reels listos con guion de portada y copy sugerido.'],
      ['¿También puedes venir a grabar a mi empresa?', 'Sí. En Guadalajara y Madrid media jornada de grabación + 4 reels editados cuesta 180 €, y puedo desplazarme a cualquier otra ciudad de España acordando un presupuesto cerrado.'],
      ['¿Me ayudas con las ideas y qué grabar?', 'Sí, antes de grabar te doy indicaciones sencillas de qué planos hacer con tu móvil (luz, encuadre y frases clave) para que el resultado quede profesional sin perder tiempo.']
    ],
    cfg
  }),
  '/redes-sociales-guadalajara': cfg => buildLocalPage({
    slug: 'redes-sociales-guadalajara',
    city: 'Guadalajara',
    badge: 'Marketing y redes en Guadalajara',
    floatTitle: 'Grabación en tu local',
    floatSub: 'Guadalajara y Corredor del Henares',
    areas: ['Guadalajara', 'Azuqueca de Henares', 'Alovera', 'Cabanillas del Campo', 'Marchamalo', 'Corredor del Henares'],
    title: 'Gestión de redes sociales y marketing en Guadalajara · May Social Media',
    description: 'Community manager y gestión de redes sociales en Guadalajara sin permanencia. Grabación de reels en tu negocio, estrategia, diseño y anuncios desde 149 €/mes.',
    h1Html: 'Gestión de redes sociales y marketing en <em>Guadalajara</em>',
    intro: 'Ayudo a comercios, restaurantes, clínicas, gimnasios y profesionales de Guadalajara y el Corredor del Henares a tener redes activas, vídeos grabados en su local y clientes nuevos cada mes.',
    localText: 'Con May Social Media tratas directamente conmigo: me desplazo a tu local en Guadalajara para grabar tu actividad, preparo el calendario y me encargo de publicar, responder y medir resultados.',
    photo: '/img/tab-redes.jpg?v=3',
    photoAlt: 'May Social Media gestionando redes sociales para negocios en Guadalajara',
    waMsg: 'Hola May, tengo un negocio en Guadalajara y me gustaría información sobre gestión de redes sociales.',
    pillars: [
      {
        img: '/img/plan-redes.jpg?v=2',
        pos: '50% 22%',
        priceLabel: 'Desde 130 €/mes',
        title: 'Gestión de redes y estrategia',
        text: 'Textos, hashtags y programación de 12 publicaciones al mes con tus fotos y vídeos. Con diseño, reels o respuesta a mensajes, tienes planes desde 149 €.',
        cartId: 's1-0',
        cartName: 'Gestión de una red social',
        cartPrice: 130
      },
      {
        img: '/img/grabando.jpg',
        pos: '50% 22%',
        priceLabel: '180 € · 4 reels',
        title: 'Grabación en tu negocio',
        text: 'Voy media jornada a tu local en Guadalajara o Corredor del Henares para grabar contenido real y entregarte 4 reels editados.',
        cartId: 's2-2',
        cartName: 'Grabación y edición en tu negocio',
        cartPrice: 180
      },
      {
        img: '/img/tab-publicidad.jpg?v=3',
        pos: '50% 24%',
        priceLabel: '50 € pago único',
        title: 'Ficha de Google y anuncios',
        text: 'Optimizo tu ficha de Google para salir arriba en el mapa de Guadalajara y gestiono campañas locales en Instagram y Facebook.',
        cartId: 's5-1',
        cartName: 'Ficha de Google optimizada',
        cartPrice: 50
      }
    ],
    faqs: [
      ['¿Te desplazas a grabar a negocios de toda Guadalajara?', 'Sí, me desplazo a Guadalajara capital, Azuqueca de Henares, Alovera, Cabanillas del Campo, Marchamalo y alrededores del Corredor del Henares.'],
      ['¿Cuánto cuesta la gestión de las redes sociales de un negocio en Guadalajara?', 'Los planes mensuales empiezan en 149 €/mes sin permanencia (Plan Esencial), desde 299 €/mes con reels editados (Plan Crecimiento) y desde 549 €/mes para marketing completo (Marketing 360). También puedes contratar grabación y 4 reels sueltos por 180 €.'],
      ['¿Hay permanencia en los planes?', 'En los planes de redes, no: puedes cancelar o cambiar de plan avisando con 15 días de antelación.'],
      ['¿Apruebo el contenido antes de publicarlo?', 'Siempre. Te envío el calendario y las piezas para tu aprobación antes de publicarlas.']
    ],
    cfg
  }),
  '/redes-sociales-madrid': cfg => buildLocalPage({
    slug: 'redes-sociales-madrid',
    city: 'Madrid',
    badge: 'Marketing y reels en Madrid',
    floatTitle: 'Sesiones presenciales',
    floatSub: 'Madrid y Corredor del Henares',
    areas: ['Madrid', 'Alcalá de Henares', 'Torrejón de Ardoz', 'Coslada', 'San Fernando de Henares', 'Comunidad de Madrid'],
    title: 'Gestión de redes sociales y grabación de reels en Madrid · May Social Media',
    description: 'Gestión de redes sociales, community manager y grabación de reels en tu local en Madrid y Corredor del Henares. Planes desde 149 €/mes sin permanencia.',
    h1Html: 'Gestión de redes sociales y reels en <em>Madrid</em>',
    intro: 'Gestiono las redes sociales y el marketing de pymes y negocios locales en Madrid y el Corredor del Henares: estrategia clara, edición profesional y grabación presencial en tu local.',
    localText: 'En un mercado tan competitivo como Madrid, publicar sin una estrategia no es suficiente. Trabajo con pocos negocios a la vez para conocer bien tu marca, grabar contenido auténtico en tu espacio y convertir tus perfiles de Instagram y TikTok en un escaparate que atraiga reservas y clientes.',
    photo: '/img/tab-video.jpg?v=3',
    photoAlt: 'May Social Media grabando y editando reels para negocios en Madrid',
    waMsg: 'Hola May, tengo un negocio en Madrid y me gustaría hablar sobre gestión de redes sociales y reels.',
    pillars: [
      {
        img: '/img/grabando.jpg',
        pos: '50% 22%',
        priceLabel: '180 € · 4 reels',
        title: 'Grabación de reels en Madrid',
        text: 'Media jornada grabando en tu local de Madrid o Corredor del Henares con entrega de 4 reels editados, subtítulos y portada.',
        cartId: 's2-2',
        cartName: 'Grabación y edición en tu negocio',
        cartPrice: 180
      },
      {
        img: '/img/plan-redes.jpg?v=2',
        pos: '50% 22%',
        priceLabel: 'Desde 130 €/mes',
        title: 'Gestión mensual y community',
        text: 'Textos, hashtags y programación de 12 publicaciones al mes con tus fotos y vídeos. Con diseño, reels o respuesta a mensajes, tienes planes desde 149 €.',
        cartId: 's1-0',
        cartName: 'Gestión de una red social',
        cartPrice: 130
      },
      {
        img: '/img/estrategia.jpg?v=2',
        pos: '45% 25%',
        priceLabel: '90 €/mes',
        title: 'Campañas en Meta Ads',
        text: 'Anuncios segmentados por barrio o código postal en Madrid para captar citas, reservas y mensajes por WhatsApp.',
        cartId: 's5-0',
        cartName: 'Campaña de anuncios en Meta',
        cartPrice: 90
      }
    ],
    faqs: [
      ['¿En qué zonas de Madrid grabas contenido presencial?', 'Me desplazo tanto a Madrid capital como al Corredor del Henares (Alcalá de Henares, Torrejón de Ardoz, Coslada, San Fernando) y municipios cercanos.'],
      ['¿Puedo contratar solo la grabación y edición de reels en Madrid?', 'Sí. El servicio de grabación en tu negocio (media jornada) con 4 reels editados cuesta 180 € (sin IVA), y si prefieres enviarme tus propios vídeos, el pack de 4 reels editados cuesta 85 €.'],
      ['¿También gestionas campañas de anuncios en Instagram y Facebook?', 'Sí, está incluido en el Plan Marketing 360 (desde 549 €/mes) o como servicio independiente (90 €/mes de gestión; la inversión publicitaria la pagas directamente a Meta).'],
      ['¿Cómo empezamos?', 'Hacemos una llamada gratis de 30 minutos para conocer tu negocio y en 48 horas recibes una propuesta clara con precio cerrado y condiciones por escrito.']
    ],
    cfg
  })
};

export const SEO_PAGE_PATHS = [
  ...Object.keys(LOCAL_PAGES),
  '/blog',
  ...GUIDES.map(g => `/blog/${g.slug}`)
];

export function renderExtraSeoPage(pathname, cfg = {}) {
  if (LOCAL_PAGES[pathname]) return LOCAL_PAGES[pathname](cfg);
  if (pathname === '/blog') return renderBlogIndex(cfg);
  if (pathname.startsWith('/blog/')) {
    const slug = pathname.slice('/blog/'.length);
    const guide = GUIDES.find(g => g.slug === slug);
    if (guide) return renderBlogArticle(guide, cfg);
  }
  return null;
}
