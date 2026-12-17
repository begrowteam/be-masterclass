const QUIEN={nombre:'David Quiñonez',corto:'David',titulo:'La oficina digital'};
const MAPAS=[
 {k:'BE Masterclass · David Quiñonez',h:'Una oficina donde <em>no trabaja nadie</em>',ini:'gracias',nodos:[
  {q:'reels',i:'film',n:'3 reels',c:C.ig,d:'Los hizo la oficina'},
  {q:'grabar',i:'camera',n:'Grabar',c:C.azul,d:'A mi cliente'},
  {q:'aprobar',i:'list-checks',n:'Aprobar',c:C.verde,d:'Edición, estilo y resultado'},
  {q:'agencia completa',i:'briefcase',n:'Como una agencia',fin:1,d:'Contenido con IA'}]},
 {k:'El problema',h:'Una marca personal son <em>6 trabajos</em>',ini:'seis trabajos',nodos:[
  {q:'ideas',i:'sparkles',n:'Ideas',c:C.ambar,d:'Qué decir · mercado y competencia'},
  {q:'guion',i:'file-text',n:'Guion',c:C.azul,d:'Escribirlo para retener'},
  {q:'grabar',i:'camera',n:'Grabar',c:C.ig,d:'Ponerle la cara a la cámara'},
  {q:'editar',i:'scissors',n:'Editar',c:C.morado,d:'Cortes, subtítulos y ritmo'},
  {q:'publicar',i:'send',n:'Publicar',c:C.teal,d:'Copy, horario y constancia'},
  {q:'analizar',i:'chart-column',n:'Analizar',c:C.gris,d:'Qué funcionó y por qué'},
  {q:'solo puedes',i:'user',n:'Solo 1 o 2',fin:1,d:'Los que puedes hacer bien tú'}]},
 {k:'Hoy hay 3 caminos',h:'Ninguno te va a <em>escalar</em>',ini:'tres caminos',nodos:[
  {q:'quemas',i:'flame',n:'Hacerlo todo tú',c:C.rojo,d:'Te quemas en pocas semanas'},
  {q:'agencia',i:'banknote',n:'Agencia',p:'$1.000 a $1.500',c:C.ambar,d:'Al mes · POR CONFIRMAR'},
  {q:'chats sueltos',i:'message-square',n:'Chats sueltos',c:C.gris,d:'40 chats sin sistema: todo se pierde'}]},
 {k:'La solución',h:'Un <em>sistema</em> de inteligencia artificial',ini:'necesitas inteligencia artificial',nodos:[
  {q:'motor',i:'sparkles',n:'Claude Code',c:C.claude,d:'El motor: trabaja en tu computador'},
  {q:'recetas',i:'file-text',n:'Skills',c:C.azul,d:'Las recetas: se escriben una vez'},
  {q:'ciento noventa',i:'files',n:'+190 skills',c:C.gris,d:'y +59 estilos de edición'},
  {q:'entrenamiento',i:'graduation-cap',n:'Entrenamiento',c:C.ambar,d:'Tu voz, tus guiones, tus referentes'},
  {q:'oficina',i:'layout-dashboard',n:'La oficina',c:C.morado,d:'Cada agente con su puesto y su jefe de calidad'},
  {q:'creas estilo',i:'palette',n:'Crear el estilo',c:C.teal,d:'Cambio, cambio, cambio'},
  {q:'guardas skill',i:'save',n:'Guardar',c:C.azul},
  {q:'corriges',i:'wrench',n:'Corregir',c:C.rojo},
  {q:'guardas otra',i:'save',n:'Guardar otra vez',fin:1,d:'Así se crea una skill'}]},
 {k:'La pieza original',h:'Así pasa un reel por <em>la oficina</em>',ini:'probar variantes',nodos:[
  {q:'preproduccion',i:'target',n:'Preproducción',c:C.ambar,d:'Estrategia, ideas y guion'},
  {q:'agente calidad',i:'eye',n:'Calidad',c:C.rojo,d:'Si no cumple, se devuelve'},
  {q:'grabas',i:'camera',n:'Tú grabas',c:C.ig},
  {q:'edicion',i:'scissors',n:'Edición',c:C.morado},
  {q:'zona segura',i:'eye',n:'Calidad',c:C.rojo,d:'Nada fuera de la zona segura'},
  {q:'publicacion',i:'send',n:'Publicación',c:C.teal},
  {q:'dirigir',i:'compass',n:'Tú diriges',c:C.verde,d:'Solo tienes que grabar'},
  {q:'realtors',i:'users',n:'+6 realtors',c:C.azul,d:'Cada uno con su estilo'},
  {q:'automaticamente',i:'rocket',n:'Sale solo',fin:1,d:'El video entra y la oficina lo saca'}]},
 {k:'Empieza mañana',h:'<em>Una cosa</em> a la vez',ini:'empieza manana',nodos:[
  {q:'instala',i:'download',n:'Instala Claude Code',c:C.claude},
  {q:'diez ideas',i:'sparkles',n:'10 ideas',c:C.ambar,d:'A partir de 3 referentes'},
  {q:'convierte proceso',i:'save',n:'1 skill',c:C.azul,d:'Tu forma de hacer guiones'},
  {q:'entrenalo',i:'graduation-cap',n:'Entrénalo',c:C.morado,d:'Cada semana: qué ganó y por qué'},
  {q:'suscripcion',i:'dollar-sign',n:'$20 o $100 al mes',fin:1,d:'Con eso ya arrancas'}]},
 {k:'Para llevar',h:'Cerebro → corre solo → <em>contenido</em>',ini:'para cerrar',nodos:[
  {q:'camilo',i:'brain',n:'Camilo',c:C.morado,d:'El cerebro'},
  {q:'deibys',i:'play',n:'Deibys',c:C.claude,d:'Que corra solo'},
  {q:'oficina',i:'clapperboard',n:'David',c:C.ig,d:'La oficina que crea el contenido'},
  {q:'skool',i:'users',n:'Comunidad en Skool',p:'$37 al mes',c:C.azul,d:'Skills cada semana · POR CONFIRMAR'},
  {q:'escalabilidad',i:'trending-up',n:'Escalabilidad',fin:1,d:'Una persona, como un equipo completo'}]}
];
