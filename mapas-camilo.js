const QUIEN={nombre:'Camilo Zambrano',corto:'Camilo',titulo:'Del chat a un equipo'};
const MAPAS=[
 {k:'BE Masterclass · Camilo Zambrano',h:'Del <em>chat</em> a un <em>equipo</em> que conoce tu negocio',ini:'antes empezar',nodos:[
  {q:'pestana',i:'message-square',n:'Muchas pestañas',c:C.gris,d:'ChatGPT abierto en varias'},
  {q:'explicar',i:'repeat',n:'Explicar otra vez',c:C.ambar,d:'Qué vende tu negocio'},
  {q:'problema',i:'flame',n:'El problema',c:C.rojo,d:'Eso que acabas de responder'},
  {q:'amigo inteligente',i:'message-circle',n:'Un amigo que responde',c:C.azul,d:'Así usamos hoy la IA'},
  {q:'equipo',i:'users',n:'Un equipo',fin:1,d:'Conoce tu negocio y entrega terminado'}]},
 {k:'Quién soy · qué te llevas',h:'Camilo <em>Zambrano</em>',ini:'diecinueve',nodos:[
  {q:'universidad',i:'graduation-cap',n:'19 años',c:C.azul,d:'Dejé la universidad · POR CONFIRMAR'},
  {q:'ocho',i:'trending-up',n:'8.000 %',c:C.verde,d:'En ventas, en 2 años y medio · POR CONFIRMAR'},
  {q:'tienda',i:'briefcase',n:'Mi tienda',c:C.teal},
  {q:'cuidado masculino',i:'sparkles',n:'Mi marca',c:C.morado,d:'Cuidado masculino'},
  {q:'asesoro',i:'compass',n:'Asesoro fundadores',c:C.ambar,d:'E-commerce, con sus datos'},
  {q:'modelo cuatro piezas',i:'layout-dashboard',n:'4 piezas',c:C.claude,d:'El modelo'},
  {q:'siete dias',i:'calendar-days',n:'Plan de 7 días',c:C.azul},
  {q:'aplicacion',i:'download',n:'Una aplicación',fin:1,d:'Para arrancar hoy mismo'}]},
 {k:'El problema',h:'Cada conversación <em>empieza de cero</em>',ini:'cual problema',nodos:[
  {q:'desde cero',i:'repeat',n:'De cero',c:C.rojo,d:'Repites el contexto una y otra vez'},
  {q:'genericas',i:'files',n:'Respuestas genéricas',c:C.gris,d:'No conoce tu cliente, tu precio ni tu tono'},
  {q:'historial',i:'clock',n:'Se pierde',c:C.ambar,d:'Lo bueno queda en el historial'},
  {q:'barberia',i:'scissors',n:'Una barbería',c:C.azul,d:'Recibe lo mismo que cualquiera'},
  {q:'conoce servicios',i:'target',n:'Con contexto',c:C.teal,d:'Ideas que solo le sirven a ella'},
  {q:'entregables',i:'file-text',n:'Entregables',fin:1,d:'El salto del chat al producto'}]},
 {k:'El modelo',h:'<em>4 piezas</em> para centralizar tu negocio',ini:'negocio centralizado',nodos:[
  {q:'pagina',i:'brain',n:'Cerebro',c:C.morado,d:'Una página: qué vendes, a quién, precios, tono y reglas'},
  {q:'resumida tienda',i:'file-text',n:'Ejemplo',c:C.gris,d:'Mi tienda resumida'},
  {q:'asistente area',i:'users',n:'Roles',c:C.azul,d:'Un asistente por área, no uno para todo'},
  {q:'invima',i:'user',n:'Ejemplo',c:C.gris,d:'Un rol solo para formulación'},
  {q:'mismo pedido',i:'repeat',n:'Rutinas',c:C.teal,d:'Misma estructura, cada día o cada semana'},
  {q:'brief diario',i:'calendar-clock',n:'Ejemplo',c:C.gris,d:'El brief diario de mi tienda'},
  {q:'resultados',i:'chart-column',n:'Resultados',c:C.ambar,d:'Los números que dicen en qué mejorar'},
  {q:'shopify',i:'dollar-sign',n:'Ejemplo',c:C.gris,d:'Shopify y Meta Ads en una página'},
  {q:'adapta',i:'globe',n:'Cualquier negocio',fin:1,d:'Barbería, importadora, floristería'}]},
 {k:'En vivo',h:'Mi <em>tablero</em> funcionando',ini:'muestro funcionando',nodos:[
  {q:'tablero',i:'layout-dashboard',n:'Mi tablero',c:C.morado},
  {q:'calendario',i:'calendar-days',n:'Mi día',c:C.azul,d:'Calendario, Shopify, Dropi y correo'},
  {q:'roles',i:'users',n:'Mis roles',c:C.teal,d:'Ventas, analista, creativos, finanzas y operación'},
  {q:'aprobaciones',i:'list-checks',n:'Aprobaciones',c:C.ambar,d:'Los agentes me proponen'},
  {q:'decide',i:'compass',n:'Decido yo',fin:1}]},
 {k:'Cómo arrancas',h:'Plan de <em>7 días</em>',ini:'como arrancan',nodos:[
  {q:'cerebro',i:'brain',n:'Días 1 y 2',c:C.morado,d:'Escribe el cerebro en una sola página'},
  {q:'consume',i:'user',n:'Día 3',c:C.azul,d:'El rol del área que más tiempo te consume'},
  {q:'cuatro cinco',i:'wrench',n:'Días 4 y 5',c:C.gris,d:'POR CONFIRMAR CON CAMILO'},
  {q:'decision',i:'target',n:'Días 6 y 7',fin:1,d:'Dale los números y pide una sola decisión'}]},
 {k:'Para arrancar hoy',h:'Tu <em>aplicación</em>, gratis',ini:'aplicacion prometi',nodos:[
  {q:'escaneen',i:'qr-code',n:'Escanea',c:C.gris,d:'La instalas hoy mismo'},
  {q:'gratis',i:'gift',n:'Gratis',c:C.verde,d:'POR CONFIRMAR'},
  {q:'whatsapp',i:'message-circle',n:'¿Lo monto contigo?',c:C.verde,d:'Directo a mi WhatsApp'},
  {q:'rutinas',i:'brain',n:'Cerebro · roles · rutinas',c:C.morado,d:'Eso ya lo tienes'},
  {q:'corra solo',i:'play',n:'¿Corre solo?',c:C.rojo,d:'La pregunta que sigue'},
  {q:'deibys',i:'rocket',n:'Deibys',fin:1,d:'Te lo muestra ahora'}]}
];
