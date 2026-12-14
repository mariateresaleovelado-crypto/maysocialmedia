const PLANS=[
{id:"p-esencial",name:"Esencial",price:149,per:"/mes",for:"Para negocios que empiezan en redes y quieren estar presentes con constancia.",items:["1 red social (Instagram, TikTok o Facebook)","8 publicaciones al mes (posts y carruseles)","Calendario de contenidos mensual","Respuesta a comentarios","Informe mensual sencillo"]},
{id:"p-crece",name:"Crecimiento",price:299,per:"/mes",top:true,for:"Para negocios que quieren ganar alcance y clientes con vídeo y estrategia.",items:["2 redes sociales","12 publicaciones al mes, 4 de ellas reels editados","Stories cada semana","Community management (comentarios y mensajes)","Estrategia y calendario mensual","Informe de métricas con propuestas de mejora"]},
{id:"p-360",name:"Marketing 360",price:549,per:"/mes",for:"Tu departamento de marketing completo: redes, email, anuncios y acciones.",items:["3 redes sociales","16 publicaciones al mes, 6 de ellas reels","Newsletter mensual (redacción, diseño y envío)","Gestión de anuncios en Meta (inversión aparte)","Plan de marketing trimestral y una acción especial al trimestre","Reunión mensual de resultados"]}
];
const PACKS=[
{id:"k-arranque",name:"Pack Arranque",price:199,text:"Auditoría de tus redes, estrategia de contenidos, bio y perfil optimizados, 10 plantillas de diseño y calendario del primer mes. Ideal para lanzarte o empezar de cero."},
{id:"k-lanza",name:"Pack Lanzamiento",price:390,text:"Para abrir un negocio o sacar un producto: plan de comunicación, 6 piezas de diseño, 3 reels, campaña de anuncios de 2 semanas (inversión aparte) y sorteo de lanzamiento."}
];
const CATS=[
{name:"Estrategia",text:"Antes de publicar, pensar.",items:[
["Auditoría de redes sociales",49,"","Reviso tus perfiles y te entrego un informe con qué funciona, qué no y qué cambiar."],
["Estrategia de redes sociales",120,"","Público, tono, tipos de contenido, frecuencia y objetivos medibles."],
["Plan de marketing completo",290,"","Análisis del negocio y la competencia, DAFO, objetivos, canales y plan de acciones a 6 meses."],
["Calendario editorial",60,"/mes","Todo el mes planificado: qué se publica, cuándo y dónde."]]},
{name:"Gestión de redes",text:"Me encargo del día a día.",items:[
["Gestión de una red social",130,"/mes","12 publicaciones al mes, programación y textos (copies) con hashtags."],
["Red social adicional",70,"/mes","Añade otra red a tu gestión o a tu plan."],
["Community management",60,"/mes","Respondo comentarios y mensajes directos con el tono de tu marca."],
["Informe de métricas",40,"","Resultados del mes explicados de forma clara y con propuestas."]]},
{name:"Vídeo y reels",text:"El formato que más alcance da.",items:[
["Edición de reel",25,"","Con tu material: cortes, subtítulos, música y portada."],
["Pack de 4 reels",85,"","Cuatro reels editados para el mes."],
["Grabación y edición en tu negocio",120,"","Media jornada grabando en tu local (Guadalajara y Madrid) y 4 reels editados."],
["Edición de vídeo largo",60,"","Para YouTube o tu web, hasta 15 minutos."]]},
{name:"Diseño gráfico",text:"Que tu marca se reconozca.",items:[
["Diseño de post o carrusel",15,"","Pieza para redes con la imagen de tu marca."],
["Diseño de logotipo",90,"","Dos propuestas y dos rondas de cambios."],
["Identidad visual básica",180,"","Logo, paleta de colores, tipografías y guía de uso."],
["10 plantillas editables en Canva",70,"","Para que puedas publicar tú también con coherencia."],
["Flyer, cartel o tarjeta",30,"","Impresión o digital, listo para usar."]]},
{name:"Email y newsletter",text:"Un canal que es tuyo.",items:[
["Puesta en marcha de newsletter",90,"","Configuro Mailchimp o Brevo, plantilla y formulario de alta."],
["Newsletter mensual",50,"/envío","Redacción, diseño y envío a tu lista."],
["Emails automáticos de bienvenida",110,"","Secuencia de 3 emails para nuevos suscriptores o clientes."]]},
{name:"Publicidad y presencia local",text:"Que te encuentren.",items:[
["Campaña de anuncios en Meta",90,"/mes","Instagram y Facebook: configuración, creatividades y seguimiento. La inversión en anuncios va aparte."],
["Ficha de Google optimizada",50,"","Perfil de empresa en Google completo, con fotos y categorías, para salir en el mapa."],
["Textos para tu web",25,"/página","Textos claros y pensados para vender y posicionar."]]},
{name:"Eventos y acciones",text:"Momentos que hacen ruido.",items:[
["Sorteo o concurso en redes",60,"","Bases, diseño, publicación y elección del ganador."],
["Comunicación de evento o inauguración",150,"","Plan antes, durante y después del evento."],
["Cobertura de evento en directo",90,"","Stories y contenido en el momento, hasta 3 horas."],
["Colaboración con influencers locales",80,"","Busco perfiles afines, contacto y coordino la acción."]]}
];
