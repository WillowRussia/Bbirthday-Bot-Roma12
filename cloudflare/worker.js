// Telegram webhook and authenticated API for the scheduled Python bot.
const BASE = [{"username":"@abdu_kharimov_22","display_name":"Абдухат","day":22,"month":1},{"username":"@Jam_Dj_1904","display_name":"Джамалиддин","day":19,"month":4},{"username":null,"display_name":"Билол","day":6,"month":5},{"username":"@TetovM","display_name":"Максимс","day":7,"month":5},{"username":"@CaS1E","display_name":"Илья","day":4,"month":6},{"username":null,"display_name":"Фирдавс","day":13,"month":6},{"username":"@txriy","display_name":"Амир","day":25,"month":6},{"username":"@murodjonuz","display_name":"Муродджон","day":2,"month":7},{"username":null,"display_name":"Дарий","day":18,"month":7},{"username":"@Dravstvuy","display_name":"Амир","day":29,"month":7},{"username":"@tyrsos","display_name":"Настя","day":20,"month":8},{"username":"@PAS_Top4ik","display_name":"Саид","day":23,"month":8},{"username":"@ace_702","display_name":"Ace 702","day":7,"month":9},{"username":"@Abduaxat01","display_name":"Абдухат","day":19,"month":9},{"username":"@k39dydshol","display_name":null,"day":11,"month":10},{"username":"@libertyndestiny","display_name":"Люба","day":17,"month":11},{"username":"@Arteabuxgaltea","display_name":"Арслан","day":19,"month":11},{"username":"@AbbosM_tg","display_name":"Аббос","day":19,"month":11},{"username":"@Shadow_King16","display_name":"Шухрат","day":20,"month":11},{"username":"@Lukito_11","display_name":"Хожи","day":28,"month":11},{"username":"@mirhojio7","display_name":"Мирходжи","day":6,"month":12},{"username":"@pug357","display_name":"Эрик","day":10,"month":12},{"username":"@Cho_xochish","display_name":"Бахти","day":13,"month":12}];
const COMMANDS = [
["help","Список команд"],["birthdays","Календарь на год"],["calendar","Календарь на месяц"],["next","Ближайшие именинники"],["today","Сегодняшние именинники"],["register","Однократно зарегистрировать свою дату"],["mybirthday","Моя дата"],["stats","Статистика"],["random","Случайное поздравление"],["starrdrop","Открыть подарок в день рождения"]];
const ADMIN_HELP = "🔐 Закрытая панель Roma12\n\n/table — список записей с идентификаторами\n/addbirthday @username ДД.ММ Имя — новая запись\n/addbirthday - ДД.ММ Имя — запись без ника\n/editbirthday @username ДД.ММ Имя — изменить запись (можно использовать ID из /table)\n/deletebirthday @username — удалить запись (или ID)\n/testdrop — проверить случайный подарок\n/stats — статистика\n\nИзменения сохраняются в общей базе D1.";
const PRIVATE_COMMANDS = ["admin","table","addbirthday","editbirthday","deletebirthday","testdrop"];
const DROPS = [
 ["rare",50,"Редкий","🌱 Зелёный буст!",["+100 к праздничному настроению","Антитильт на одну катку","Заряд терпения против рандомов"]],
 ["super_rare",28,"Сверхредкий","💎 Синий джекпот!",["+500 к удачным камбэкам","Бонус к хорошим новостям на неделю","Командный бафф: друзья всегда онлайн"]],
 ["epic",15,"Эпический","⚡ Эпический бафф!",["Иммунитет к тильту на месяц","+1500 к красивым победам","Ульта радости заряжена на 100%"]],
 ["mythic",5,"Мифический","🔥 Мифическая удача!",["Год без скучных каток","Пассивка: превращать фейлы в легендарные истории","Бесконечный запас праздничного вайба"]],
 ["legendary",2,"Легендарный","👑 ЛЕГЕНДАРНЫЙ ДРОП!",["Пожизненный титул легенды Roma12","+9999 к удаче и иммунитет к плохому настроению","Суперсила: превращать каждый день в победную серию"]]
];
async function isAdmin(env,m){
  if(m.sender_chat||!m.from||m.from.is_bot)return false;
  try {const member=await tg(env,"getChatMember",{chat_id:env.CHAT_ID,user_id:m.from.id});return ["creator","administrator"].includes(member.status);} catch{return false;}
}
function pickDrop(){
  let roll=Math.random()*100;for(const d of DROPS){roll-=d[1];if(roll<0)return {asset:d[0],rarity:d[2],title:d[3],reward:d[4][Math.floor(Math.random()*d[4].length)]};}
}
async function sendDrop(env,chat,person,drop,test=false){
  const caption=(test?"🧪 Тестовый Starr Drop\n\n":"🎁 Праздничный Starr Drop для "+person+"!\n\n")+drop.title+"\n"+drop.rarity+" • "+drop.reward+"\n\nШуточная награда Roma12, не предмет Brawl Stars.";
  const url="https://raw.githubusercontent.com/WillowRussia/Bbirthday-Bot-Roma12/main/assets/starr_drops/"+drop.asset+".png";
  await tg(env,"sendPhoto",{chat_id:chat,photo:url,caption});
}
function baseKey(p,i){return nick(p)||"base_"+(i+1);}
async function claimDrop(env,user){
  const today=dateNow(), uname=user.username?"@"+user.username:null;
  const self=await env.DB.prepare("SELECT * FROM registrations WHERE user_id=?").bind(String(user.id)).first();
  const base=uname?BASE.find(p=>nick(p)===nick({username:uname})):null;
  const override=uname?await env.DB.prepare("SELECT * FROM registrations WHERE lower(username)=? OR original_username=?").bind(uname.toLowerCase(),nick({username:uname})).first():null;
  // Only an ID-owned registration, or an unclaimed legacy/admin-created username, may be used.
  const row=self||override;
  if(row && row.user_id!==String(user.id) && !row.user_id.startsWith("legacy:") && !row.user_id.startsWith("admin:"))return {error:"Этот подарок принадлежит другому участнику."};
  const p=row||base;
  if(!p||p.deleted||dateLabel(p)!==today.slice(8,10)+"."+today.slice(5,7))return {error:"🎂 Подарок доступен только в твой день рождения."};
  const identity=row?.original_username|| (base?nick(base):row?.user_id)||String(user.id);
  const proposed=pickDrop();
  await env.DB.prepare("INSERT OR IGNORE INTO starr_claims(date,person_key,user_id,asset,rarity,title,reward) VALUES(?,?,?,?,?,?,?)").bind(today,identity,String(user.id),proposed.asset,proposed.rarity,proposed.title,proposed.reward).run();
  const stored=await env.DB.prepare("SELECT * FROM starr_claims WHERE date=? AND person_key=?").bind(today,identity).first();
  if(!stored||stored.user_id!==String(user.id))return {error:"⭐ Подарок уже открыт."};
  return {person:name(p),drop:stored};
}
async function openDrop(env,user,chat,callback){
  const claim=await claimDrop(env,user);
  if(claim.error){if(callback)await tg(env,"answerCallbackQuery",{callback_query_id:callback,text:claim.error,show_alert:true});else await reply(env,chat,claim.error);return;}
  // A persistent claim prevents rerolls; an atomic delivery lock prevents duplicate sends.
  const lock=await env.DB.prepare("UPDATE starr_claims SET delivery=1 WHERE date=? AND person_key=? AND delivery=0").bind(claim.drop.date,claim.drop.person_key).run();
  if(!lock.meta.changes){const msg="⭐ Подарок уже открыт или отправляется.";if(callback)await tg(env,"answerCallbackQuery",{callback_query_id:callback,text:msg,show_alert:true});else await reply(env,chat,msg);return;}
  try{await sendDrop(env,chat,claim.person,claim.drop);await env.DB.prepare("UPDATE starr_claims SET delivery=2 WHERE date=? AND person_key=?").bind(claim.drop.date,claim.drop.person_key).run();}
  catch(e){await env.DB.prepare("UPDATE starr_claims SET delivery=0 WHERE date=? AND person_key=? AND delivery=1").bind(claim.drop.date,claim.drop.person_key).run();if(callback)await tg(env,"answerCallbackQuery",{callback_query_id:callback,text:"Ошибка отправки. Попробуй ещё раз.",show_alert:true});else await reply(env,chat,"Ошибка отправки. Попробуй ещё раз.");return;}
  if(callback)await tg(env,"answerCallbackQuery",{callback_query_id:callback,text:"🎉 Подарок открыт!"});
}
const HELP = COMMANDS.map(([c,d])=>"/"+c+" — "+d).join("\n")+"\n\nРегистрация: /register 13.12 Имя\nКалендарь: /calendar 12";
const json = (data,status=200)=>Response.json(data,{status});
const dateNow = ()=>new Date(Date.now()+5*3600000).toISOString().slice(0,10);
const nick = p=>(p.username||"").replace(/^@/,"").toLowerCase();
const name = p=>p.display_name && p.username ? p.display_name+" ("+p.username+")" : p.display_name||p.username||"Без имени";
const dateLabel = p=>String(p.day).padStart(2,"0")+"."+String(p.month).padStart(2,"0");
const sorted = a=>a.sort((x,y)=>x.month-y.month||x.day-y.day||name(x).localeCompare(name(y)));
async function roster(env) {
  const {results}=await env.DB.prepare("SELECT username,display_name,day,month,original_username FROM registrations WHERE deleted=0").all();
  const {results:tomb}=await env.DB.prepare("SELECT original_username FROM registrations WHERE original_username IS NOT NULL").all();
  const replaced=new Set(tomb.map(p=>p.original_username));
  return sorted([...BASE.filter((p,i)=>!replaced.has(baseKey(p,i))),...results.map(({original_username,...p})=>p)]);
}
async function tg(env,method,data) {
  const response=await fetch("https://api.telegram.org/bot"+env.TELEGRAM_BOT_TOKEN+"/"+method,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
  const result=await response.json();
  if(!response.ok||!result.ok)throw Error("Telegram "+method+" failed");
  return result.result;
}
async function reply(env,chat,text){
  // Split lengthy calendars across Telegram messages.
  let buffer="";
  for(const line of text.split("\n")){
    if(buffer.length+line.length>3800){await tg(env,"sendMessage",{chat_id:chat,text:buffer});buffer="";}
    buffer+=(buffer?"\n":"")+line;
  }
  if(buffer)await tg(env,"sendMessage",{chat_id:chat,text:buffer});
}
function nextDate(p,today){
  const year=Number(today.slice(0,4));
  for(let y=year;y<=year+8;y++){
    const d=new Date(Date.UTC(y,p.month-1,p.day));
    if(d.getUTCMonth()!==p.month-1)continue;
    const iso=d.toISOString().slice(0,10);
    if(iso>=today)return iso;
  }
}
async function handle(env,m){
  const privateChat=m.chat?.type==="private";
  if((!privateChat&&String(m.chat?.id)!==String(env.CHAT_ID))||!m.from||m.from.is_bot||!m.text?.startsWith("/"))return;
  const [head,...rest]=m.text.trim().split(/\s+/);
  const [cmd,target]=head.slice(1).toLowerCase().split("@");
  if(target&&target!==String(env.BOT_USERNAME||"").replace(/^@/,"").toLowerCase())return;
  const adminOnly=PRIVATE_COMMANDS.includes(cmd);
  if(!COMMANDS.some(([c])=>c===cmd)&&cmd!=="start"&&!adminOnly)return;
  if(adminOnly&&!privateChat)return; // Never advertise admin commands in the group.
  let admin=false;
  if(privateChat){
    admin=await isAdmin(env,m);
    if(!admin){if(cmd==="start"||cmd==="help")await reply(env,m.chat.id,"Бот работает в группе Roma12.");return;}
    if(cmd==="start"||cmd==="help"||cmd==="admin"){await reply(env,m.chat.id,ADMIN_HELP);return;}
    if(!adminOnly&&cmd!=="stats")return;
  }
  if(cmd==="testdrop"){await sendDrop(env,m.chat.id,"",pickDrop(),true);return;}
  if(cmd==="starrdrop"){await openDrop(env,m.from,m.chat.id);return;}
  if(cmd==="table"){
    const {results}=await env.DB.prepare("SELECT * FROM registrations").all();
    const replaced=new Set(results.map(p=>p.original_username).filter(Boolean));
    const rows=[...BASE.map((p,i)=>({...p,key:baseKey(p,i)})).filter(p=>!replaced.has(p.key)),...results.map(p=>({...p,key:p.user_id}))];
    await reply(env,m.chat.id,"📋 Таблица именинников (ID | дата | имя | ник)\n"+rows.map(p=>p.key+" | "+dateLabel(p)+" | "+(p.display_name||"—")+" | "+(p.username||"—")+(p.deleted?" [удалён]":"")).join("\n"));return;
  }
  await env.DB.prepare("UPDATE counters SET value=value+1 WHERE key='commands'").run();
  const today=dateNow(), people=await roster(env), user=m.from, uname=user.username?"@"+user.username:null;
  const self=await env.DB.prepare("SELECT * FROM registrations WHERE user_id=?").bind(String(user.id)).first();
  const legacy=uname?BASE.find(p=>nick(p)===nick({username:uname})):null;
  let out=HELP;
  switch(cmd){
    case "birthdays": out="🎂 Календарь дней рождения\n"+people.map(p=>dateLabel(p)+" — "+name(p)).join("\n");break;
    case "calendar": {
      const month=rest.length?Number(rest[0]):Number(today.slice(5,7));
      if(!Number.isInteger(month)||month<1||month>12){out="Используй /calendar 1–12";break;}
      const rows=people.filter(p=>p.month===month);
      out="📅 Месяц "+month+"\n"+(rows.length?rows.map(p=>dateLabel(p)+" — "+name(p)).join("\n"):"Нет именинников");break;
    }
    case "today": {const rows=people.filter(p=>dateLabel(p)===today.slice(8,10)+"."+today.slice(5,7));out=rows.length?"🎉 Сегодня: "+rows.map(name).join(", "):"Сегодня именинников нет.";break;}
    case "next": {const rows=people.map(p=>({p,d:nextDate(p,today)})).sort((a,b)=>a.d.localeCompare(b.d));out=rows.length?"🎂 "+rows[0].d.split("-").reverse().join(".")+" — "+rows.filter(x=>x.d===rows[0].d).map(x=>name(x.p)).join(", "):"Нет именинников";break;}
    case "mybirthday": {const override=legacy?await env.DB.prepare("SELECT * FROM registrations WHERE original_username=?").bind(nick(legacy)).first():null;const current=self||override||legacy;const p=current&&!current.deleted?current:null;out=p?dateLabel(p)+" — "+name(p):"Используй /register ДД.ММ Имя";break;}
    case "register": {
      if(self||legacy){out="🔒 Дата уже зарегистрирована. Для изменения обратись к администратору.";break;}
      if(!uname){out="Для первой регистрации установи публичный Telegram @username.";break;}
      const match=/^(\d{1,2})\.(\d{1,2})$/.exec(rest[0]||"");
      if(!match){out="Формат: /register 13.12 Имя";break;}
      const day=Number(match[1]),month=Number(match[2]),d=new Date(Date.UTC(2024,month-1,day));
      if(month<1||month>12||day<1||d.getUTCMonth()!==month-1){out="Некорректная дата.";break;}
      const display=(rest.slice(1).join(" ")||self?.display_name||legacy?.display_name||user.first_name||"Участник").slice(0,80);
      // A legacy username may be claimed only once. Stable Telegram ID owns all later edits.
      const original=null;
      const owner=original?await env.DB.prepare("SELECT user_id FROM registrations WHERE original_username=?").bind(original).first():null;
      if(owner&&owner.user_id!==String(user.id)){out="Эта запись уже привязана к другому аккаунту. Обратись к администратору.";break;}
      const inserted=await env.DB.prepare("INSERT OR IGNORE INTO registrations(user_id,username,display_name,day,month,original_username,deleted) SELECT ?,?,?,?,?,?,0 WHERE NOT EXISTS (SELECT 1 FROM registrations WHERE lower(username)=lower(?))").bind(String(user.id),uname,display,day,month,original,uname).run();
      if(!inserted.meta.changes){out="🔒 Запись уже существует. Обратись к администратору.";break;}
      out="✅ Дата сохранена: "+dateLabel({day,month})+" — "+display;break;
    }
    case "addbirthday":
    case "editbirthday":
    case "deletebirthday": {
      const input=rest[0]||"", targetNick=input.replace(/^@/,"").toLowerCase();
      const adding=cmd==="addbirthday", deleting=cmd==="deletebirthday";
      if(!input|| (adding&&input!=="-"&&!/^@[a-z0-9_]{5,32}$/i.test(input))){out="Формат: /addbirthday @username ДД.ММ Имя (или - вместо ника)";break;}
      const {results:matches}=await env.DB.prepare("SELECT * FROM registrations WHERE user_id=? OR lower(username)=? OR original_username=?").bind(input,"@"+targetNick,targetNick).all();
      if(matches.length>1){out="Несколько записей совпадают. Используй точный ID из /table.";break;}
      const existing=matches[0];
      const index=BASE.findIndex((p,i)=>baseKey(p,i)===targetNick);
      const base=index<0?null:BASE[index];
      if(adding&&(existing||base)){out="Запись уже существует. Используй /editbirthday.";break;}
      if(!adding&&!existing&&!base){out="Запись не найдена. Используй /table.";break;}
      const p=existing||base||{username:input==="-"?null:input};
      const key=existing?.user_id||(base?"legacy:"+baseKey(base,index):"admin:"+crypto.randomUUID());
      const originalNick=existing?existing.original_username:base?baseKey(base,index):null;
      let day=p.day,month=p.month,display=p.display_name||p.username||"Участник";
      if(!deleting){
        const match=/^(\d{1,2})\.(\d{1,2})$/.exec(rest[1]||"");
        if(!match){out="Укажи ID или @username, дату ДД.ММ и имя.";break;}
        day=Number(match[1]);month=Number(match[2]);
        if(month<1||month>12||day<1||new Date(Date.UTC(2024,month-1,day)).getUTCMonth()!==month-1){out="Некорректная дата.";break;}
        display=(rest.slice(2).join(" ")||display).slice(0,80);
        if(adding&&input==="-"&&!rest.slice(2).join(" ").trim()){out="Укажи имя.";break;}
      }
      await env.DB.prepare("INSERT INTO registrations(user_id,username,display_name,day,month,original_username,deleted) VALUES(?,?,?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET display_name=excluded.display_name,day=excluded.day,month=excluded.month,deleted=excluded.deleted").bind(key,p.username,display,day,month,originalNick,deleting?1:0).run();
      out=deleting?"✅ Запись удалена: "+display:"✅ Запись сохранена: "+dateLabel({day,month})+" — "+display;break;
    }
    case "stats": {
      const totals=await env.DB.prepare("SELECT COUNT(*) AS runs,COALESCE(SUM(people),0) AS people,MAX(date) AS last FROM congratulations").first();
      const count=await env.DB.prepare("SELECT value FROM counters WHERE key='commands'").first();
      const reg=await env.DB.prepare("SELECT COUNT(*) AS n FROM registrations WHERE deleted=0").first();
      out="📊 Участников: "+people.length+"\nПоздравительных дней: "+totals.runs+"\nПоздравлено: "+totals.people+"\nКоманд: "+count.value+"\nСамостоятельных регистраций: "+reg.n+"\nПоследнее поздравление: "+(totals.last||"нет данных")+"\nСтатистика с момента подключения.";break;
    }
    case "random": {const phrases=["Желаем апать кубки без тильта!","Пусть каждый матч будет победным!","Желаем легендарного везения!","Пусть каждый день приносит радость!"];out=phrases[Math.floor(Math.random()*phrases.length)];break;}
  }
  await reply(env,m.chat.id,out);
}
export default {async fetch(request,env){
  const path=new URL(request.url).pathname;
  try{
    if(path==="/"&&request.method==="GET")return new Response("Birthday Bot");
    if(path==="/telegram"&&request.method==="POST"){
      if(!env.WEBHOOK_SECRET||request.headers.get("X-Telegram-Bot-Api-Secret-Token")!==env.WEBHOOK_SECRET)return json({error:"forbidden"},403);
      const update=await request.json();if(update.message)await handle(env,update.message);
      const cb=update.callback_query;
      if(cb&&cb.data==="birthday_drop"&&String(cb.message?.chat?.id)===String(env.CHAT_ID)&&!cb.from?.is_bot)await openDrop(env,cb.from,cb.message.chat.id,cb.id);
      return json({ok:true});
    }
    if(!env.API_SECRET||request.headers.get("Authorization")!=="Bearer "+env.API_SECRET)return json({error:"forbidden"},403);
    if(path==="/api/birthdays"&&request.method==="GET")return json({birthdays:await roster(env)});
    if(path==="/api/congratulations"&&request.method==="POST"){
      const data=await request.json();
      if(!/^\d{4}-\d{2}-\d{2}$/.test(data.date)||!Number.isInteger(data.people)||data.people<1)return json({error:"invalid"},400);
      await env.DB.prepare("INSERT OR IGNORE INTO congratulations(date,people) VALUES(?,?)").bind(data.date,data.people).run();return json({ok:true});
    }
    if(path==="/api/setup"&&request.method==="POST"){
      await tg(env,"setMyCommands",{commands:COMMANDS.map(([command,description])=>({command,description}))});
      await tg(env,"setWebhook",{url:new URL("/telegram",request.url).href,secret_token:env.WEBHOOK_SECRET,allowed_updates:["message","callback_query"]});return json({ok:true});
    }
    return json({error:"not found"},404);
  }catch(e){console.error("Request failed",e.name);return json({error:"internal"},500);}
}};
