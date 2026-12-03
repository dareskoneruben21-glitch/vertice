import{initializeApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getAuth,onAuthStateChanged,GoogleAuthProvider,signInWithPopup,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,signOut}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import{getFirestore,doc,getDoc,setDoc,collection,getDocs,Timestamp,serverTimestamp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export{doc,getDoc,setDoc,collection,getDocs,Timestamp,signOut};
export const COACH="verticecoachruben@gmail.com";

const app=initializeApp({
  apiKey:"AIzaSyCbcVLxzJrcY-jHoGwBsBD_re4mSgz99hg",
  authDomain:"vertice-2a1a8.firebaseapp.com",
  projectId:"vertice-2a1a8",
  storageBucket:"vertice-2a1a8.firebasestorage.app",
  messagingSenderId:"753814150235",
  appId:"1:753814150235:web:a957fa31121def079ab37e"
});
export const auth=getAuth(app),db=getFirestore(app);

export const $=i=>document.getElementById(i);
export const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let tt;
export function toast(m){const t=$("ts");if(!t)return;t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),3200)}

const ERR={
  "auth/invalid-credential":"Correo o contraseña incorrectos.",
  "auth/invalid-email":"Escribe un correo válido.",
  "auth/missing-password":"Escribe tu contraseña.",
  "auth/email-already-in-use":"Ese correo ya tiene cuenta. Toca Entrar.",
  "auth/weak-password":"La contraseña debe tener al menos 6 caracteres.",
  "auth/popup-closed-by-user":"Cerraste la ventana de Google antes de terminar.",
  "auth/unauthorized-domain":"Este sitio todavía no está autorizado en Firebase.",
  "auth/network-request-failed":"Sin conexión. Revisa tu internet."
};

// Muestra el login si no hay sesión; si hay sesión, crea el perfil base y llama a render(user).
export function gate(root,render){
  onAuthStateChanged(auth,async u=>{
    if(!u){login(root);return}
    try{await setDoc(doc(db,"users",u.uid),{email:u.email||"",name:u.displayName||"",lastLogin:serverTimestamp()},{merge:true})}catch(e){}
    render(u);
  });
}

function login(root){
  root.innerHTML='<div class="top"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 27 16 4l14 23h-6.5L16 15.5 8.5 27z" fill="var(--acc)"/></svg><b>VÉRTICE</b></div><div class="kick">Entrenamiento + Alimentación + Suplementación</div><div class="brand">COACH <em>RUBÉN</em></div><div class="rule"></div>'+
  '<div class="lg"><h2 class="t">Entrar</h2><p class="rest" style="padding-left:0">Inicia sesión para ver tu plan.</p>'+
  '<label class="f"><span>Correo</span><input id="le" type="email" autocomplete="email"></label>'+
  '<label class="f"><span>Contraseña</span><input id="lp" type="password" autocomplete="current-password"></label>'+
  '<button class="sv" id="li">Entrar</button><p class="msg" id="lm" role="alert"></p>'+
  '<button class="ad" id="lc">Crear cuenta con este correo</button>'+
  '<button class="ad" id="lg">Continuar con Google</button>'+
  '<button class="bk" id="lr">Olvidé mi contraseña</button></div>';
  const m=$("lm"),say=e=>{m.textContent=ERR[e.code]||"No se pudo completar. Intenta de nuevo."};
  $("li").onclick=()=>signInWithEmailAndPassword(auth,$("le").value.trim(),$("lp").value).catch(say);
  $("lc").onclick=()=>createUserWithEmailAndPassword(auth,$("le").value.trim(),$("lp").value).catch(say);
  $("lg").onclick=()=>signInWithPopup(auth,new GoogleAuthProvider()).catch(say);
  $("lr").onclick=()=>{const e=$("le").value.trim();if(!e){m.textContent="Escribe tu correo arriba.";return}
    sendPasswordResetEmail(auth,e).then(()=>{m.style.color="var(--ok)";m.textContent="Te enviamos un correo para cambiar tu contraseña."}).catch(say)};
}
