// Plantillas profesionales y generador de planes de Vértice
const DIAS=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
const SP={
h:[
["Piernas · cuádriceps",[["Sentadilla en máquina Smith","c","Baja controlado, rodillas alineadas"],["Prensa 45°","c",""],["Zancadas caminando con mancuernas","c","Por pierna"],["Extensión de cuádriceps","i","Pausa de 1 segundo arriba"],["Pantorrilla en prensa","i",""]]],
["Pecho y tríceps",[["Press de pecho en máquina","c",""],["Press inclinado con mancuernas","c",""],["Fondos asistidos","c",""],["Aperturas en polea","i",""],["Extensión de tríceps en polea","i",""]]],
["Espalda y bíceps",[["Jalón al pecho","c",""],["Remo con barra","c","Espalda recta, junta las escápulas"],["Remo en máquina","c",""],["Face pull en polea","i",""],["Curl con barra Z","i",""]]],
["Hombro y core",[["Press de hombro con mancuernas","c",""],["Elevaciones laterales en polea","i","Por brazo"],["Pájaros en banco inclinado","i",""],["Crunch en polea","i",""],["Plancha","i","30 a 45 segundos"]]],
["Pierna posterior y glúteo",[["Peso muerto rumano","c","Baja sintiendo el femoral"],["Hip thrust con barra","c","Pausa de 1 segundo arriba"],["Zancada búlgara con mancuernas","c","Por pierna"],["Curl femoral acostado","i",""],["Pantorrilla sentada","i",""]]]
],
m:[
["Piernas · cuádriceps",[["Sentadilla en máquina Smith","c","Pies un poco adelantados"],["Prensa 45°","c",""],["Zancadas caminando con mancuernas","c","Por pierna"],["Extensión de cuádriceps","i","Pausa de 1 segundo arriba"],["Pantorrilla en prensa","i",""]]],
["Pecho, hombro y tríceps",[["Press de pecho en máquina","c",""],["Press de hombro con mancuernas","c",""],["Elevaciones laterales en polea","i","Por brazo"],["Extensión de tríceps en polea","i",""],["Crunch en polea","i",""]]],
["Glúteo y femoral",[["Hip thrust con barra","c","Pausa de 1 segundo arriba"],["Peso muerto rumano","c","Baja sintiendo el femoral"],["Curl femoral sentada","i",""],["Patada de glúteo en polea","i","Por pierna"],["Abducción en máquina","i",""]]],
["Espalda y bíceps",[["Jalón al pecho","c",""],["Remo sentada en máquina","c",""],["Remo con mancuerna","c","Por brazo"],["Face pull en polea","i",""],["Curl con mancuernas","i",""]]],
["Pierna completa y glúteo",[["Sentadilla sumo con mancuerna","c",""],["Zancada búlgara con mancuernas","c","Por pierna"],["Prensa 45° con pies altos","c",""],["Curl femoral acostado","i",""],["Abducción en máquina","i",""]]]
]};
const SCH={g:{c:"3 x 12-15",i:"3 x 15"},m:{c:"4 x 8-10",i:"3 x 10-12"},d:{c:"4 x 10-12",i:"3 x 12-15"},s:{c:"3 x 10-12",i:"3 x 12"}};
const COM={
g:[["Desayuno","7:00","2 huevos enteros y 100 ml de claras con espinaca y champiñones|2 tortillas de maíz|1 pieza de fruta","1 tableta de multivitamínico|1 cápsula de omega 3"],["Comida","13:30","150 g de pechuga de pollo o pescado (peso crudo)|150 g de arroz o papa cocida|Verduras al gusto (mínimo 200 g)|1 cdta de aceite de oliva","1 cápsula de omega 3"],["Merienda","17:00","Yogurt griego sin azúcar|1 pieza de fruta|20 g de almendras","1 scoop de proteína si te falta proteína en el día"],["Cena","20:30","130 g de pescado o res magra (peso crudo)|Ensalada grande con verduras|150 g de camote o papa cocida|1 cdta de aceite de oliva",""]],
m:[["Desayuno","7:00","3 huevos enteros y 100 ml de claras en omelette|4 tortillas de maíz o 70 g de avena|1 plátano|40 g de aguacate","1 tableta de multivitamínico|1 cápsula de omega 3"],["Almuerzo","10:30","Licuado de proteína con avena, plátano y yogurt griego",""],["Comida","13:30","180 g de pollo o res magra (peso crudo)|220 g de arroz cocido|150 g de frijoles o lentejas cocidos|Verduras al gusto|1 cda de aceite de oliva","1 cápsula de omega 3"],["Merienda","17:00","1 scoop de proteína con 1 cda de crema de cacahuate, 70 g de avena y fruta",""],["Pre y post entreno","18:30","Antes: plátano, yogurt griego y 150 g de arroz|Después: carne magra con tortillas de maíz y fruta","5 g de creatina monohidratada"],["Cena","21:00","150 g de pescado o res magra (peso crudo)|250 g de camote o papa cocida|60 g de aguacate|Verduras al gusto","1 cápsula de omega 3"]],
d:[["Desayuno","7:00","2 huevos enteros y 100 ml de claras con verduras|2 tortillas de maíz|1 pieza de fruta","1 tableta de multivitamínico|1 cápsula de omega 3"],["Almuerzo","10:30","Licuado de proteína con 40 g de avena",""],["Comida","13:30","170 g de pollo o res magra (peso crudo)|180 g de arroz cocido|Verduras al gusto (mínimo 200 g)|1 cdta de aceite de oliva","1 cápsula de omega 3"],["Merienda","17:00","Yogurt griego sin azúcar con fruta|15 g de nueces","5 g de creatina monohidratada"],["Cena","20:30","150 g de pescado o res magra (peso crudo)|200 g de camote o papa cocida|Verduras al gusto|40 g de aguacate",""]],
s:[["Desayuno","8:00","2 huevos enteros con verduras|3 tortillas de maíz|1 pieza de fruta","1 tableta de multivitamínico|1 cápsula de omega 3"],["Comida","14:00","150 g de pollo o res magra (peso crudo)|200 g de arroz cocido|Verduras al gusto|1 cda de aceite de oliva","1 cápsula de omega 3"],["Merienda","17:30","Yogurt griego con fruta|20 g de almendras","1 scoop de proteína si lo necesitas"],["Cena","20:30","150 g de pescado o res magra (peso crudo)|200 g de camote o papa cocida|Verduras al gusto",""]]
};
const TPS={
g:["Semanas 1 a 3: aprende la técnica y sube el peso poco a poco, dejando 2 a 3 repeticiones en reserva.","Semana 4: mantén las cargas y mejora el control de la bajada.","Semanas 5 a 7: sube la intensidad y deja 1 a 2 repeticiones en reserva.","Semana 8: descarga con 20% menos de peso y revisa tus medidas y tu progreso.","Descansa unos 30 a 45 segundos entre series para mantener el ritmo.","Camina de 7,000 a 10,000 pasos al día.","Pesa los alimentos en crudo y no te saltes comidas.","Duerme de 7 a 8 horas y toma de 2 a 2.5 litros de agua."],
m:["Cuando completes todas las series en el tope del rango de repeticiones, sube el peso en la siguiente sesión.","Termina cada serie con 1 a 3 repeticiones en reserva y técnica limpia.","Descansa unos 60 segundos entre series.","Semana 1: usa pesos conservadores para aprender hip thrust, peso muerto rumano y remo.","Semana 4: mantén las cargas y cuida el control. Semana 8: descarga con 20% menos de peso.","No te saltes ninguna comida: el plan cubre lo que necesitas para crecer.","Anota pesos y repeticiones de cada sesión.","Duerme de 7 a 8 horas: ahí se recupera el músculo."],
d:["Mantén el peso alto y las repeticiones controladas para conservar músculo mientras defines.","Termina las series con 1 a 2 repeticiones en reserva.","Descansa unos 45 a 60 segundos entre series.","El cardio del sábado (y el final de la semana) ayuda a la definición: ritmo moderado de 30 minutos.","Semana 4: consolida. Semana 8: descarga con 20% menos de peso y revisa medidas.","Pesa los alimentos en crudo y respeta los horarios de tus comidas.","Toma de 2.5 a 3 litros de agua al día y duerme de 7 a 8 horas."],
s:["Entrena 4 días a la semana con buena técnica y sube el peso solo cuando completes todas las series.","Deja 2 repeticiones en reserva: no hace falta llegar al límite.","Descansa unos 60 segundos entre series.","Camina a diario y haz estiramiento después de entrenar.","Si cambia tu horario, mueve los días pero conserva al menos un día de descanso entre piernas.","Revisa tu peso y tus medidas cada mes para ajustar las porciones.","Duerme de 7 a 8 horas y toma suficiente agua."]
};
const OBN={g:"Bajar de peso",m:"Aumentar masa muscular",d:"Definir",s:"Mantener"};
const WK={g:[0,1,"c",2,4,"c"],m:[0,1,2,3,4,"r"],d:[0,1,2,3,4,"c"],s:[0,1,"r",2,4,"r"]};

const BASE={g:1500,m:3800,d:1900,s:1700};
const PROT={g:2.0,m:1.8,d:2.2,s:1.6};
const ADJ={g:0.8,m:1.1,d:0.9,s:1};
const ACT={bajo:1.4,medio:1.55,alto:1.7};
export const NOMBRES=OBN;

// Calorías y proteína con la fórmula de Mifflin-St Jeor, ajustadas al objetivo. Es una estimación.
export function calcular(o,d){
  const bmr=10*d.peso+6.25*d.estatura-5*d.edad+(d.sexo==="h"?5:-161);
  let kcal=bmr*(ACT[d.act]||1.55)*ADJ[o];
  kcal=Math.max(kcal,d.sexo==="h"?1700:1400);
  return{kcal:Math.round(kcal/50)*50,prot:Math.round(d.peso*PROT[o]/5)*5};
}
const escala=(s,f)=>s.replace(/(?<!mínimo )(\d+)\s?(g|ml)\b/g,(m,n,u)=>Math.round(n*f/5)*5+" "+u);

// Arma el plan completo. Si d es null, deja calorías y proteína "Por definir" (uso del coach).
export function armar(o,g,d){
  const sc=SCH[o],S=SP[g];
  let f=1,kcal="Por definir",prot="Por definir",agua="2.5 L";
  if(d){const c=calcular(o,d);f=Math.min(1.4,Math.max(0.75,c.kcal/BASE[o]));kcal=c.kcal.toLocaleString("es-MX")+" kcal aprox.";prot=c.prot+" g";agua=Math.min(4,Math.max(2,Math.round(d.peso*0.035*2)/2))+" L"}
  const P={};
  P.d=[["Edad",d?d.edad+" años":""],["Peso",d?d.peso+" kg":""],["Estatura",d?d.estatura+" cm":""],["% de grasa",""],["Próxima cita",""],["Objetivo",OBN[o]]];
  P.k=[["Calorías",kcal],["Proteína",prot],["Agua",agua]];
  P.m=JSON.parse(JSON.stringify(COM[o])).map(x=>[x[0],x[1],escala(x[2],f),x[3]]);
  P.tp=TPS[o].slice();
  if(d)P.tp.push("Tus calorías y tu proteína se calcularon con tu peso, tu estatura y tu edad. Si en 2 a 4 semanas no ves cambios, avísale a tu coach para ajustarlas.");
  P.w=DIAS.map((dn,i)=>{const x=WK[o][i];
    if(typeof x==="number"){const dd=S[x];return[dn,dd[0],[["Calentamiento","10 min","Cardio suave y series de aproximación"]].concat(dd[1].map(e=>[e[0],sc[e[1]],e[2]]))]}
    if(x==="c")return[dn,"Cardio",[["Caminata inclinada o bicicleta","30 min","Ritmo moderado"],["Estiramiento general","10 min","30 segundos por posición"]]];
    return[dn,"",[]]});
  P.ini=new Date().toISOString().slice(0,10);P.auto=!!d;
  return P;
}

// Firestore no permite arreglos dentro de arreglos, así que el plan se guarda como texto JSON.
export const pack=P=>({n:P.n||"",ini:P.ini||"",auto:!!P.auto,datos:JSON.stringify(P)});
export const unpack=x=>{try{return JSON.parse(x.datos)}catch(e){return x}};
