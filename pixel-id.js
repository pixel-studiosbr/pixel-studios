import {createPixelID,catalog,ranks,avatars} from './pixel-sdk.js';
const t=s=>s.split('|')[document.querySelector('header select').selectedIndex]||s.split('|')[0]
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const bar=document.querySelector('#pidBar'),initial=bar.innerHTML
const D=document.createElement('dialog')
D.id='pid';D.setAttribute('aria-label','Pixel ID');document.body.append(D)
const $=s=>D.querySelector(s)
const btn=(id,label,style='')=>'<button type="button" data-action="'+id+'" class="'+style+'">'+t(label)+'</button>'
const word={
 login:'Entrar|Sign in|Entrar|ログイン|로그인',register:'Criar conta|Sign up|Crear cuenta|登録|가입',password:'Senha|Password|Contraseña|パスワード|비밀번호',reset:'Esqueci a senha|Forgot password|Olvidé mi contraseña|パスワードを忘れた|비밀번호 찾기',google:'Entrar com Google|Sign in with Google|Entrar con Google|Googleでログイン|Google 로그인',save:'Salvar perfil|Save profile|Guardar perfil|保存|저장',cancel:'Voltar|Back|Volver|戻る|돌아가기',delete:'Excluir conta e dados|Delete account and data|Eliminar cuenta y datos|アカウントとデータを削除|계정 및 데이터 삭제',logout:'Sair|Sign out|Salir|ログアウト|로그아웃',edit:'Editar perfil|Edit profile|Editar perfil|編集|프로필 편집',link:'Copiar link|Copy link|Copiar enlace|リンクをコピー|링크 복사',public:'Perfil público|Public profile|Perfil público|公開プロフィール|공개 프로필',private:'Perfil privado|Private profile|Perfil privado|非公開プロフィール|비공개 프로필',history:'Histórico de jogos|Play history|Historial de juegos|プレイ履歴|게임 기록',wait:'Carregando…|Loading…|Cargando…|読み込み中…|불러오는 중…',retry:'Tentar novamente|Try again|Reintentar|再試行|다시 시도',missing:'Perfil privado ou indisponível.|Private or unavailable profile.|Perfil privado o no disponible.|非公開または利用できません。|비공개 또는 없는 프로필입니다.'
}
const tier=['Bronze|Bronze|Bronce|ブロンズ|브론즈','Prata|Silver|Plata|シルバー|실버','Ouro|Gold|Oro|ゴールド|골드','Pixel']
const face=name=>{
 const i=['Liora','Lili','Archie & Millie','','Ayla'].indexOf(name)
 return '<span class="picID" style="background-image:url('+(i>=0?covers[i]:assets[name])+');'+(i<0?'background-size:cover;background-color:#462486':'')+'"></span>'
}
let sdk,profile,uid,remote=false,selected,view=0,locked=false,watch=false
const target=()=>new URLSearchParams(location.search).get('pixel')
function screen(title,body='',sub='',avatar=''){
 D.innerHTML='<div class="headID"><div class="idRow idTop"><strong>✦　Pixel ID</strong>'+btn('close','Fechar ×|Close ×|Cerrar ×|閉じる ×|닫기 ×')+'</div><div class="idRow">'+avatar+'<div><h2>'+esc(title)+'</h2><small>'+esc(sub)+'</small></div></div></div><div class="bodyID"><div role="status" class="notice"></div>'+body+'</div>'
 if(!D.open)D.showModal()
 D.scrollTop=0
}
function say(text){const el=$('.notice');if(el){el.textContent=t(text);D.scrollTop=0}}
function error(e){
 const reason=t(explain(e))
 return reason+(e.code?' ['+e.code+']':'')
}
function explain(e){
 if(e.pixelDeleted)return 'Dados apagados. Repita a exclusão para remover o login.|Data deleted. Retry login removal.|Datos borrados. Repite la eliminación.|ログインの削除を再試行してください。|계정 삭제를 다시 시도하세요.'
 if(e.code==='auth/too-many-requests')return 'Muitas tentativas. Aguarde antes de reenviar.|Too many attempts. Wait before retrying.|Demasiados intentos. Espera antes de reenviar.|時間をおいて再試行してください。|잠시 후 다시 시도하세요.'
 if(e.code==='auth/quota-exceeded')return 'A cota de envio do Firebase foi atingida.|Firebase quota reached.|Cuota de Firebase agotada.|送信上限に達しました。|전송 한도 초과.'
 if(e.code==='auth/network-request-failed')return 'Falha na conexão. Confira sua rede.|Network error.|Error de red.|接続エラー。|네트워크 오류.'

 const c=e.code||''
 if(c==='permission-denied')return remote?word.missing:'Sem permissão. Confira a verificação de e-mail e as regras publicadas.|Access denied. Check email verification and published rules.|Acceso denegado. Comprueba verificación y reglas.|メール認証とルールをご確認ください。|이메일 인증과 규칙을 확인하세요.'
 if(c==='pixel/name')return 'Use de 2 a 24 caracteres, sem < ou >.|Use 2–24 characters without < or >.|Usa 2–24 caracteres sin < o >.|2～24文字で入力してください。|2~24자로 입력하세요.'
 if(c==='pixel/delete-retry')return 'Dados apagados. Repita a exclusão para remover o login.|Data deleted. Retry to remove the login.|Datos borrados. Repite para eliminar la cuenta.|データ削除済み。再度お試しください。|데이터 삭제됨. 계정 삭제를 다시 시도하세요.'
 if(c.includes('popup-closed'))return 'Login cancelado.|Sign-in cancelled.|Acceso cancelado.|キャンセルしました。|로그인 취소됨.'
 if(c.includes('weak-password')||c.includes('password-does'))return 'Use uma senha mais forte.|Use a stronger password.|Usa una contraseña más segura.|より強いパスワードを使用してください。|더 강력한 암호를 사용하세요.'
 if(c.includes('email-already'))return 'Tente entrar ou recuperar sua senha.|Sign in or reset your password.|Inicia sesión o recupera tu clave.|ログインまたは再設定してください。|로그인 또는 비밀번호 재설정.'
 if(/credential|wrong-password|user-not-found|invalid-email/.test(c))return 'Confira seu e-mail e senha.|Check your email and password.|Comprueba tu correo y contraseña.|メールとパスワードをご確認ください。|이메일과 비밀번호를 확인하세요.'
 return t('Não foi possível concluir. Confira a conexão e tente novamente.|Check your connection and try again.|Comprueba la conexión e inténtalo de nuevo.|接続を確認してください。|연결을 확인하세요.')
}
const row=s=>'<div class="idRow">'+s+'</div>'
const form=(id,html,label,more='')=>'<form data-form="'+id+'">'+html+row('<button type="submit" class="primary">'+t(label)+'</button>'+more)+'</form>'
const password=reg=>'<label>'+t(word.password)+'<input type="password" name="password" autocomplete="'+(reg?'new':'current')+'-password" '+(reg?'minlength="6"':'')+' required></label>'
const account=()=>'<div class="footID">'+row(btn('logout',word.logout)+btn('remove',word.delete,'danger'))+'</div>'
function login(type='login'){
 const reset=type==='reset',reg=type==='register'
 screen(t(word[type]),(reset?'':btn('google',word.google,'google'))+form(type,'<label>E-mail<input name="email" type="email" autocomplete="email" required></label>'+(reset?'':password(reg)),reset?'Enviar link|Send link|Enviar enlace|リンクを送信|링크 전송':word[type],reg||reset?btn('login',word.cancel):btn('register',word.register))+(reg||reset?'':'<div class="footID">'+btn('reset',word.reset)+'</div>'))
}
const accepted='Firebase aceitou a solicitação de envio. Confira também Spam e Lixo eletrônico.|Firebase accepted the request. Check spam too.|Firebase aceptó la solicitud. Revisa el correo no deseado.|送信リクエストを受け付けました。迷惑メールも確認してください。|발송 요청이 접수되었습니다. 스팸함도 확인하세요.'
function verification(){
 screen(t('Verifique seu e-mail|Verify your email|Verifica tu correo|メール認証|이메일 인증'),'<p>'+esc(sdk.currentUser.email)+'</p><p>'+t('Abra o link recebido e confirme abaixo.|Open the email link, then confirm below.|Abre el enlace y confirma aquí.|メールのリンクを開いて確認してください。|메일의 링크를 연 후 확인하세요.')+'</p>'+row(btn('verify','Já confirmei meu e-mail|I confirmed my email|Ya verifiqué|確認しました|인증 완료','primary')+btn('resend','Reenviar e-mail de verificação|Resend verification email|Reenviar correo de verificación|確認メールを再送信|인증 메일 재전송'))+account())
}
function edit(){
 selected=profile?.avatar||'Ayla'
 screen(t(word.edit),form('edit','<label>'+t('Apelido|Nickname|Apodo|ニックネーム|닉네임')+'<input type="text" name="nickname" value="'+esc(profile?.nickname||'')+'" required minlength="2" maxlength="24"></label><b>Avatar</b><div class="idRow avatars">'+avatars.map((n,i)=>'<button type="button" aria-pressed="'+(n===selected)+'" data-face="'+i+'" aria-label="'+esc(n)+'" title="'+esc(n)+'">'+face(n)+'</button>').join('')+'</div><label><input name="visible" type="checkbox" '+(profile?.visible?'checked':'')+'> '+t(word.public)+'</label><p>'+t('Quem tiver o link poderá ver seu apelido, avatar e medalhas. O histórico e o e-mail são privados.|Link visitors see your nickname, avatar and medals. History and email stay private.|El enlace muestra apodo, avatar y medallas. El historial y el correo son privados.|公開範囲は名前、アバター、メダルのみ。履歴とメールは非公開です。|닉네임, 아바타, 메달만 공개합니다. 기록과 이메일은 비공개입니다.')+'</p>',word.save,profile?btn('back',word.cancel):'')+account())
}
const gameNames=Object.keys(catalog)
function dashboard(){
 screen(profile.nickname,(remote?'':row(btn('edit',word.edit)+ (profile.visible?btn('link',word.link,'primary'):'')+btn('history',word.history)))+'<div class="collection"></div>'+(remote?'':account()),t(profile.visible?word.public:word.private),face(profile.avatar))
 gallery()
}
function gallery(){
 const ticket=++view
 $('.collection').innerHTML='<h3>Pixel Medals</h3><div class="pidGames">'+gameNames.map(g=>'<button data-game="'+g+'"><img alt="" src="'+(g==='no-mercy'?assets[2]:covers[catalog[g][1]])+'"><span>'+catalog[g][0]+'<progress max="100" value="0"></progress><small>…</small></span></button>').join('')+'</div>'
 for(const g of gameNames)sdk.collection(g,uid).then(({percent,earned})=>{
  if(ticket!==view||!D.open)return
  const b=$('[data-game="'+g+'"]');if(!b)return
  b.querySelector('progress').value=percent;b.querySelector('small').textContent=earned.length+' / 4　·　'+percent+'%'
 }).catch(e=>{if(ticket===view)say(error(e))})
}
async function detail(game){
 const ticket=++view
 const {earned,percent}=await sdk.collection(game,uid)
 if(view!==ticket||!D.open)return
 $('.collection').innerHTML=btn('gallery','← Pixel Medals')+'<h3>'+catalog[game][0]+'</h3><b>'+percent+'%　·　'+earned.length+' / 4</b><progress value="'+percent+'" max="100"></progress><div class="medals">'+ranks.map((r,i)=>{
 const ok=earned.includes(r)
 return '<article><span class="token" style="--coin:'+['#d69056','#b4c4d9','#ffd439','#ab60ff'][i]+'">'+(ok?'✦':'◇')+'</span><div><small>'+t(tier[i])+'</small><b>'+t(catalog[game][i+2])+'</b><small>'+t(ok?'Conquistada|Earned|Obtenida|獲得|획득':'Bloqueada|Locked|Bloqueada|未獲得|잠김')+'</small></div></article>'
 }).join('')+'</div><p>'+t('A medalha Pixel completa a coleção ao conquistar as outras três.|Earn the other three to unlock Pixel.|Consigue las otras tres para desbloquear Pixel.|3個集めるとPixelを獲得。|세 개를 모으면 Pixel을 획득합니다.')+'</p>'
}
async function historyView(){
 const ticket=++view,list=await sdk.history()
 if(ticket!==view||!D.open)return
 $('.collection').innerHTML=btn('gallery','← Pixel Medals')+'<h3>'+t(word.history)+'</h3>'+(list.length?list.map(x=>'<p><b>'+catalog[x.game][0]+'</b><br>'+x.when.toLocaleString(document.documentElement.lang)+'</p>').join(''):'<p>'+t('Nenhum jogo registrado.|No games recorded.|Sin juegos registrados.|履歴はありません。|기록이 없습니다.')+'</p>')
}
async function openProfile(){
 const ticket=++view
 remote=!!target()
 screen('Pixel ID','<p>'+t(word.wait)+'</p>')
 try{
 sdk=await createPixelID()
 if(!watch){
  watch=true
  let last=sdk.currentUser?.uid
  sdk.observe(u=>{
   if(last===u?.uid)return
   last=u?.uid;bar.innerHTML=initial
   if(D.open&&!remote&&!locked)openProfile()
  })
 }
 if(ticket!==view||!D.open)return
 const u=sdk.currentUser
 if(!remote&&!u)return login()
 if(!remote&&!u.emailVerified)return verification()
 uid=remote?target():u.uid
 if(!/^[a-zA-Z0-9_-]{1,128}$/.test(uid))throw Error()
 const p=await sdk.getProfile(uid)
 if(ticket!==view||!D.open)return
 if(remote&&!p?.visible)throw Error()
 profile=p
 if(!profile)return edit()
 if(!remote)bar.innerHTML=face(p.avatar).replace('span class="picID"','i').replace('</span>','</i>')+'<b>Pixel ID</b>'
 dashboard()
 }catch(e){
 if(ticket!==view||!D.open)return
 screen('Pixel ID',row(btn('back',word.retry)+(sdk?.currentUser&&!remote?btn('logout',word.logout):'')))
 say(remote?word.missing:error(e))
 }
}
async function act(action,f){
 switch(action){
 case 'register':case 'login':case 'reset':
 if(!f)return login(action)
 if(action==='reset'){
 await sdk.reset(f.email);login()
 return say('Se o e-mail estiver cadastrado, verifique sua caixa de entrada.|Check your inbox if registered.|Si tienes cuenta, revisa tu correo.|登録済みの場合はメールをご確認ください。|가입한 이메일을 확인하세요.')
 }
 if(action==='register'){
  try{await sdk.register(f.email,f.password)}
  catch(e){
   if(!D.open)return
   if(e.pixelAccountCreated){
    verification()
    return say(t('Conta criada. Não foi possível confirmar o envio. |Account created. Sending could not be confirmed. |Cuenta creada. Envío sin confirmar. |登録済み。送信未確認。|계정 생성됨. 전송 미확인. ')+error(e))
   }
   if(e.code==='auth/email-already-in-use'){
    login();$('input[name=email]').value=f.email
    return say(t('Entre com sua senha para reenviar a verificação. |Sign in to resend verification. |Inicia sesión para reenviar el correo. |再送にはログインしてください。|로그인하여 재전송하세요. ')+error(e))
   }
   throw e
  }
  if(D.open){verification();say(accepted)}
  return
 }
 await sdk.login(f.email,f.password);break
 case 'resend':
  if(await sdk.resend())return say(accepted)
  break
 case 'verify':if(!await sdk.refresh())return say('Verificação ainda pendente.|Not verified yet.|Verificación pendiente.|未確認です。|인증 대기 중입니다.');break
 case 'google':await sdk.google();break
 case 'history':return historyView()
 case 'gallery':return gallery()
 case 'link':{
 const url=new URL(location.href);url.hash='';const demo=url.searchParams.get('emulator');url.search='';if(demo==='1')url.searchParams.set('emulator','1');url.searchParams.set('pixel',uid)
 if(location.protocol==='file:')return say('Abra o site por HTTP ou HTTPS.|Use HTTP or HTTPS.|Usa HTTP o HTTPS.|HTTPかHTTPSで開いてください。|HTTP 또는 HTTPS로 여세요.')
 try{await navigator.clipboard.writeText(url.href);say('Link copiado.|Link copied.|Enlace copiado.|コピーしました。|복사했습니다.')}catch{prompt('Pixel ID',url.href)}
 return
 }
 case 'edit':if(!f)return edit()
 await sdk.saveProfile({nickname:f.nickname,avatar:selected,visible:!!f.visible});break
 case 'logout':await sdk.logout();bar.innerHTML=initial;break
 case 'remove':
 return screen(t(word.delete),'<p>'+t('Esta ação apaga o perfil, o histórico, as medalhas e o acesso. Não pode ser desfeita.|This permanently deletes your profile, history, medals and login.|Esta acción borra definitivamente tu cuenta y datos.|アカウントとすべてのデータを完全に削除します。|계정과 모든 데이터가 영구 삭제됩니다.')+'</p>'+form('delete',sdk.currentUser.providerData.some(p=>p.providerId==='password')?password(false):'<p>Google · '+esc(sdk.currentUser.email)+'</p>',word.delete,btn('back',word.cancel)))
 case 'delete':await sdk.deleteAccount(f.password);bar.innerHTML=initial;login();return say('Conta excluída.|Account deleted.|Cuenta eliminada.|削除しました。|삭제했습니다.')
 }
 if(D.open)await openProfile()
}
async function run(fn){
 if(locked)return
 locked=true;D.setAttribute('aria-busy','true')
 try{say('');await fn()}catch(e){say(error(e))}finally{locked=false;D.removeAttribute('aria-busy')}
}
D.onsubmit=e=>{e.preventDefault();const f=e.target;run(()=>act(f.dataset.form,Object.fromEntries(new FormData(f))))}
D.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.action==='close')return D.close()
 if(b.dataset.face){selected=avatars[b.dataset.face];D.querySelectorAll('[data-face]').forEach(a=>a.setAttribute('aria-pressed',a===b));return}
 if(b.dataset.game)return run(()=>detail(b.dataset.game))
 if(b.dataset.action)run(()=>act(b.dataset.action))
}
D.onclose=()=>{
 ++view;D.replaceChildren()
 if(remote){const url=new URL(location.href);url.searchParams.delete('pixel');history.replaceState(null,'',url);remote=false}
}
bar.onclick=openProfile
if(target())openProfile()
else if(location.protocol!=='file:'){
 createPixelID().then(api=>{
  if(!api.currentUser||!api.currentUser.emailVerified||D.open)return
  const id=api.currentUser.uid
  api.getProfile().then(p=>{
   if(p&&id===api.currentUser?.uid&&!D.open&&avatars.includes(p.avatar))bar.innerHTML=face(p.avatar).replace('span class="picID"','i').replace('</span>','</i>')+'<b>Pixel ID</b>'
  }).catch(()=>{})
 }).catch(()=>{})
}
