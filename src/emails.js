// Correos con la marca: aviso a May (avisoHtml) y confirmación al cliente (confirmacion).
// HTML para email: tablas y estilos en línea, porque Gmail y Outlook ignoran casi todo lo demás.
const WEB = 'https://maysocialmedia.es';
const WA = '34636095622';
const TINTA = '#35102C', ROSA = '#F7C9DA', PALO = '#FDE3EE', FRAMBUESA = '#C2185B', GRIS = '#6B4A62';
const SERIF = "Fraunces,Georgia,'Times New Roman',serif", SANS = 'Figtree,Arial,Helvetica,sans-serif';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const eur = n => n.toLocaleString('es-ES') + ' €';
const CANAL = { llamada: 'Llamada', videollamada: 'Videollamada', whatsapp: 'WhatsApp', email: 'Email' };
export const esEmail = s => /^[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}$/i.test(s || '');
const cita = p => [CANAL[p.canal] || p.canal, p.dia, p.franja].filter(Boolean).join(' · ');

// El nombre lo escribe cualquiera en el formulario: si lleva un enlace o es raro, no se repite en el correo
const nombrePila = s => {
  const n = String(s || '').trim().split(/\s+/)[0] || '';
  return /^[\p{L}'’-]{2,20}$/u.test(n) ? n[0].toLocaleUpperCase('es') + n.slice(1) : '';
};

const boton = (href, txt, fondo = TINTA, color = '#FFFFFF') =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${fondo}" style="background:${fondo};border:1px solid ${TINTA};border-bottom:4px solid ${FRAMBUESA};border-radius:8px"><a href="${esc(href)}" style="display:inline-block;padding:13px 22px;font:600 15px ${SANS};color:${color};text-decoration:none">${txt}</a></td></tr></table>`;

const lineas = p => {
  const fila = (a, b, fuerte) => `<tr><td style="padding:9px 0;border-bottom:1px solid #ECD0DE;font:${fuerte ? 700 : 400} 15px/1.4 ${SANS};color:${TINTA}">${a}</td><td align="right" style="padding:9px 0 9px 16px;border-bottom:1px solid #ECD0DE;font:${fuerte ? 700 : 600} 15px/1.4 ${SANS};color:${TINTA};white-space:nowrap">${b}</td></tr>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${
    p.items.map(i => fila(esc(i.name), eur(i.price) + (i.monthly ? '/mes' : ''))).join('')}${
    p.oferta ? fila(`<span style="color:${FRAMBUESA}">Oferta de Navidad, primer mes</span>`, `<span style="color:${FRAMBUESA}">-${eur(p.descuento)}</span>`) : ''}${
    fila(p.mensual ? 'Total el primer mes' : 'Total', eur(p.totalPrimero), true)}</table>`;
};

const marco = (previo, cuerpo, pie) => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>May Social Media</title>
<style>@media(max-width:520px){.pad{padding-left:22px!important;padding-right:22px!important}.tit{font-size:32px!important}}</style></head>
<body style="margin:0;padding:0;background:${ROSA}"><div style="display:none;max-height:0;overflow:hidden">${previo}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${ROSA}" style="background:${ROSA}"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:580px"><tr><td bgcolor="#FFFFFF" style="background:#FFFFFF;border:1px solid ${TINTA};border-right:7px solid ${TINTA};border-bottom:7px solid ${TINTA};border-radius:12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${cuerpo}</table></td></tr>
<tr><td class="pad" style="padding:22px 8px 0;font:400 13px/1.6 ${SANS};color:${TINTA}">${pie}</td></tr></table></td></tr></table></body></html>`;

const bloque = (html, extra = '') => `<tr><td class="pad" style="padding:0 36px 26px;font:400 16px/1.6 ${SANS};color:${TINTA};${extra}">${html}</td></tr>`;
const cabecera = `<tr><td class="pad" style="padding:30px 36px 22px"><a href="${WEB}"><img src="${WEB}/logo.png" width="132" alt="May Social Media" style="display:block;width:132px;height:auto;border:0"></a></td></tr>`;
const titulo = t => `<tr><td class="pad tit" style="padding:0 36px 14px;font:500 40px/1.08 ${SERIF};letter-spacing:-.8px;color:${TINTA}">${t}</td></tr>`;
const rotulo = t => `<div style="font:700 13px ${SANS};color:${FRAMBUESA};padding-bottom:6px">${t}</div>`;

export function confirmacion(p) {
  const n = nombrePila(p.nombre);
  const sigue = p.canal === 'videollamada'
    ? 'En menos de 24 horas te escribo con la hora exacta y el enlace de Google Meet.'
    : 'En menos de 24 horas te escribo para acordar la hora.';
  const wa = `https://wa.me/${WA}?text=${encodeURIComponent(`Hola May, te escribo por mi solicitud ${p.id}`)}`;
  const html = marco(`Te respondo en menos de 24 horas. Referencia ${p.id}.`,
    cabecera +
    titulo(`${n ? esc(n) + ', ya' : 'Ya'} tengo <em style="color:${FRAMBUESA}">tu solicitud</em>`) +
    bloque(`Gracias por contarme qué necesitas. La leo yo personalmente. ${sigue}`) +
    `<tr><td class="pad" style="padding:20px 36px;background:${PALO};border-top:1px solid ${TINTA};border-bottom:1px solid ${TINTA}">${rotulo('Has pedido')}<div style="font:500 22px/1.3 ${SERIF};color:${TINTA}">${esc(cita(p))}</div></td></tr>` +
    (p.items.length ? bloque(rotulo('Lo que te interesa') + lineas(p) + `<div style="font:400 13px/1.5 ${SANS};color:${GRIS};padding-top:10px">Son precios de partida. El definitivo lo cerramos hablando, según lo que necesites. Todavía no has pagado ni contratado nada.</div>`, 'padding-top:26px;')
      : bloque('Todavía no has elegido ningún servicio y no pasa nada: lo vemos juntos cuando hablemos.', 'padding-top:26px;')) +
    bloque(`<div style="padding-bottom:14px">Si quieres cambiar algo o adelantarme más detalles, escríbeme o responde a este correo.</div>${boton(wa, 'Escribirme por WhatsApp')}`) +
    `<tr><td class="pad" style="padding:0 36px 32px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td><img src="${WEB}/img/avatar.jpg" width="56" height="56" alt="May" style="display:block;border-radius:28px;border:1px solid ${TINTA}"></td><td style="padding-left:14px;font:400 14px/1.45 ${SANS};color:${GRIS}"><span style="font:500 20px ${SERIF};color:${TINTA}">May</span><br>May Social Media</td></tr></table></td></tr>`,
    `Referencia ${esc(p.id)}. Recibes este correo porque alguien ha dejado esta dirección en maysocialmedia.es. Si no has sido tú, ignóralo.<br><a href="${WEB}" style="color:${TINTA}">maysocialmedia.es</a> · <a href="mailto:hola@maysocialmedia.es" style="color:${TINTA}">hola@maysocialmedia.es</a> · 636 09 56 22`);
  const text = [`${n ? n + ', ya' : 'Ya'} tengo tu solicitud.`, '', `Gracias por contarme qué necesitas. ${sigue}`, '', `Has pedido: ${cita(p)}`,
    ...(p.items.length ? ['', ...p.items.map(i => `- ${i.name}: ${eur(i.price)}${i.monthly ? '/mes' : ''}`), ...(p.oferta ? [`- Oferta de Navidad, primer mes: -${eur(p.descuento)}`] : []), `${p.mensual ? 'Total el primer mes' : 'Total'}: ${eur(p.totalPrimero)}`, 'Son precios de partida. Todavía no has pagado ni contratado nada.'] : []),
    '', 'Si quieres cambiar algo, responde a este correo o escríbeme por WhatsApp al 636 09 56 22.', '', 'May', 'May Social Media · maysocialmedia.es', `Referencia ${p.id}`].join('\n');
  return { subject: 'Ya tengo tu solicitud · May Social Media', html, text };
}

export function avisoHtml(p, enlaceCita) {
  const tel = String(p.contacto).replace(/[^\d+]/g, '');
  const contacto = esEmail(p.contacto) ? `mailto:${p.contacto}` : /^\+?\d{9,15}$/.test(tel) ? `tel:${tel}` : '';
  const dato = (a, b) => `<tr><td valign="top" width="92" style="padding:6px 0;font:400 14px/1.5 ${SANS};color:${GRIS}">${a}</td><td style="padding:6px 0;font:600 16px/1.5 ${SANS};color:${TINTA};word-break:break-word">${b}</td></tr>`;
  return marco(`${esc(cita(p))} · ${esc(p.contacto)}`,
    cabecera +
    titulo(`<em style="color:${FRAMBUESA}">${esc(p.nombre)}</em> quiere hablar contigo`) +
    bloque(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${
      p.negocio ? dato('Negocio', esc(p.negocio)) : ''}${
      dato('Contacto', contacto ? `<a href="${esc(contacto)}" style="color:${FRAMBUESA}">${esc(p.contacto)}</a>` : esc(p.contacto))}${
      dato('Prefiere', esc(cita(p)))}</table>`) +
    (p.notas ? `<tr><td class="pad" style="padding:20px 36px;background:${PALO};border-top:1px solid ${TINTA};border-bottom:1px solid ${TINTA}">${rotulo('Su mensaje')}<div style="font:400 17px/1.55 ${SANS};color:${TINTA};white-space:pre-line;word-break:break-word">${esc(p.notas)}</div></td></tr>` : '') +
    bloque(p.items.length ? rotulo('Ha elegido') + lineas(p) : 'No ha elegido ningún servicio todavía.', 'padding-top:26px;') +
    (p.canal === 'videollamada' ? bloque(`${boton(enlaceCita, 'Crear la videollamada')}<div style="font:400 13px/1.5 ${SANS};color:${GRIS};padding-top:10px">Se abre Google Calendar relleno. Añade Google Meet, guarda y le llega la invitación.</div>`)
      : contacto ? bloque(boton(contacto, esEmail(p.contacto) ? 'Escribirle' : 'Llamar')) : ''),
    `Referencia ${esc(p.id)}. Le has prometido respuesta en menos de 24 horas.`);
}
