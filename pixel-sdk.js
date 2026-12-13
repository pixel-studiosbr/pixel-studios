// Pixel SDK — módulo ES para sites e jogos Web. Não contém chaves administrativas.
const CONFIG={
  "apiKey": "AIzaSyD-5atgmkdA0Z1-Ii4dQXo4XQxi8LJnXVI",
  "authDomain": "pixel-id-bd00c.firebaseapp.com",
  "projectId": "pixel-id-bd00c",
  "storageBucket": "pixel-id-bd00c.firebasestorage.app",
  "messagingSenderId": "327861589774",
  "appId": "1:327861589774:web:1d043266accfffe6f2295f",
  "measurementId": "G-GHG0QGEFT8"
};
const games = {
 'ayla-puzzle':["Ayla’s Puzzle Adventure", 4, "Combine quatro blocos|Match four blocks|Combina cuatro bloques|ブロックを4個そろえる|블록 4개 맞추기", "Faça uma reação em cadeia|Start a chain reaction|Logra una reacción en cadena|連鎖を起こす|연쇄 만들기", "Complete dez rodadas|Complete ten rounds|Completa diez rondas|10ラウンドクリア|10라운드 완료", "Mestra das combinações|Match master|Maestra de las combinaciones|連鎖マスター|조합의 달인"],
 'hyper-drive':["Road Striker: Hyper Drive", 5, "Termine uma corrida|Finish a race|Termina una carrera|レースを完走|레이스 완주", "Complete três circuitos|Complete three circuits|Completa tres circuitos|3コース完走|코스 3개 완주", "Vença uma corrida|Win a race|Gana una carrera|レースで優勝|레이스 우승", "Piloto das estrelas|Star pilot|Piloto de las estrellas|星のパイロット|별의 조종사"],
 lili:["Lili’s Adventure", 1, "Pegue um morango|Pick up a strawberry|Recoge una fresa|イチゴを取る|딸기 수집", "Conclua a primeira fase|Finish the first level|Completa el primer nivel|最初のステージをクリア|첫 스테이지 완료", "Conclua as três fases|Complete all three levels|Completa los tres niveles|3ステージクリア|세 스테이지 완료", "Rainha dos morangos|Strawberry queen|Reina de las fresas|イチゴの女王|딸기 여왕"],
 'star-swarm':["Star Swarm", 3, "Supere a primeira onda|Survive the first wave|Supera la primera oleada|最初の波を突破|첫 웨이브 돌파", "Supere cinco ondas|Survive five waves|Supera cinco oleadas|5波突破|5웨이브 돌파", "Supere dez ondas|Survive ten waves|Supera diez oleadas|10波突破|10웨이브 돌파", "Defensor da galáxia|Galaxy defender|Defensor de la galaxia|銀河の守護者|은하 수호자"],
 liora:["Aria’s Melody: Liora Chronicles", 0, "Descubra uma nascente|Find a spring|Descubre un manantial|泉を発見|샘 발견", "Atravesse a cachoeira|Cross the waterfall|Cruza la cascada|滝を渡る|폭포 건너기", "Conclua a aventura|Complete the adventure|Completa la aventura|冒険をクリア|모험 완료", "Guardião das águas|Guardian of the waters|Guardián de las aguas|水の守護者|물의 수호자"],
 'yarn-quest':["Archie & Millie: Yarn Quest", 2, "Encontre um novelo|Find a ball of yarn|Encuentra un ovillo|毛糸玉を発見|실뭉치 발견", "Encontre o osso dourado|Find the golden bone|Encuentra el hueso dorado|金の骨を発見|황금 뼈 발견", "Conclua a aventura|Complete the adventure|Completa la aventura|冒険をクリア|모험 완료", "Dupla imbatível|Unbeatable duo|Dúo invencible|無敵のコンビ|무적의 듀오"],
 'all-stars':["Pixel All Stars Party", 6, "Termine uma partida|Finish a match|Termina una partida|試合を終える|한 판 완료", "Vença três minijogos|Win three minigames|Gana tres minijuegos|ミニゲームで3勝|미니게임 3승", "Vença uma partida|Win a match|Gana una partida|試合に勝つ|경기 승리", "Mestre da festa|Party master|Maestro de la fiesta|パーティーマスター|파티 마스터"],
 ayla:["Ayla’s Adventure", 4, "Conclua uma fase|Finish a level|Completa un nivel|ステージクリア|스테이지 완료", "Supere o primeiro mundo|Clear the first world|Supera el primer mundo|最初のワールドをクリア|첫 월드 완료", "Complete a campanha|Finish the campaign|Completa la campaña|全編クリア|캠페인 완료", "Grande aventureiro|Great adventurer|Gran aventurero|大冒険家|위대한 모험가"],
 'road-striker':["Road Striker", 5, "Termine uma prova|Finish an event|Termina una prueba|イベントを完走|이벤트 완주", "Vença uma prova|Win an event|Gana una prueba|イベントで優勝|이벤트 우승", "Vença o campeonato|Win the championship|Gana el campeonato|選手権で優勝|챔피언십 우승", "Rei das estradas|King of the road|Rey de las carreteras|街道の王者|도로의 왕"],
 'no-mercy':["No Mercy Tonight", -1, "Faça um combo|Perform a combo|Haz un combo|コンボを決める|콤보 성공", "Supere o primeiro chefe|Beat the first boss|Vence al primer jefe|最初のボスを倒す|첫 보스 처치", "Conclua a campanha|Finish the campaign|Completa la campaña|全編クリア|캠페인 완료", "Lenda das ruas|Street legend|Leyenda de las calles|街の伝説|거리의 전설"],
};
Object.values(games).forEach(Object.freeze);
export const catalog=Object.freeze(games);
export const avatars=Object.freeze(['Ayla','Lili','Liora','Archie & Millie','Ginga','Canto','Bruma','Redemoinho','Argila','Asa','Avesso','Estio','Marulho']);
export const ranks=Object.freeze(['bronze','silver','gold','pixel']);
const ids=Object.keys(games);
const fail=code=>{throw Object.assign(new Error(code),{code})};
let boot;
export function createPixelID(){
 return boot??=init().catch(e=>{boot=null;throw e})
}
async function init(){
 const root='https://www.gstatic.com/firebasejs/13.5.0/';
 const [app,A]=await Promise.all(['app','auth'].map(m=>import(root+'firebase-'+m+'.js')));
 const demo=['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).get('emulator')==='1';
 const client=app.initializeApp(demo?{apiKey:'demo-key',projectId:'demo-pixel-id',appId:'1:123:web:demo',authDomain:'localhost'}:CONFIG,demo?'pixel-test':'pixel-id');
 const auth=A.getAuth(client);
 if(demo)A.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
 auth.languageCode='pt-BR';
 let F,db,loading;
 async function connectDatabase(){
  if(db)return;
  loading??=import(root+'firebase-firestore.js').then(mod=>{
   F=mod;
   const store=F.getFirestore(client);
   if(demo)F.connectFirestoreEmulator(store,'127.0.0.1',8088);
   db=store;
  }).catch(e=>{loading=null;throw e});
  return loading
 }
 async function refresh(){
  const u=user();
  await A.reload(u);
  if(!u.emailVerified)return false;
  await u.getIdToken(true);
  const token=await u.getIdTokenResult();
  if(auth.currentUser?.uid!==u.uid)fail('auth/user-mismatch');
  if(token.claims.email_verified!==true)fail('pixel/verify');
  return true
 }
 await auth.authStateReady();
 const user=()=>auth.currentUser||fail('auth/required');
 const verified=()=>user().emailVerified?user():fail('pixel/verify');
 const doc=(uid,...path)=>F.doc(db,'players',uid,...path);
 const check=g=>{if(!ids.includes(g))fail('pixel/game')};
 const read=async ref=>(await F.getDocFromServer(ref)).data();
 const google=new A.GoogleAuthProvider();
 google.setCustomParameters({prompt:'select_account'});
 async function deleteAccount(password){
  const u=user();
  if(u.providerData.some(x=>x.providerId==='password'))await A.reauthenticateWithCredential(u,A.EmailAuthProvider.credential(u.email,password));
  else await A.reauthenticateWithPopup(u,google);
  await connectDatabase();
  const batch=F.writeBatch(db);
  for(const id of ids)for(const path of ['history','collections'])batch.delete(doc(u.uid,path,id));
  batch.delete(doc(u.uid));await batch.commit();
  try{await A.deleteUser(u)}catch(e){e.pixelDeleted=true;throw e}
 }
 return Object.freeze({
  get currentUser(){return auth.currentUser},
  observe:fn=>A.onAuthStateChanged(auth,fn),
  login:(email,password)=>A.signInWithEmailAndPassword(auth,email.trim(),password),
  google:()=>A.signInWithPopup(auth,google),
  async register(email,password){
   const {user:u}=await A.createUserWithEmailAndPassword(auth,email.trim(),password);
   auth.languageCode='pt-BR';
   try{await A.sendEmailVerification(u)}
   catch(error){error.pixelAccountCreated=true;throw error}
   return u
  },
  async resend(){
   const u=user();
   if(await refresh())return false;
   if(auth.currentUser?.uid!==u.uid)fail('auth/user-mismatch');
   auth.languageCode='pt-BR';
   await A.sendEmailVerification(u);
   return true
  },
  refresh,
  reset:email=>A.sendPasswordResetEmail(auth,email.trim()),
  logout:()=>A.signOut(auth),deleteAccount,
  async getProfile(uid=user().uid){await connectDatabase();return read(doc(uid))},
  async saveProfile({nickname,avatar,visible}){
   nickname=nickname.trim();
   if(!avatars.includes(avatar)||nickname.length<2||nickname.length>24||/[<>\r\n]/.test(nickname))fail('pixel/name');
   await connectDatabase();await F.setDoc(doc(verified().uid),{nickname,avatar,visible:visible===true})
  },
  async collection(game,uid=user().uid){
   check(game);await connectDatabase();const flags=await read(doc(uid,'collections',game))||{};
   const earned=ranks.filter(r=>flags[r]===true);
   return {game,earned,percent:earned.length*25}
  },
  async history(){
   const uid=verified().uid;
   await connectDatabase();const results=await Promise.all(ids.map(async game=>({game,when:(await read(doc(uid,'history',game)))?.lastPlayed?.toDate()})));
   return results.filter(x=>x.when).sort((a,b)=>b.when-a.when)
  },
  async recordPlay(game){
   check(game);await connectDatabase();await F.setDoc(doc(verified().uid,'history',game),{lastPlayed:F.serverTimestamp()})
  },
  async unlock(game,rank){
   check(game);if(!ranks.slice(0,3).includes(rank))fail('pixel/rank');
   await connectDatabase();const ref=doc(verified().uid,'collections',game);
   return F.runTransaction(db,async tx=>{
    const flags=(await tx.get(ref)).data()||{};
    if(flags[rank])return [];
    const added=[rank];flags[rank]=true;
    if(flags.bronze&&flags.silver&&flags.gold){flags.pixel=true;added.push('pixel')}
    tx.set(ref,flags);return added
   })
  }
 })
}
