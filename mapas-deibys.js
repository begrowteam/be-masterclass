const QUIEN={nombre:'Deibys Robles',corto:'Deibys',titulo:'Que tu negocio corra solo'};
/* Cada mapa = una ruta. ini = frase del guion donde empieza. Cada nodo se enciende cuando llegas a la frase f. */
/* Cada mapa = una ruta. ini = palabras de la frase donde empieza. Cada nodo se enciende cuando DICES sus palabras q. */
const MAPAS=[
 {k:'BE Masterclass · Deibys Robles',h:'De lo que <em>ya tienes</em> a lo que <em>te falta</em>',ini:'gracias',nodos:[
  {q:'cerebro',i:'brain',n:'Cerebro',c:C.morado},{q:'roles',i:'users',n:'Roles',c:C.azul},{q:'rutinas',i:'repeat',n:'Rutinas',c:C.teal,d:'Eso ya lo tienes: te lo dio Camilo'},
  {q:'corra solo',i:'play',n:'¿Corre solo?',c:C.rojo,d:'Sin copiar y pegar todos los días'},
  {q:'claude',i:'sparkles',n:'4 × Claude Max',c:C.claude,d:'Así lo resolví yo'},
  {q:'conectadas',i:'link',n:'Conectadas',c:C.ambar,d:'Una se apoya en la otra'},
  {q:'escalar',i:'trending-up',n:'Escalan',fin:1,d:'Mis negocios y mi marca personal'}]},
 {k:'Hoy te muestro',h:'<em>3 cosas</em> y un regalo',ini:'muestro tres cosas',nodos:[
  {q:'automatizo negocios',i:'briefcase',n:'Mis negocios',c:C.azul,d:'Cómo los automatizo'},
  {q:'marca personal',i:'user',n:'Mi marca personal',c:C.ig,d:'Cómo la automatizo'},
  {q:'pasos sencillos',i:'list-checks',n:'Tú, en pasos',c:C.teal,d:'Cómo lo haces tú'},
  {q:'regalo',i:'gift',n:'Regalo',fin:1,d:'Al final: quédate'}]},
 {k:'Parte 1 · Mis negocios',h:'De <em>hacerlo a mano</em> a pedirlo',ini:'empecemos',s:'Un ejemplo real',nodos:[
  {q:'hotel',i:'hotel',n:'Bahía 79',c:C.azul,img:'lobby.jpg',x:13,y:7.6,z:1,m:'Mi hotel · Bahía 79'},
  {q:'ocupacion',i:'chart-column',n:'Ocupación',c:C.gris,img:'lobby.jpg',x:39.5,y:24.5,z:1.7,m:'Antes: a mano, todos los días'},
  {q:'calendario',i:'calendar-days',n:'Calendario',c:C.gris,img:'calendario.jpg',x:50,y:58,z:1,m:'Leer esto me quitaba horas'},
  {q:'hazme reporte',i:'message-square',n:'«Hazme el reporte»',c:C.ambar,img:'calendario.jpg',x:27.3,y:9.5,z:1.6,m:'«Hazme el reporte de la semana»'},
  {q:'agente entra',i:'bot',n:'Agente de Claude',c:C.claude,img:'calendario.jpg',x:50,y:40,z:1.25,m:'El agente entra y lee todo'},
  {q:'entrega',i:'file-text',n:'Reporte listo',c:C.verde,d:'Me lo entrega hecho'},
  {q:'contrasenas',i:'lock',n:'Sin contraseñas',fin:1,d:'Nunca las toca'}]},
 {k:'BE JARVIS',h:'Un solo lugar para <em>todos mis negocios</em>',ini:'como llama',nodos:[
  {q:'jarvis',i:'layout-dashboard',n:'BE JARVIS',c:C.morado,img:'jarvis.jpg',x:50,y:43.7,z:1,m:'BE JARVIS · todos mis negocios'},
  {q:'grupo agentes',i:'users',n:'Agentes por negocio',c:C.azul,img:'jarvis.jpg',x:50,y:67.4,z:1.5,m:'Un grupo de agentes por negocio'},
  {q:'entro bahia',i:'hotel',n:'Sala Bahía 79',c:C.teal,img:'b79.jpg',x:32.5,y:57,z:1.5,m:'Todo en un lugar'},
  {q:'falta',i:'list-checks',n:'Qué falta',c:C.ambar,img:'b79.jpg',x:90.5,y:42.4,z:1.7,izq:1,m:'Me dice qué falta'},
  {q:'campana meta',i:'megaphone',n:'Meta Ads',c:C.meta,img:'ads.jpg',x:8.1,y:25.6,z:1.9,m:'Los agentes arman la campaña'},
  {q:'borrador',i:'file-text',n:'Borrador',c:C.gris,img:'ads.jpg',x:84,y:3.3,z:1.8,izq:1,m:'Publicar: lo decido yo'},
  {q:'dirijo',i:'compass',n:'Yo solo dirijo',fin:1,d:'Antes lo hacía todo. Ahora dirijo.'}]},
 {k:'Parte 2 · Mi marca personal · BE CLIPPING',h:'De <em>1 pieza</em> a videos para todos los días',ini:'gente quema',nodos:[
  {q:'cansa',i:'flame',n:'Publicar cansa',c:C.rojo,d:'Ahí es donde más gente se quema'},
  {q:'clipping',i:'clapperboard',n:'BE CLIPPING',c:C.morado,img:'clipping.jpg',x:50,y:40.6,z:1,m:'BE CLIPPING · dentro de BE JARVIS'},
  {q:'pieza original',i:'film',n:'1 pieza original',c:C.gris,d:'Le paso una sola'},
  {q:'corta clips',i:'scissors',n:'Clips',c:C.ambar,d:'Gancho, subtítulos y mi marca'},
  {q:'estilo distinto',i:'palette',n:'Estilos',c:C.teal,d:'Ninguno se ve repetido'},
  {q:'calendario',i:'calendar-clock',n:'Calendario',c:C.azul,d:'Lo arma solo'},
  {q:'metricool',i:'send',n:'Metricool',c:C.azul,d:'Lo deja programado'},
  {q:'instagram tiktok',i:'camera',n:'Instagram · TikTok',c:C.ig},
  {q:'variantes',i:'files',n:'30 · 20 · 15 · 5',fin:1,d:'Variantes de una sola pieza'}]},
 {k:'System Trial',h:'Probar con <em>extraños</em> antes que con tu gente',ini:'cual todos',nodos:[
  {q:'sirve',i:'target',n:'¿Cuál sirve?',c:C.gris,d:'De todos esos clips'},
  {q:'interruptor trial',i:'toggle-right',n:'Trial',c:C.verde,d:'Lo activas antes de publicar'},
  {q:'instagram',i:'camera',n:'Instagram',c:C.ig,d:'Solo a gente que no te sigue'},
  {q:'numeros',i:'chart-column',n:'Números',c:C.azul,d:'Los miras al otro día'},
  {q:'funciono',i:'eye',n:'¿Funcionó?',c:C.ambar,d:'Sí: a tus seguidores · No: lo archivas'},
  {q:'parecidos',i:'repeat',n:'Repite lo que ganó',c:C.teal,d:'Más videos parecidos'},
  {q:'cuatro millones',i:'trophy',n:'+ de 4 millones',c:C.rojo,d:'El video de mi hermano volvió a pegar'},
  {q:'jarvis guarda',i:'save',n:'JARVIS lo guarda',fin:1,d:'Listo para publicar'}]},
 {k:'Lo que casi nadie muestra',h:'<em>Cuánto cuesta</em> todo esto',ini:'casi nadie muestra',nodos:[
  {q:'claude',i:'sparkles',n:'Claude Max',p:'$100 × 4',c:C.claude,d:'Al mes por cuenta · tengo 4'},
  {q:'metricool',i:'send',n:'Metricool',p:'desde $25',c:C.azul,d:'Programar publicaciones'},
  {q:'netlify',i:'globe',n:'Netlify',p:'desde $20',c:C.teal,d:'Donde viven mis sistemas'},
  {q:'gratis',i:'wrench',n:'Lo demás',p:'gratis',c:C.gris,d:'Whisper · Demucs · ffmpeg'},
  {q:'cuatrocientos',i:'dollar-sign',n:'$445 al mes',c:C.ambar,d:'Toda mi infraestructura · precios de lista'},
  {q:'ventas',i:'banknote',n:'+ de [CIFRA]',fin:1,d:'En ventas · POR CONFIRMAR'}]},
 {k:'Parte 3',h:'Cómo lo haces tú en <em>4 pasos</em>',ini:'necesitan cuatro cuentas',s:'No necesitas 4 cuentas para arrancar',nodos:[
  {q:'sola cuenta',i:'sparkles',n:'1 cuenta de Claude',c:C.claude,d:'Empieza con una sola'},
  {q:'cerebro',i:'brain',n:'El cerebro',c:C.morado,d:'El de tu negocio, como enseñó Camilo'},
  {q:'sola tarea',i:'target',n:'1 tarea',c:C.azul,d:'Una que repites cada semana'},
  {q:'ensenenle',i:'graduation-cap',n:'Enséñale',c:C.ambar,d:'A hacerla'},
  {q:'guarden',i:'save',n:'Guarda y repite',fin:1,d:'O sáltate los meses con el regalo'}]},
 {k:'Tu regalo por quedarte',h:'BE JARVIS, <em>gratis por un día</em>',ini:'prometido',nodos:[
  {q:'repositorio',i:'layout-dashboard',n:'BE JARVIS',c:C.morado,d:'Completo · incluye BE CLIPPING'},
  {q:'gratis',i:'gift',n:'$70 → gratis',c:C.verde,d:'Por quedarte hasta el final'},
  {q:'activo',i:'clock',n:'Un solo día',c:C.rojo,d:'Después se cierra'},
  {q:'escanean',i:'qr-code',n:'Escanea',c:C.gris,qr:1,d:'Descarga e instala con la guía'},
  {q:'whatsapp',i:'message-circle',n:'WhatsApp',fin:1,qr:1,d:'Si te pierdes, está adentro'}]},
 {k:'La pregunta del inicio',h:'¿Cómo hago que esto <em>corra solo?</em>',ini:'acuerdan pregunta',nodos:[
  {q:'camilo',i:'brain',n:'Camilo',c:C.morado,d:'Te dio el cerebro'},
  {q:'sistema',i:'play',n:'Deibys',c:C.claude,d:'El sistema que lo pone a correr'},
  {q:'david',i:'clapperboard',n:'David',c:C.ig,d:'La pieza original'},
  {q:'equipo',i:'bot',n:'IA = tu equipo',fin:1,qr:1,d:'No es un chat'}]}
];
