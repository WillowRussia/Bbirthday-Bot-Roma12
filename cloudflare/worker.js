// Telegram webhook and authenticated API for the scheduled Python bot.
const BASE = [{"username":"@abdu_kharimov_22","display_name":"Абдухат","day":22,"month":1},{"username":"@Jam_Dj_1904","display_name":"Джамалиддин","day":19,"month":4},{"username":null,"display_name":"Билол","day":6,"month":5},{"username":"@TetovM","display_name":"Максимс","day":7,"month":5},{"username":"@CaS1E","display_name":"Илья","day":4,"month":6},{"username":null,"display_name":"Фирдавс","day":13,"month":6},{"username":"@txriy","display_name":"Амир","day":25,"month":6},{"username":"@murodjonuz","display_name":"Муродджон","day":2,"month":7},{"username":null,"display_name":"Дарий","day":18,"month":7},{"username":"@Dravstvuy","display_name":"Амир","day":29,"month":7},{"username":"@tyrsos","display_name":"Настя","day":20,"month":8},{"username":"@PAS_Top4ik","display_name":"Саид","day":23,"month":8},{"username":"@ace_702","display_name":"Ace 702","day":7,"month":9},{"username":"@Abduaxat01","display_name":"Абдухат","day":19,"month":9},{"username":"@k39dydshol","display_name":null,"day":11,"month":10},{"username":"@libertyndestiny","display_name":"Люба","day":17,"month":11},{"username":"@Arteabuxgaltea","display_name":"Арслан","day":19,"month":11},{"username":"@AbbosM_tg","display_name":"Аббос","day":19,"month":11},{"username":"@Shadow_King16","display_name":"Шухрат","day":20,"month":11},{"username":"@Lukito_11","display_name":"Хожи","day":28,"month":11},{"username":"@mirhojio7","display_name":"Мирходжи","day":6,"month":12},{"username":"@pug357","display_name":"Эрик","day":10,"month":12},{"username":"@Cho_xochish","display_name":"Бахти","day":13,"month":12}];
const COMMANDS = [
["help","Список команд"],["birthdays","Календарь на год"],["calendar","Календарь на месяц"],["next","Ближайшие именинники"],["today","Сегодняшние именинники"],["register","Однократно зарегистрировать свою дату"],["mybirthday","Моя дата"],["stats","Статистика"],["starrdrop","Открыть подарок в день рождения"],["profile","Открыть личный кабинет"],["myid","Узнать свой Telegram ID"]];
const GROUP_COMMANDS=COMMANDS.filter(([c])=>["help","birthdays","calendar","next","today","starrdrop"].includes(c));
const PERSONAL_COMMANDS=COMMANDS.filter(([c])=>["help","register","mybirthday","stats","profile","myid"].includes(c));
const ADMIN_HELP = "🔐 Закрытая панель Roma12\n\n/table — список записей с идентификаторами\n/addbirthday @username ДД.ММ Имя — новая запись\n/addbirthday - ДД.ММ Имя — запись без ника\n/editbirthday @username ДД.ММ Имя — изменить запись (можно использовать ID из /table)\n/deletebirthday @username — удалить запись (или ID)\n/testdrop — проверить случайный подарок\n/bindid ID_строки Telegram_ID — подтвердить привязку\n/stats — статистика\n\nИзменения сохраняются в общей базе D1.";
const PRIVATE_COMMANDS = ["admin","table","addbirthday","editbirthday","deletebirthday","testdrop","bindid"];
const DROPS = [
  [
    "rare",
    50,
    "Редкий",
    "🌱 Зелёный буст!",
    [
      "+100 к праздничному настроению",
      "Антитильт на одну катку",
      "Заряд терпения против рандомов",
      "+200 к точности тапов",
      "Щит от случайного минус кубка",
      "Бесплатный кусочек виртуального торта",
      "Гаджет: перерыв на чай",
      "Заряд хорошего настроения до вечера",
      "Плюс один удачный пик",
      "Талисман против лагов",
      "Бонус к меткости на разминке",
      "Запас мемов на сегодня",
      "Пассивка: не злиться на кусты",
      "Праздничный пин с улыбкой",
      "Один счастливый респавн",
      "Порция энергии для следующей катки",
      "+150 к скорости поиска тиммейта",
      "Виртуальная медаль за выживание",
      "Скидка на переживания: 100%",
      "Удачный рикошет судьбы",
      "Мини-бафф на все планы дня",
      "Режим без лишней суеты",
      "Плюс один повод посмеяться",
      "Гаджет: мгновенное восстановление вайба",
      "Броня от мелких неприятностей",
      "Карманный запас конфетти",
      "Бонус к терпению в очереди",
      "Праздничная перезарядка сил",
      "Три виртуальных печеньки за красивую игру",
      "Пин «Сегодня мой день»"
    ]
  ],
  [
    "super_rare",
    28,
    "Сверхредкий",
    "💎 Синий джекпот!",
    [
      "+500 к удачным камбэкам",
      "Бонус к хорошим новостям на неделю",
      "Командный бафф: друзья всегда онлайн",
      "Щит от трёх неудачных каток",
      "Гаджет: отмена плохого настроения",
      "+750 к дружеским подколам",
      "Счастливый подбор команды на вечер",
      "Пассивка: находить смешное в любом фейле",
      "Запас терпения на весь турнир",
      "Бонус к скорости апа настроения",
      "Виртуальный пропуск на вечеринку победителей",
      "Режим идеального тайминга",
      "Удвоенный заряд мотивации",
      "Пять счастливых респавнов",
      "Пин «Я вообще-то тащу»",
      "Бафф на удачные решения",
      "Защита от внезапного тильта",
      "Комбо: чай, торт и победа",
      "Магнит для хороших компаний",
      "Плюс 48 часов праздничного вайба",
      "Талисман уверенности перед финалом",
      "Гаджет: перемотка неловкого момента",
      "Бонус к командной химии",
      "Виртуальный скин «Любимчик судьбы»",
      "Сундук удачных совпадений",
      "Неделя без скучных разговоров",
      "Буст к терпению на сложных картах",
      "Заряд харизмы для голосового чата",
      "Пассивка: всегда находить повод для праздника",
      "Внеочередная порция удачи от Roma12"
    ]
  ],
  [
    "epic",
    15,
    "Эпический",
    "⚡ Эпический бафф!",
    [
      "Иммунитет к тильту на месяц",
      "+1500 к красивым победам",
      "Ульта радости заряжена на 100%",
      "Звёздная сила: камбэк из любой ситуации",
      "Скин «Повелитель праздничного хаоса»",
      "+2000 к харизме в голосовом чате",
      "Месяц с заряженной ультой оптимизма",
      "Титул «Главный герой катки»",
      "Гаджет: телепорт из неловких ситуаций",
      "Броня от токсичности на весь сезон",
      "Магнит для невероятных совпадений",
      "Эпический запас сил на новые цели",
      "Комбо из трёх удачных решений подряд",
      "Пропуск в клуб красивых камбэков",
      "Супер: превращать понедельник в выходной по настроению",
      "Пассивка: повышать мораль всей команды",
      "Виртуальная корона MVP вечера",
      "Режим «Ничего не может испортить праздник»",
      "Месяц уверенных пиков",
      "Талисман для самых смелых планов",
      "Двойной опыт за каждую хорошую историю",
      "Гаджет: мгновенный сбор друзей",
      "Эпическая лицензия на мемы без ограничений",
      "Защитное поле от лишних переживаний",
      "Плюс один уровень к жизненному мастерству",
      "Скин «Тортовый терминатор»",
      "Суперзаряд для выполнения мечты",
      "Сезонный абонемент на хорошее настроение",
      "Тройной бонус за дружескую поддержку",
      "Золотая медаль за борьбу до конца"
    ]
  ],
  [
    "mythic",
    5,
    "Мифический",
    "🔥 Мифическая удача!",
    [
      "Год без скучных каток",
      "Пассивка: превращать фейлы в легендарные истории",
      "Бесконечный запас праздничного вайба",
      "Звёздная сила: удача в самый нужный момент",
      "Мифический титул «Архитектор камбэков»",
      "Щит от уныния на целый год",
      "Гаджет: призыв идеального тиммейта",
      "+5000 к исполнению планов",
      "Пассивка: любая ошибка становится опытом",
      "Супер: превращать трудности в трофеи",
      "Виртуальный скин «Владыка ночного лобби»",
      "Год незабываемых приключений",
      "Мифический магнит для крутых возможностей",
      "Бесконечный запас смелости перед новым уровнем",
      "Командная аура: все рядом чувствуют себя лучше",
      "Пропуск в зал героев Roma12",
      "Критический удар по скуке",
      "Редчайший артефакт: спокойствие в овертайме",
      "Год с повышенным шансом на счастливые встречи",
      "Заряд вдохновения на все большие проекты",
      "Суперспособность: делать невозможное возможным",
      "Мифическая броня от сомнений в себе",
      "Талисман самых ярких побед",
      "Виртуальный кубок за легендарную выдержку",
      "Гаджет: находить выход даже из тупика",
      "Пассивка: собирать вокруг себя хороших людей",
      "Сезон без исчерпания фантазии",
      "Мифический билет в лучшее приключение года",
      "Аура удачи для всей команды",
      "Невидимый щит от драм в лобби"
    ]
  ],
  [
    "legendary",
    2,
    "Легендарный",
    "👑 ЛЕГЕНДАРНЫЙ ДРОП!",
    [
      "Пожизненный титул легенды Roma12",
      "+9999 к удаче и иммунитет к плохому настроению",
      "Суперсила: превращать каждый день в победную серию",
      "Бессрочный титул «Босс финального раунда»",
      "Легендарный скин «Король всех камбэков»",
      "Золотая корона за бесконечный запас харизмы",
      "Суперсила: заряжать оптимизмом всю команду",
      "Артефакт вечной дружбы Roma12",
      "+10000 к смелости воплощать мечты",
      "Пожизненный пропуск в зал славы клуба",
      "Легендарная пассивка: находить возможности там, где их не ждут",
      "Титул «Последний босс плохого настроения»",
      "Золотой ключ от новых приключений",
      "Бесконечный заряд жизненной ульты",
      "Легендарный щит от потери веры в себя",
      "Скин «Император праздничного сервера»",
      "Кубок за умение подниматься после любого поражения",
      "Супер: превращать мечты в выполненные квесты",
      "Вечная медаль за верность друзьям",
      "Легендарный артефакт «Идеальный тайминг»",
      "Пассивка: каждый новый год лучше предыдущего по настроению",
      "Титул «Главный герой собственной истории»",
      "Золотой пропуск на все будущие праздники",
      "Бесконечный запас вдохновения для великих дел",
      "Легендарная аура дружеских побед",
      "Неразрушимый талисман уверенности",
      "Суперспособность: делать обычные дни особенными",
      "Трофей «Непобедимый праздничный вайб»",
      "Вечный статус MVP дружеского лобби",
      "Легендарный джекпот: здоровье, счастье и крутые приключения"
    ]
  ]
];
async function isAdmin(env,m){
  if(m.sender_chat||!m.from||m.from.is_bot)return false;
  try {if(!env.OWNER_ID)return false;const role=await miniRole(env,m.from);return role==="owner"||role==="admin";} catch{return false;}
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
const HELP = GROUP_COMMANDS.map(([c,d])=>"/"+c+" — "+d).join("\n")+"\n\nКалендарь: /calendar 12";
const PERSONAL_HELP=PERSONAL_COMMANDS.map(([c,d])=>"/"+c+" — "+d).join("\n")+"\n\nРегистрация: /register 13.12 Имя\nПраздничный Starr Drop открывается в группе Roma12.";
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
  if(!privateChat&&!GROUP_COMMANDS.some(([c])=>c===cmd)){
    if(PERSONAL_COMMANDS.some(([c])=>c===cmd))await tg(env,"sendMessage",{chat_id:m.chat.id,text:"🔒 Эта команда доступна в личных сообщениях бота.",reply_markup:{inline_keyboard:[[{text:"Перейти к боту",url:"https://t.me/"+String(env.BOT_USERNAME).replace(/^@/,"")}]]}});
    return;
  }
  if(privateChat&&cmd==="starrdrop"){await reply(env,m.chat.id,"🎁 Открой Starr Drop в группе Roma12, чтобы друзья увидели твою награду!");return;}
  if(cmd==="myid"){
    if(privateChat)await reply(env,m.chat.id,"Твой Telegram ID: "+m.from.id+"\nПередай его администратору для привязки даты рождения.");
    else await reply(env,m.chat.id,"Отправь /myid в личные сообщения бота.");
    return;
  }
  if(cmd==="profile"&&privateChat){await tg(env,"sendMessage",{chat_id:m.chat.id,text:"Личный кабинет Roma12",reply_markup:{inline_keyboard:[[{text:"Открыть приложение",web_app:{url:"https://birthday-bot.iv040606.workers.dev/app"}}]]}});return;}
  if(cmd==="profile"){await reply(env,m.chat.id,"Открой личные сообщения бота и отправь /profile.");return;}
  if(cmd==="starrdrop"){
    if(privateChat){
      let role;
      try{role=await miniRole(env,m.from);}catch{await reply(env,m.chat.id,"⚠️ Не удалось проверить доступ. Попробуй чуть позже.");return;}
      if(!role){await reply(env,m.chat.id,"🔒 Подарки доступны участникам Roma12.");return;}
    }
    try{await openDrop(env,m.from,m.chat.id);}
    catch(e){console.error("Starr Drop failed",e.name);await reply(env,m.chat.id,"⚠️ Не удалось открыть Starr Drop. Попробуй позже или сообщи администратору.");}
    return;
  }
  if(adminOnly&&!privateChat)return; // Never advertise admin commands in the group.
  let admin=false;
  if(privateChat){
    let role;try{role=await miniRole(env,m.from);}catch{}
    if(!role){if(!adminOnly)await reply(env,m.chat.id,"🔒 Доступ только для участников Roma12.");return;}
    admin=role==="admin"||role==="owner";
    if(adminOnly&&!admin)return;
    if(cmd==="start"||cmd==="help"||cmd==="admin"){await reply(env,m.chat.id,PERSONAL_HELP+(admin?"\n\n"+ADMIN_HELP:""));return;}
    if(!adminOnly&&!PERSONAL_COMMANDS.some(([c])=>c===cmd)){await reply(env,m.chat.id,"Эта команда доступна в группе Roma12.");return;}
  }
  if(cmd==="bindid"){const result=await bindBirthday(env,rest[0],rest[1]||"",String(m.from.id));await reply(env,m.chat.id,result.ok?"✅ Telegram ID привязан: "+result.id:result.error);return;}
  if(cmd==="testdrop"){await sendDrop(env,m.chat.id,"",pickDrop(),true);return;}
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
  let out=privateChat?PERSONAL_HELP:HELP;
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
    case "mybirthday": {const override=legacy?await env.DB.prepare("SELECT * FROM registrations WHERE original_username=?").bind(nick(legacy)).first():null;const current=self||override||legacy;const p=current&&!current.deleted&&(!current.user_id||!/^\d+$/.test(current.user_id)||current.user_id===String(user.id))?current:null;out=p?dateLabel(p)+" — "+name(p):"Используй /register ДД.ММ Имя";break;}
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
  }
  await reply(env,m.chat.id,out);
}

async function miniIdentity(request,env){
  const raw=request.headers.get("X-Telegram-Init-Data")||"";
  if(!raw||raw.length>16000)return null;
  const params=new URLSearchParams(raw), hash=params.get("hash");
  if(!hash||!/^[a-f0-9]{64}$/i.test(hash))return null;
  const keys=[...params.keys()];
  if(new Set(keys).size!==keys.length)return null;
  params.delete("hash");
  const check=[...params.entries()].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(([k,v])=>k+"="+v).join("\n");
  const enc=new TextEncoder();
  const key=await crypto.subtle.importKey("raw",enc.encode("WebAppData"),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const secret=await crypto.subtle.sign("HMAC",key,enc.encode(env.TELEGRAM_BOT_TOKEN));
  const verifyKey=await crypto.subtle.importKey("raw",secret,{name:"HMAC",hash:"SHA-256"},false,["verify"]);
  const sig=Uint8Array.from(hash.match(/../g),x=>parseInt(x,16));
  if(!await crypto.subtle.verify("HMAC",verifyKey,sig,enc.encode(check)))return null;
  const timestamp=Number(params.get("auth_date")), now=Math.floor(Date.now()/1000);
  if(!Number.isInteger(timestamp)||timestamp>now+60||now-timestamp>3600)return null;
  let user;try{user=JSON.parse(params.get("user"));}catch{return null;}
  if(!Number.isSafeInteger(user?.id)||user.id<1||user.is_bot)return null;
  return user;
}
async function miniRole(env,user){
  const id=String(user.id);
  if(env.OWNER_ID&&id===String(env.OWNER_ID).trim())return "owner";
  let member;
  try{member=await tg(env,"getChatMember",{chat_id:env.CHAT_ID,user_id:user.id});}catch{return null;}
  if(!["member","administrator","creator"].includes(member.status)&&!(member.status==="restricted"&&member.is_member))return null;
  const grant=await env.DB.prepare("SELECT user_id FROM mini_admins WHERE user_id=?").bind(id).first();
  return grant?"admin":"member";
}
async function miniRows(env){
  const {results}=await env.DB.prepare("SELECT * FROM registrations").all();
  const replaced=new Set(results.map(p=>p.original_username).filter(Boolean));
  return [...BASE.map((p,i)=>({...p,key:baseKey(p,i),deleted:0})).filter(p=>!replaced.has(p.key)),...results.map(p=>({...p,key:p.user_id}))];
}
async function miniProfile(env,user){
  // Existing nickname-only entries are not proof of account ownership.
  const row=await env.DB.prepare("SELECT display_name,username,day,month,deleted FROM registrations WHERE user_id=?").bind(String(user.id)).first();
  const {results}=await env.DB.prepare("SELECT date,asset,rarity,title,reward FROM starr_claims WHERE user_id=? ORDER BY date DESC").bind(String(user.id)).all();
  return {id:String(user.id),name:[user.first_name,user.last_name].filter(Boolean).join(" "),username:user.username||null,birthday:row&&!row.deleted?row:null,drops:results};
}

async function autoBindBirthday(env,user){
  const uid=String(user.id),username=nick(user);
  if(!username||user.is_bot||!/^\d{1,16}$/.test(uid))return;
  const rows=await miniRows(env);
  if(rows.some(p=>String(p.user_id||"")===uid))return;
  const matches=rows.filter(p=>nick(p)===username);
  if(matches.length!==1||matches[0].deleted||/^\d+$/.test(matches[0].user_id||""))return;
  // bindBirthday independently checks live group membership and current Telegram username.
  const result=await bindBirthday(env,matches[0].key,uid,"auto:"+uid);
  if(!result.ok)console.warn("Automatic birthday binding skipped",result.error);
}
async function bindBirthday(env,key,uid,actor){
  if(typeof key!=="string"||! /^\d{1,16}$/.test(uid)||!Number.isSafeInteger(Number(uid)))return {error:"Укажи корректный числовой Telegram ID."};
  const rows=await miniRows(env), p=rows.find(x=>x.key===key&&!x.deleted);
  if(!p)return {error:"Активная запись не найдена."};
  if(/^\d+$/.test(p.user_id||"")&&p.user_id!==uid)return {error:"Запись уже привязана к другому ID. Требуется ручная проверка владельцем."};
  if(rows.some(x=>x.key!==key&&x.user_id===uid))return {error:"Этот ID уже принадлежит другой записи."};
  let member;
  try{member=await tg(env,"getChatMember",{chat_id:env.CHAT_ID,user_id:uid});}catch{return {error:"Не удалось подтвердить участника через Telegram."};}
  if(!member.user||member.user.is_bot||String(member.user.id)!==uid||(!["member","administrator","creator"].includes(member.status)&&!(member.status==="restricted"&&member.is_member)))return {error:"Аккаунт не является участником Roma12."};
  const u=member.user;
  if(p.username&&nick(p)!==nick(u))return {error:"Ник аккаунта не совпадает с записью. Проверь личность и исправь ник в таблице."};
  const username=u.username?"@"+u.username:null;
  if(username&&rows.some(x=>x.key!==key&&nick(x)===nick({username})))return {error:"Ник уже принадлежит другой записи."};
  const index=BASE.findIndex((x,i)=>baseKey(x,i)===key);
  const original=index>=0?key:p.original_username||null;
  const statements=[];
  if(p.user_id){
    statements.push(env.DB.prepare("UPDATE registrations SET user_id=?,username=? WHERE user_id=? AND deleted=0").bind(uid,username,p.user_id));
  }else{
    statements.push(env.DB.prepare("INSERT INTO registrations(user_id,username,display_name,day,month,original_username,deleted) VALUES(?,?,?,?,?,?,0)").bind(uid,username,p.display_name||p.username||u.first_name||"Участник",p.day,p.month,original));
  }
  statements.push(env.DB.prepare("UPDATE mini_users SET username=NULL WHERE lower(username)=lower(?) AND user_id<>?").bind(u.username||"",uid));
  statements.push(env.DB.prepare("INSERT INTO mini_users(user_id,username,display_name,last_seen) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET username=excluded.username,display_name=excluded.display_name,last_seen=excluded.last_seen").bind(uid,u.username||null,[u.first_name,u.last_name].filter(Boolean).join(" ").slice(0,160),new Date().toISOString()));
  if(!original&&p.user_id&&p.user_id!==uid)statements.push(env.DB.prepare("UPDATE birthday_fallback_avatars SET person_key=? WHERE person_key=?").bind("row:"+uid,"row:"+p.user_id));
  statements.push(env.DB.prepare("INSERT INTO mini_audit(actor,action,target) VALUES(?,?,?)").bind(actor,"bind",key+" → "+uid));
  try{await env.DB.batch(statements);}catch{return {error:"Конфликт записей или ошибка базы. Обнови таблицу и повтори."};}
  return {ok:true,id:uid,username};
}
async function forwardedIdentity(env,m){
  if(m.chat?.type!=="private"||!m.forward_origin&&!m.forward_date)return false;
  if(!await isAdmin(env,m))return true;
  const u=m.forward_origin?.type==="user"?m.forward_origin.sender_user:m.forward_origin?null:m.forward_from;
  if(!u||u.is_bot){await reply(env,m.chat.id,"Не удалось определить ID: отправитель скрыт или сообщение переслано от канала. Попроси участника написать /myid в личку бота и передать ID, затем введи его в веб-панели.");return true;}
  let member;try{member=await tg(env,"getChatMember",{chat_id:env.CHAT_ID,user_id:u.id});}catch{}
  if(!member||(!["member","administrator","creator"].includes(member.status)&&!(member.status==="restricted"&&member.is_member))){await reply(env,m.chat.id,"Отправитель не подтверждён как участник Roma12.");return true;}
  const actual=member.user, uid=String(actual.id);
  const rows=await miniRows(env), matches=rows.filter(p=>!p.deleted&&(p.user_id===uid||actual.username&&nick(p)===nick(actual)));
  const text="👤 "+[actual.first_name,actual.last_name].filter(Boolean).join(" ")+"\n"+(actual.username?"@"+actual.username+"\n":"")+"Telegram ID: "+uid;
  if(matches.length===1){
    const p=matches[0];
    await reply(env,m.chat.id,text+"\n\nНайдена запись: "+name(p)+" • "+dateLabel(p)+"\nДля подтверждения привязки отправь:\n/bindid "+p.key+" "+uid);
  }else await reply(env,m.chat.id,text+"\n\nВыбери нужную запись через /table или введи ID в веб-консоли.");
  return true;
}

function fallbackKey(p){return p.original_username?"legacy:"+p.original_username:!p.user_id?"legacy:"+p.key:"row:"+p.user_id;}
async function fallbackAvatar(env,p){
  const row=await env.DB.prepare("SELECT jpeg_base64 FROM birthday_fallback_avatars WHERE person_key=?").bind(fallbackKey(p)).first();
  if(!row)return json({error:"no photo"},404);
  const bytes=Uint8Array.from(atob(row.jpeg_base64),x=>x.charCodeAt(0));
  return new Response(bytes,{headers:{"Content-Type":"image/jpeg","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
}
async function miniApi(request,env,path){
  const user=await miniIdentity(request,env);
  if(!user)return json({error:"Открой приложение заново через Telegram."},401);
  const role=await miniRole(env,user);
  if(!role)return json({error:"Доступ только для участников Roma12."},403);
  const id=String(user.id);
  await env.DB.prepare("INSERT INTO mini_users(user_id,username,display_name,last_seen) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET username=excluded.username,display_name=excluded.display_name,last_seen=excluded.last_seen").bind(id,user.username||null,[user.first_name,user.last_name].filter(Boolean).join(" ").slice(0,160),new Date().toISOString()).run();
  if(path==="/mini/me"&&request.method==="GET"){
    try{await autoBindBirthday(env,user);}catch(e){console.warn("Automatic birthday binding failed",e.name);}
    return json({role,profile:await miniProfile(env,user)});
  }
  if(path==="/mini/calendar"&&request.method==="GET"){
    const rows=(await miniRows(env)).filter(p=>!p.deleted);
    const {results:known}=await env.DB.prepare("SELECT user_id,username,display_name FROM mini_users").all();
    const byNick=new Map(known.filter(p=>p.username).map(p=>[String(p.username).toLowerCase(),p]));
    const byId=new Map(known.map(p=>[p.user_id,p]));
    return json({birthdays:rows.map(p=>({
      display_name:p.display_name||p.username||"Участник",username:p.username||null,day:p.day,month:p.month,
      avatar_key:p.key,has_avatar:true,
      avatar_name:(/^\d+$/.test(p.user_id||"")?byId.get(p.user_id):byNick.get(nick(p)))?.display_name||p.display_name||p.username||"Участник"
    }))});
  }
  if(path==="/mini/avatar"&&request.method==="POST"){
    const body=await request.json();
    if(typeof body.key!=="string"||body.key.length>100)return json({error:"invalid"},400);
    const p=(await miniRows(env)).find(p=>p.key===body.key&&!p.deleted);
    if(!p)return json({error:"not found"},404);
    let uid=/^\d+$/.test(p.user_id||"")?p.user_id:null;
    if(!uid&&p.username){
      const {results}=await env.DB.prepare("SELECT user_id FROM mini_users WHERE lower(username)=? LIMIT 2").bind(nick(p)).all();
      if(results.length===1)uid=results[0].user_id;
    }
    if(!uid)return fallbackAvatar(env,p);
    try{
      const member=await tg(env,"getChatMember",{chat_id:env.CHAT_ID,user_id:uid});
      if(!["member","administrator","creator"].includes(member.status)&&!(member.status==="restricted"&&member.is_member))return fallbackAvatar(env,p);
      if(!/^\d+$/.test(p.user_id||"")&&nick(member.user)!==nick(p))return fallbackAvatar(env,p);
      // Only use photos Telegram makes available to this bot, respecting privacy.
      // getChat may expose the current public fallback even when the album is empty.
      let photoId=null;
      try{
        const photos=await tg(env,"getUserProfilePhotos",{user_id:uid,limit:1});
        const sizes=photos.photos?.[0];
        photoId=sizes?.[Math.min(1,sizes.length-1)]?.file_id||null;
      }catch{}
      if(!photoId){
        try{
          const info=await tg(env,"getChat",{chat_id:uid});
          photoId=info.photo?.small_file_id||info.photo?.big_file_id||null;
        }catch{}
      }
      if(!photoId)return fallbackAvatar(env,p);
      const file=await tg(env,"getFile",{file_id:photoId});
      if(!file.file_path)return fallbackAvatar(env,p);
      const image=await fetch("https://api.telegram.org/file/bot"+env.TELEGRAM_BOT_TOKEN+"/"+file.file_path);
      if(!image.ok)return fallbackAvatar(env,p);
      return new Response(image.body,{headers:{"Content-Type":"image/jpeg","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
    }catch{return fallbackAvatar(env,p);}
  }
  if(path==="/mini/stats"&&request.method==="GET"){
    const totals=await env.DB.prepare("SELECT COUNT(*) AS runs,COALESCE(SUM(people),0) AS people FROM congratulations").first();
    return json({...totals,registered:(await roster(env)).length});
  }
  if(role==="member")return json({error:"Недостаточно прав."},403);
  if(path==="/mini/fallback-avatar"&&request.method==="POST"){
    const body=await request.json(),p=(await miniRows(env)).find(p=>p.key===body.key&&!p.deleted);
    if(!p)return json({error:"Активная запись не найдена."},404);
    const key=fallbackKey(p);
    if(body.action==="delete"){
      await env.DB.batch([env.DB.prepare("DELETE FROM birthday_fallback_avatars WHERE person_key=?").bind(key),env.DB.prepare("INSERT INTO mini_audit(actor,action,target) VALUES(?,?,?)").bind(id,"avatar_delete",key)]);
      return json({ok:true});
    }
    const data=body.jpeg;
    if(body.action!=="save"||typeof data!=="string"||data.length>180000||!/^\/9j\/[A-Za-z0-9+/=]+$/.test(data))return json({error:"Нужен JPEG размером до 135 КБ."},400);
    let bytes;try{bytes=atob(data);}catch{return json({error:"Некорректная фотография."},400);}
    if(bytes.length<4||bytes.charCodeAt(bytes.length-2)!==255||bytes.charCodeAt(bytes.length-1)!==217)return json({error:"Некорректный JPEG."},400);
    await env.DB.batch([env.DB.prepare("INSERT INTO birthday_fallback_avatars(person_key,jpeg_base64) VALUES(?,?) ON CONFLICT(person_key) DO UPDATE SET jpeg_base64=excluded.jpeg_base64,updated_at=CURRENT_TIMESTAMP").bind(key,data),env.DB.prepare("INSERT INTO mini_audit(actor,action,target) VALUES(?,?,?)").bind(id,"avatar_save",key)]);
    return json({ok:true});
  }
  if(path==="/mini/bind"&&request.method==="POST"){
    const body=await request.json();const result=await bindBirthday(env,body.key,String(body.user_id||""),id);return json(result,result.ok?200:400);
  }
  if(path==="/mini/rows"&&request.method==="GET")return json({rows:await miniRows(env)});
  if(path==="/mini/audit"&&request.method==="GET"){
    const {results}=await env.DB.prepare("SELECT * FROM mini_audit ORDER BY id DESC LIMIT 100").all();return json({rows:results});
  }
  if(path==="/mini/rows"&&request.method==="POST"){
    const body=await request.json(), action=body.action;
    if(!["add","edit","delete"].includes(action))return json({error:"Неизвестная операция."},400);
    const rows=await miniRows(env), current=rows.find(p=>p.key===body.key);
    if(action!=="add"&&!current)return json({error:"Строка не найдена."},404);
    let username=body.username===null||body.username===""?null:String(body.username||"").trim();
    if(username&&!/^@[a-z0-9_]{5,32}$/i.test(username))return json({error:"Некорректный Telegram-ник."},400);
    const day=Number(body.day),month=Number(body.month),display=String(body.display_name||"").trim();
    if(action!=="delete"&&(!display||display.length>80||!Number.isInteger(day)||!Number.isInteger(month)||day<1||month<1||month>12||new Date(Date.UTC(2024,month-1,day)).getUTCMonth()!==month-1))return json({error:"Проверь имя и дату."},400);
    if(action!=="delete"&&username&&rows.some(p=>p.key!==body.key&&nick(p)===nick({username})))return json({error:"Такой ник уже есть."},409);
    const baseIndex=current?BASE.findIndex((p,i)=>baseKey(p,i)===current.key):-1;
    const key=action==="add"?"admin:"+crypto.randomUUID():baseIndex>=0?"legacy:"+current.key:current.key;
    const original=current?(baseIndex>=0?current.key:current.original_username||null):null;
    const values=action==="delete"?[current.username,current.display_name||current.username||"Участник",current.day,current.month]:[username,display,day,month];
    await env.DB.batch([
      env.DB.prepare("INSERT INTO registrations(user_id,username,display_name,day,month,original_username,deleted) VALUES(?,?,?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET username=excluded.username,display_name=excluded.display_name,day=excluded.day,month=excluded.month,deleted=excluded.deleted").bind(key,...values,original,action==="delete"?1:0),
      env.DB.prepare("INSERT INTO mini_audit(actor,action,target) VALUES(?,?,?)").bind(id,action,key)
    ]);return json({ok:true});
  }
  if(role!=="owner")return json({error:"Только владелец управляет доступом."},403);
  if(path==="/mini/access"&&request.method==="GET"){
    const {results}=await env.DB.prepare("SELECT u.user_id,u.username,u.display_name,u.last_seen,CASE WHEN a.user_id IS NULL THEN 0 ELSE 1 END AS admin FROM mini_users u LEFT JOIN mini_admins a ON a.user_id=u.user_id ORDER BY u.last_seen DESC").all();
    return json({users:results.map(p=>({...p,owner:p.user_id===String(env.OWNER_ID).trim()}))});
  }
  if(path==="/mini/access"&&request.method==="POST"){
    const body=await request.json(),target=String(body.user_id||"");
    if(!/^\d{1,20}$/.test(target)||target===String(env.OWNER_ID).trim()||typeof body.grant!=="boolean")return json({error:"Недопустимая операция."},400);
    if(!await env.DB.prepare("SELECT user_id FROM mini_users WHERE user_id=?").bind(target).first())return json({error:"Пользователь ещё не открывал приложение."},404);
    await env.DB.batch([
      body.grant?env.DB.prepare("INSERT OR REPLACE INTO mini_admins(user_id,granted_by,granted_at) VALUES(?,?,?)").bind(target,id,new Date().toISOString()):env.DB.prepare("DELETE FROM mini_admins WHERE user_id=?").bind(target),
      env.DB.prepare("INSERT INTO mini_audit(actor,action,target) VALUES(?,?,?)").bind(id,body.grant?"grant":"revoke",target)
    ]);return json({ok:true});
  }
  return json({error:"Не найдено."},404);
}


const SCHEDULE_GREETINGS=["Желаем апать кубки без тильта!","Пусть каждый день приносит новый рекорд!","Пусть кубки растут, а настроение не падает!","Желаем уверенно брать новые ранги!","Пусть путь к рекорду будет лёгким!","Пусть каждый матч будет победным!","Желаем побольше красивых камбэков!","Пусть победная серия не заканчивается!","Побед тебе на арене и за её пределами!","Пусть поражения будут только поводом стать сильнее!","Желаем легендарного везения!","Пусть каждый Starr Drop радует!","Пусть выпадает именно то, о чём мечтаешь!","Желаем самых приятных наград!","Пусть удача будет легендарной редкости!","Пусть тиммейты всегда будут на высоте!","Желаем команды, с которой хоть на край карты!","Пусть рандомы приятно удивляют!","Побед с верными напарниками!","Пусть в твоей команде царит взаимопонимание!","Желаем ульты всегда к нужному моменту!","Пусть супер выручает в решающий момент!","Пусть каждый гаджет используется идеально!","Желаем метких выстрелов и точных решений!","Пусть гиперзаряд энергии хватает на весь день!","Пусть жизнь будет полна ярких скинов!","Желаем собрать коллекцию мечты!","Пусть любимые бойцы всегда приносят радость!","Желаем открыть всех желанных бойцов!","Пусть каждый новый скин радует как в первый раз!","Желаем здоровья крепче сейфа в ограблении!","Пусть счастье копится быстрее кристаллов!","Пусть мечты влетают в ворота как в броулболе!","Желаем удерживать удачу до конца отсчёта!","Пусть жизнь дарит побольше звёзд!","Желаем всегда попадать в цель!","Пусть каждый выстрел будет в яблочко!","Пусть прицел не подводит, а планы сбываются!","Желаем точности Пайпер в каждом начинании!","Пусть ни один важный шанс не пролетает мимо!","Пусть твой сейф всегда будет полон сокровищ!","Желаем добывать победы легко и красиво!","Пусть любые преграды рассыпаются как стены!","Пусть соперники не успевают за твоими идеями!","Желаем брать свои цели с первого захода!","Пусть в жизни будет больше хилок, чем урона!","Желаем восстанавливаться быстрее Поко!","Пусть здоровье всегда будет на максимуме!","Пусть рядом всегда найдётся тот, кто подхилит!","Желаем полного запаса здоровья и сил!","Пусть настроение будет на уровне Эль Примо!","Желаем мощного старта и красивого финиша!","Пусть энергия бьёт ключом, как ульта Фрэнка!","Пусть никакой стан не остановит твои мечты!","Желаем уверенности настоящего танка!","Пусть твои идеи разлетаются как рикошеты Рико!","Желаем находить выход даже из самого узкого прохода!","Пусть каждый неожиданный поворот ведёт к победе!","Желаем ловкости Мортиса в сложных ситуациях!","Пусть препятствия превращаются в возможности!","Пусть у тебя будет скорость Макс!","Желаем успевать всё и ещё немного!","Пусть успех несётся навстречу быстрее Леона!","Пусть дорога к мечте проходит на ускорении!","Желаем быстрого прогресса без лишней суеты!","Пусть на карте жизни всегда найдётся безопасное место!","Желаем выбирать удачные позиции и верных людей!","Пусть никакой куст не скрывает неприятных сюрпризов!","Пусть твоя зона комфорта только расширяется!","Желаем легко выходить из самых жарких замесов!","Пусть каждый день будет как удачный нокаут!","Желаем побеждать даже в самых напряжённых раундах!","Пусть решающий раунд всегда складывается в твою пользу!","Пусть нервы будут крепче любой защиты!","Желаем оставаться спокойным в самых сложных матчах!","Пусть в столкновении жизни тебе достаются все усиления!","Желаем топ-1 не только в игре!","Пусть ящики приносят только полезные бонусы!","Пусть токсичный газ проблем всегда остаётся позади!","Желаем уверенно дойти до финального круга!","Пусть тебя ждёт только хороший пинг!","Желаем ноль лагов и максимум удовольствия!","Пусть соединение с удачей никогда не прерывается!","Пусть интернет держится крепче любой стены!","Желаем играть без вылетов и жить без зависаний!","Пусть баланс всегда складывается в твою пользу!","Желаем побольше баффов в реальной жизни!","Пусть неприятности получают вечный нерф!","Пусть твои таланты становятся сильнее с каждым обновлением!","Желаем апдейтов только к лучшему!","Пусть каждый сезон будет лучше предыдущего!","Желаем закрывать все квесты с удовольствием!","Пусть награды за старания превосходят ожидания!","Пусть жизненный пропуск приносит только приятные бонусы!","Желаем новых достижений в каждом сезоне!","Пусть друзья всегда зовут тебя в лобби!","Желаем душевных вечеров в любимой компании!","Пусть в твоём клубе всегда будет весело!","Пусть совместные катки становятся лучшими воспоминаниями!","Желаем друзей, с которыми не страшен любой подбор!","Желаем тащить без лишнего напряжения!","Пусть MVP достаётся тебе заслуженно!","Пусть звание звёздного игрока станет привычным!","Желаем больше моментов, которыми хочется поделиться!","Пусть каждый красивый мув приносит радость!","Пусть твои планы работают лучше любого билда!","Желаем всегда выбирать удачную тактику!","Пусть импровизация приводит к отличным результатам!","Пусть каждый пик оказывается правильным!","Желаем находить контрпик любой проблеме!","Пусть монет хватает на всё желанное!","Желаем запаса гемов и хорошего настроения!","Пусть ресурсы никогда не заканчиваются в нужный момент!","Пусть богатство растёт быстрее очков силы!","Желаем щедрых наград без лишнего гринда!","Пусть каждый матч начинается с улыбки!","Желаем весёлых каток даже без побед!","Пусть игра остаётся источником радости!","Пусть никакой тильт не испортит праздник!","Желаем кайфовать от каждого сыгранного раунда!","Пусть в жизни не бывает незаслуженных минусов!","Желаем легко возвращать потерянные кубки!","Пусть любая неудача оборачивается камбэком!","Пусть на пути к цели не будет лузстриков!","Желаем начинать каждый день с чистого счёта!","Пусть твой боевой дух никогда не остывает!","Желаем смелости Булла и спокойствия профессионала!","Пусть в трудную минуту срабатывает звёздная сила!","Пусть каждый новый вызов раскрывает твои способности!","Желаем уверенно держать свою линию!","Пусть все важные цели будут захвачены!","Желаем контролировать свою зону без стресса!","Пусть счётчик успеха всегда идёт вверх!","Пусть каждый шаг приближает к заветным ста процентам!","Желаем занимать лучшие позиции по жизни!","Пусть голы залетают, а мечты сбываются!","Желаем забивать решающие мячи!","Пусть удача делает тебе идеальные передачи!","Пусть на поле жизни всегда хватает пространства для манёвра!","Желаем праздновать победы без овертайма!","Пусть твой день будет ярче атаки Амбер!","Желаем тепла, которое не обжигает!","Пусть искра вдохновения не гаснет!","Пусть любой холодный день согревает хорошая компания!","Желаем зажигательного праздника без перегрева!","Пусть Леон прячет от тебя только неприятности!","Желаем исчезать из проблем и появляться у цели!","Пусть удача всегда видит тебя даже в инвизе!","Пусть неожиданные сюрпризы будут приятными!","Желаем хитрости в игре и открытости в дружбе!","Пусть Спайк напоминает, что даже колючие дни проходят!","Желаем цвести в любых условиях!","Пусть на пути встречаются только добрые кактусы!","Пусть трудности не оставляют заноз!","Желаем расти даже там, где никто не ждёт успеха!","Пусть музыка Поко задаёт ритм счастливому году!","Желаем настроения, которое лечит лучше любой ульты!","Пусть рядом звучит только любимая музыка!","Пусть каждый день проходит на позитивной ноте!","Желаем душевных побед и громких аплодисментов!","Пусть Джесси строит турель против всех твоих бед!","Желаем изобретательности в решении задач!","Пусть твои проекты работают как часы!","Пусть любая поломка быстро исправляется!","Желаем создавать то, чем хочется гордиться!","Пусть Нита призывает тебе удачу вместо медведя!","Желаем поддержки, когда она особенно нужна!","Пусть рядом будут люди, готовые прикрыть спину!","Пусть любой вызов становится проще вдвоём!","Желаем верных союзников и тёплых объятий!","Пусть Шелли разбивает все преграды на твоём пути!","Желаем решительности в нужный момент!","Пусть первый шаг всегда оказывается удачным!","Пусть старт каждой новой истории будет ярким!","Желаем смело идти навстречу возможностям!","Пусть Кольт выдаёт очередь из приятных событий!","Желаем попадать сразу во все важные цели!","Пусть каждый новый день приносит меткий результат!","Пусть твои усилия никогда не уходят в молоко!","Желаем красивых серий успехов!","Пусть Брок запускает фейерверк в честь твоего дня рождения!","Желаем взрывного успеха без разрушений!","Пусть праздники будут ярче любого ракетного залпа!","Пусть новости прилетают только хорошие!","Желаем громких побед и тихих уютных вечеров!","Пусть Бо помогает вовремя замечать возможности!","Желаем обходить все ловушки судьбы!","Пусть интуиция всегда подсказывает верный путь!","Пусть важные мелочи не ускользают от внимания!","Желаем мудрых решений и точных прогнозов!","Пусть Тик взрывает только конфетти!","Желаем сюрпризов, от которых хочется смеяться!","Пусть напряжение рассеивается быстрее его мин!","Пусть неожиданные события радуют, а не пугают!","Желаем праздника с эффектным финалом!","Пусть Дэррил катится прямо к твоему успеху!","Желаем не сбавлять ход на пути к мечте!","Пусть любые повороты будут управляемыми!","Пусть хорошие события идут один за другим!","Желаем прокатиться на волне удачи!","Пусть Пенни находит для тебя настоящие сокровища!","Желаем богатых находок и добрых приключений!","Пусть каждый поиск приносит что-то ценное!","Пусть удача сопровождает тебя в любых путешествиях!","Желаем открывать новые горизонты без потерь!","Пусть Барли угощает тебя только вкусными напитками!","Желаем уютных встреч и праздничных тостов!","Пусть твой стол всегда собирает хороших друзей!","Пусть никакие заботы не портят атмосферу!","Желаем сладкой жизни и вкусного торта!","Пусть Беа приносит тебе сладкие победы!","Желаем трудолюбия без переутомления!","Пусть каждый маленький успех складывается в большой!","Пусть твои усилия дают медовые результаты!","Желаем жужжать от счастья весь год!","Пусть Пэм чинит настроение в любой ситуации!","Желаем заботы, тепла и надёжной поддержки!","Пусть всегда находится время восстановить силы!","Пусть домашняя база остаётся уютной!","Желаем крепкой семьи и дружной команды!","Пусть 8-БИТ ускоряет только хорошие события!","Желаем бонусного урона по всем трудностям!","Пусть твои навыки растут с каждым уровнем!","Пусть жизнь дарит дополнительные попытки!","Желаем пройти год на максимальном счёте!","Пусть Сэнди дарит самые спокойные сны!","Желаем высыпаться даже после вечерних каток!","Пусть заботы растворяются в песчаной буре!","Пусть отдых возвращает максимум энергии!","Желаем мягких ночей и бодрых утр!","Пусть Джин притягивает к тебе только удачу!","Желаем держать счастье на расстоянии вытянутой руки!","Пусть желанные события приходят сами!","Пусть заветные мечты становятся всё ближе!","Желаем волшебных совпадений каждый день!","Пусть Гейл сдувает все неприятности прочь!","Желаем свежего ветра перемен!","Пусть встречный ветер превращается в попутный!","Пусть ничто не мешает двигаться вперёд!","Желаем лёгкости даже в сложные времена!","Пусть Лу охлаждает любой тильт!","Желаем хладнокровия в игре и тепла в душе!","Пусть спорные моменты разрешаются спокойно!","Пусть летние дни будут сладкими, как мороженое!","Желаем сохранять улыбку при любой погоде!","Пусть Колетт пополнит твою коллекцию счастливых воспоминаний!","Желаем хранить только лучшие моменты!","Пусть любимое дело всегда вызывает восторг!","Пусть каждый новый день достоин места в альбоме!","Желаем собирать впечатления, а не заботы!","Пусть Эдгар прыгает через все препятствия!","Желаем решаться на смелые шаги без страха!","Пусть каждый прыжок ведёт к новой высоте!","Пусть твоя энергия возвращается быстрее, чем тратится!","Желаем всегда приземляться на ноги!","Пусть Сту помогает маневрировать среди забот!","Желаем эффектных поворотов судьбы!","Пусть путь к цели будет динамичным и весёлым!","Пусть твои решения всегда опережают проблемы!","Желаем ехать вперёд без аварий и остановок!","Пусть Белль отмечает для тебя самые важные цели!","Желаем не терять фокус среди множества дел!","Пусть внимание к деталям приносит победы!","Пусть удача передаётся по цепочке всем друзьям!","Желаем попадать туда, куда действительно хочется!","Пусть Эш превращает раздражение в полезную энергию!","Желаем чистой головы и спокойных мыслей!","Пусть мусорные проблемы отправляются в корзину!","Пусть порядок в делах освобождает время для отдыха!","Желаем не тратить силы на пустяки!","Пусть Гром взрывает только праздничные хлопушки!","Желаем смелости встретить любой вызов!","Пусть даже сложные задачи решаются с улыбкой!","Пусть новые идеи громко заявляют о себе!","Желаем ярких событий без лишней паники!","Пусть Фэнг выбивает дверь к новым возможностям!","Желаем эффектно справляться с трудностями!","Пусть каждый шаг будет уверенным, как удар мастера!","Пусть успех идёт цепочкой от одной цели к другой!","Желаем кинематографично красивых побед!","Пусть Бонни запускает тебя прямо к мечтам!","Желаем весёлых приключений и мягких посадок!","Пусть неожиданная смена планов приводит к лучшему!","Пусть детский восторг остаётся с тобой надолго!","Желаем смелых стартов без лишних сомнений!","Пусть Отис заставляет замолчать все тревоги!","Желаем красочных идей и творческой свободы!","Пусть в жизни будет меньше шума и больше смысла!","Пусть каждая идея оставляет красивый след!","Желаем рисовать свой год яркими красками!","Пусть Честер подбрасывает только добрые сюрпризы!","Желаем непредсказуемости исключительно в хорошем смысле!","Пусть каждая шутка попадает точно в настроение!","Пусть случайности становятся поводом для радости!","Желаем смеяться чаще, чем удивляться!","Пусть Мэнди дарит целый год сладких моментов!","Желаем конфетного настроения без кислых дней!","Пусть праздничный торт будет вкуснее любых наград!","Пусть сладкие мечты становятся реальностью!","Желаем радости, которой хочется делиться!","С днём рождения, пусть всё задуманное сбудется!","Желаем крепкого здоровья и большого счастья!","Пусть каждый день приносит радость!","Пусть новый год жизни будет счастливым!","Желаем исполнения самых заветных желаний!","Пусть улыбка не сходит с лица!","Желаем море позитива и хороших новостей!","Пусть каждый повод для радости становится большим праздником!","Желаем смеяться от души каждый день!","Пусть настроение всегда будет солнечным!","Желаем верных друзей и душевной компании!","Пусть рядом будут самые дорогие люди!","Желаем дружбы, которая выдерживает любые расстояния!","Пусть близкие радуют своим присутствием!","Желаем побольше встреч, которые согревают душу!","Пусть удача сопровождает во всех начинаниях!","Желаем счастливых совпадений и удачных решений!","Пусть везение приходит в нужный момент!","Желаем находить удачу даже в мелочах!","Пусть судьба чаще преподносит приятные подарки!","Желаем уверенно идти к своим мечтам!","Пусть каждый шаг приближает к цели!","Желаем смелости начинать новое!","Пусть планы превращаются в достижения!","Желаем гордиться каждым своим успехом!","Пусть здоровье никогда не подводит!","Желаем бодрости, энергии и отличного самочувствия!","Пусть сил хватает на любимые дела!","Желаем крепкого сна и лёгких утр!","Пусть каждый день начинается с ощущения свежести!","Желаем финансового благополучия!","Пусть кошелёк пополняется чаще, чем пустеет!","Желаем достатка и приятных покупок!","Пусть деньги помогают осуществлять мечты!","Желаем жить с комфортом и без лишних забот!","Пусть вдохновение приходит каждый день!","Желаем интересных идей и творческих успехов!","Пусть любимые занятия приносят удовольствие!","Желаем раскрывать свои таланты!","Пусть новые задумки превращаются в замечательные проекты!","Желаем ярких путешествий и открытий!","Пусть мир удивляет своими прекрасными местами!","Желаем дороги, полной интересных встреч!","Пусть каждое приключение заканчивается хорошей историей!","Желаем увидеть всё, о чём давно мечтаешь!","Пусть дома всегда будет уютно!","Желаем душевного тепла и спокойствия!","Пусть вечера будут наполнены приятными разговорами!","Желаем возвращаться туда, где тебя ждут!","Пусть в твоём доме всегда звучит смех!","Желаем терпения для сложных дел!","Пусть трудности делают сильнее, а не утомляют!","Желаем находить простые решения непростых задач!","Пусть всё важное получается без лишней спешки!","Желаем сохранять спокойствие при любых обстоятельствах!","Пусть в жизни будет больше свободы!","Желаем времени на себя и любимые занятия!","Пусть каждый день оставляет место для отдыха!","Желаем жить в своём комфортном ритме!","Пусть выходные никогда не пролетают незаметно!","Желаем новых знаний и полезных навыков!","Пусть учёба и работа приносят достойные результаты!","Желаем открывать в себе новые способности!","Пусть любопытство ведёт к интересным открытиям!","Желаем расти без страха перед ошибками!","Пусть любовь окружает тебя со всех сторон!","Желаем искренних чувств и взаимной заботы!","Пусть сердце хранит только тёплые воспоминания!","Желаем понимания и близости с дорогими людьми!","Пусть доброта возвращается вдвойне!","Желаем вкусного торта и отличного праздника!","Пусть сегодня будет много подарков и улыбок!","Желаем провести этот день именно так, как хочется!","Пусть праздничные свечи освещают путь к мечтам!","Желаем запоминающегося дня рождения!","Пусть в новом году жизни будет больше сюрпризов!","Желаем неожиданно хороших новостей!","Пусть приятные мелочи случаются без повода!","Желаем подарков, которые попадают в самое сердце!","Пусть обычный день легко становится особенным!","Желаем никогда не сомневаться в своих силах!","Пусть уверенность помогает делать важные выборы!","Желаем быть собой и радоваться этому!","Пусть собственные достижения вдохновляют на новые!","Желаем смело отстаивать свои мечты!","Пусть всё получается с первого раза!","Желаем лёгких решений и удачных результатов!","Пусть дела складываются лучше ожидаемого!","Желаем побеждать без лишней борьбы!","Пусть усилия всегда окупаются!","Желаем больше поводов сказать, что день удался!","Пусть хорошие моменты запоминаются надолго!","Желаем фотографий, к которым приятно возвращаться!","Пусть каждый месяц дарит счастливую историю!","Желаем коллекцию воспоминаний на всю жизнь!","Пусть мечты будут большими, а заботы маленькими!","Желаем смотреть вперёд с оптимизмом!","Пусть будущее радует своими возможностями!","Желаем верить в лучшее и встречать его!","Пусть каждый новый этап начинается с хороших перемен!","Желаем гармонии во всём!","Пусть мысли будут ясными, а сердце спокойным!","Желаем находить радость в простых вещах!","Пусть внутреннее спокойствие остаётся с тобой!","Желаем счастливого баланса между делами и отдыхом!","Пусть каждый день дарит маленькое чудо!","Желаем встречать хороших людей на своём пути!","Пусть жизнь отвечает улыбкой на твою улыбку!","Желаем приятных событий без всякого расписания!","Пусть добрые моменты случаются чаще!","Желаем держать курс на счастье!","Пусть обстоятельства складываются удачно!","Желаем лёгкости на душе и ясности в планах!","Пусть всё ненужное остаётся в прошлом!","Желаем начинать новое с радостным предвкушением!","Пусть любимые песни звучат в нужный момент!","Желаем вечеров с хорошими фильмами и вкусной едой!","Пусть каждый отдых приносит настоящее удовольствие!","Желаем уютных мелочей, которые делают день лучше!","Пусть всегда находится повод побаловать себя!","Желаем успехов в работе и удовольствия от результата!","Пусть проекты завершаются на отличной ноте!","Желаем достойной оценки твоих стараний!","Пусть каждый трудный день заканчивается облегчением!","Желаем заниматься тем, что действительно интересно!","Пусть утро начинается с хороших мыслей!","Желаем солнечных дней даже в пасмурную погоду!","Пусть кофе всегда будет вкусным, а дела лёгкими!","Желаем просыпаться с желанием жить этот день!","Пусть будильник звучит только после хорошего сна!","Желаем побольше приятных разговоров!","Пусть друзья всегда находят время встретиться!","Желаем шуток, понятных только вашей компании!","Пусть общение приносит радость и новые идеи!","Желаем людей, с которыми комфортно даже молчать!","Пусть тебя ждут заслуженные награды!","Желаем замечать собственный прогресс!","Пусть маленькие победы складываются в большой успех!","Желаем отмечать даже скромные достижения!","Пусть каждый этап приносит чувство удовлетворения!","Желаем не терять чувство юмора!","Пусть смешные истории случаются почаще!","Желаем относиться к мелким неудачам с улыбкой!","Пусть весёлые моменты перевешивают серьёзные!","Желаем смеяться до слёз только от счастья!","Пусть год будет богат на хорошие события!","Желаем двенадцать месяцев радости и вдохновения!","Пусть каждый сезон приносит что-то особенное!","Желаем прожить следующий год с удовольствием!","Пусть следующий день рождения встретит тебя ещё счастливее!","Желаем сил для больших свершений!","Пусть никакие сложности не отбивают желание двигаться вперёд!","Желаем выдержки и уверенности в завтрашнем дне!","Пусть всё трудное постепенно становится привычным и лёгким!","Желаем находить опору в себе и близких!","Пусть свободное время проходит интересно!","Желаем хобби, которое заряжает энергией!","Пусть новые увлечения приносят приятные знакомства!","Желаем чаще делать то, что любишь!","Пусть отдых будет таким же успешным, как работа!","Желаем принимать решения без лишних переживаний!","Пусть интуиция подсказывает хорошие варианты!","Желаем ясных целей и понятных маршрутов!","Пусть выбор всегда остаётся за тобой!","Желаем уверенно менять планы, когда это нужно!","Пусть за каждым поворотом ждёт что-то интересное!","Желаем не пропускать хорошие возможности!","Пусть новые знакомства открывают новые двери!","Желаем неожиданных перспектив и удачных стартов!","Пусть смелые идеи находят поддержку!","Желаем праздников, которые хочется повторить!","Пусть каждый важный день проходит в прекрасной атмосфере!","Желаем подарить себе незабываемые впечатления!","Пусть сегодня все заботы подождут!","Желаем отпраздновать от души!","Пусть улыбки окружающих делают тебя счастливее!","Желаем добрых слов и искренних комплиментов!","Пусть рядом всегда есть кому порадоваться твоим успехам!","Желаем поддержки без лишних объяснений!","Пусть внимание близких согревает даже на расстоянии!","Желаем никогда не переставать удивляться прекрасному!","Пусть рассветы и закаты радуют своими красками!","Желаем замечать хорошее даже в обычном дне!","Пусть природа помогает восстанавливать силы!","Желаем побольше прогулок без спешки!","Пусть желания становятся возможностями!","Желаем смелости мечтать без ограничений!","Пусть даже невероятные идеи находят воплощение!","Желаем добиться того, что когда-то казалось невозможным!","Пусть путь к мечте тоже приносит радость!","Желаем жить без лишних сожалений!","Пусть прошлое оставляет только полезный опыт!","Желаем радоваться настоящему и ждать хорошего от будущего!","Пусть каждый день будет прожит со смыслом!","Желаем успевать наслаждаться моментом!","Пусть счастье становится привычным состоянием!","Желаем благополучия во всех сферах жизни!","Пусть впереди будет много прекрасных лет!","Желаем всего самого доброго, светлого и настоящего!","Пусть этот день рождения станет началом отличной истории!"];
async function scheduledBirthday(env,scheduledTime){
  // Use the trigger's timestamp, but never send a past day's greeting.
  const scheduled=new Date(scheduledTime+5*3600000);
  const date=scheduled.toISOString().slice(0,10);
  if(date!==dateNow()||scheduled.getUTCHours()!==0)return;
  if(await env.DB.prepare("SELECT date FROM congratulations WHERE date=?").bind(date).first()&&!await env.DB.prepare("SELECT date FROM birthday_delivery WHERE date=?").bind(date).first())return;
  const people=(await roster(env)).filter(p=>Number(p.day)===scheduled.getUTCDate()&&Number(p.month)===scheduled.getUTCMonth()+1);
  if(!people.length)return;
  // Atomic reservation: concurrent triggers cannot both send the same text.
  let row=await env.DB.prepare("SELECT * FROM birthday_delivery WHERE date=?").bind(date).first();
  if(!row){
    let {results:used}=await env.DB.prepare("SELECT greeting_index FROM birthday_used_greetings").all();
    const seen=new Set(used.map(x=>x.greeting_index));
    let available=SCHEDULE_GREETINGS.map((_,i)=>i).filter(i=>!seen.has(i));
    if(!available.length){await env.DB.prepare("DELETE FROM birthday_used_greetings").run();available=SCHEDULE_GREETINGS.map((_,i)=>i);}
    const idx=available[Math.floor(Math.random()*available.length)];
    await env.DB.prepare("INSERT OR IGNORE INTO birthday_delivery(date,status,greeting_index,people) VALUES(?,'pending',?,?)").bind(date,idx,people.length).run();
  }
  const lock=await env.DB.prepare("UPDATE birthday_delivery SET status='sending',updated_at=CURRENT_TIMESTAMP WHERE date=? AND status='pending'").bind(date).run();
  if(lock.meta.changes){
    row=await env.DB.prepare("SELECT * FROM birthday_delivery WHERE date=?").bind(date).first();
    const header=people.length===1?"🎉 Сегодня день рождения у "+name(people[0])+"!":"🎉 Сегодня празднуют день рождения: "+people.map(name).join(", ")+"!";
    let response;
    try{
      // Telegram rejection is retryable; ambiguous network failures require manual review.
      const res=await fetch("https://api.telegram.org/bot"+env.TELEGRAM_BOT_TOKEN+"/sendMessage",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:env.CHAT_ID,text:header+"\n\n"+SCHEDULE_GREETINGS[row.greeting_index]+" 🎂",reply_markup:{inline_keyboard:[[{text:"🎁 Открыть праздничный Starr Drop",callback_data:"birthday_drop"}]]}})});
      response=await res.json();
      if(!response.ok){
        const status=response.error_code>=400&&response.error_code<500?"pending":"uncertain";
        await env.DB.prepare("UPDATE birthday_delivery SET status=?,updated_at=CURRENT_TIMESTAMP WHERE date=?").bind(status,date).run();
        console.error("Birthday Telegram rejection",response.error_code);return;
      }
    }catch(e){await env.DB.prepare("UPDATE birthday_delivery SET status='uncertain',updated_at=CURRENT_TIMESTAMP WHERE date=?").bind(date).run();console.error("Birthday send uncertain",e.name);return;}
    await env.DB.batch([
      env.DB.prepare("UPDATE birthday_delivery SET status='sent',message_id=?,updated_at=CURRENT_TIMESTAMP WHERE date=?").bind(response.result.message_id,date),
      env.DB.prepare("INSERT OR IGNORE INTO birthday_used_greetings(greeting_index) VALUES(?)").bind(row.greeting_index),
      env.DB.prepare("INSERT OR IGNORE INTO congratulations(date,people) VALUES(?,?)").bind(date,people.length)
    ]);
  }
  const videoLock=await env.DB.prepare("UPDATE birthday_delivery SET video_status='sending' WHERE date=? AND status='sent' AND video_status='pending'").bind(date).run();
  if(videoLock.meta.changes){
    try{
      await tg(env,"sendVideo",{chat_id:env.CHAT_ID,video:"https://raw.githubusercontent.com/WillowRussia/Bbirthday-Bot-Roma12/main/birthday.mp4",supports_streaming:true});
      await env.DB.prepare("UPDATE birthday_delivery SET video_status='sent' WHERE date=?").bind(date).run();
    }catch(e){await env.DB.prepare("UPDATE birthday_delivery SET video_status='uncertain' WHERE date=?").bind(date).run();console.error("Birthday video failed",e.name);}
  }
}

export default {async scheduled(controller,env,ctx){ctx.waitUntil(scheduledBirthday(env,controller.scheduledTime));},async fetch(request,env){
  const path=new URL(request.url).pathname;
  try{
    if(path==="/"&&request.method==="GET")return new Response("Birthday Bot");
    if(path==="/app"&&request.method==="GET")return new Response(MINI_HTML,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"}});
    if(path.startsWith("/mini/")){const response=await miniApi(request,env,path);response.headers.set("Cache-Control","no-store");return response;}
    if(path==="/telegram"&&request.method==="POST"){
      if(!env.WEBHOOK_SECRET||request.headers.get("X-Telegram-Bot-Api-Secret-Token")!==env.WEBHOOK_SECRET)return json({error:"forbidden"},403);
      const update=await request.json();
      const m=update.message;
      if(m&&(String(m.chat?.id)===String(env.CHAT_ID)||m.chat?.type==="private")&&m.from&&!m.from.is_bot&&!m.sender_chat){
        // Only store identities of confirmed group members (or the configured owner).
        let allowed=String(m.chat?.id)===String(env.CHAT_ID);
        if(!allowed){try{allowed=Boolean(await miniRole(env,m.from));}catch{}}
        if(allowed){
        try {
          const u=m.from;
          await env.DB.batch([
            env.DB.prepare("UPDATE mini_users SET username=NULL WHERE lower(username)=lower(?) AND user_id<>?").bind(u.username||"",String(u.id)),
            env.DB.prepare("INSERT INTO mini_users(user_id,username,display_name,last_seen) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET username=excluded.username,display_name=excluded.display_name,last_seen=excluded.last_seen").bind(String(u.id),u.username||null,[u.first_name,u.last_name].filter(Boolean).join(" ").slice(0,160),new Date().toISOString())
          ]);
          if(m.chat?.type==="private"&&/^\/(?:start|profile|register|mybirthday|myid)(?:@\w+)?(?:\s|$)/i.test(m.text||""))await autoBindBirthday(env,u);
        }catch(e){console.error("Calendar identity sync failed",e.name);}
        }
      }
      if(m&&!await forwardedIdentity(env,m))await handle(env,m);
      const cb=update.callback_query;
      if(cb&&cb.data==="birthday_drop"&&String(cb.message?.chat?.id)===String(env.CHAT_ID)&&!cb.from?.is_bot)await openDrop(env,cb.from,cb.message.chat.id,cb.id);
      return json({ok:true});
    }
    if(!env.API_SECRET||request.headers.get("Authorization")!=="Bearer "+env.API_SECRET)return json({error:"forbidden"},403);
    if(path==="/api/scheduler/run"&&request.method==="POST"){
      const now=Date.now(),local=new Date(now+5*3600000);
      const midnight=Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate())-5*3600000;
      await scheduledBirthday(env,midnight);
      const date=local.toISOString().slice(0,10);
      return json({date,delivery:await env.DB.prepare("SELECT * FROM birthday_delivery WHERE date=?").bind(date).first()});
    }
    if(path==="/api/scheduler/status"&&request.method==="GET"){
      const {results}=await env.DB.prepare("SELECT * FROM birthday_delivery ORDER BY date DESC LIMIT 10").all();
      const {results:used}=await env.DB.prepare("SELECT COUNT(*) AS n FROM birthday_used_greetings").all();
      return json({ok:true,tashkent_date:dateNow(),greetings:SCHEDULE_GREETINGS.length,used:used[0].n,deliveries:results});
    }
    if(path==="/api/birthdays"&&request.method==="GET")return json({birthdays:await roster(env)});
    if(path==="/api/congratulations"&&request.method==="POST"){
      const data=await request.json();
      if(!/^\d{4}-\d{2}-\d{2}$/.test(data.date)||!Number.isInteger(data.people)||data.people<1)return json({error:"invalid"},400);
      await env.DB.prepare("INSERT OR IGNORE INTO congratulations(date,people) VALUES(?,?)").bind(data.date,data.people).run();return json({ok:true});
    }
    if(path==="/api/commands/clear-member"&&request.method==="POST"){
      const body=await request.json(),uid=Number(body.user_id);
      if(!Number.isSafeInteger(uid)||uid<1)return json({error:"invalid user ID"},400);
      for(const language_code of ["","ru","en","uz"])await tg(env,"deleteMyCommands",{scope:{type:"chat_member",chat_id:env.CHAT_ID,user_id:uid},language_code});
      return json({ok:true});
    }
    if(path==="/api/commands/status"&&request.method==="GET"){
      const scopes=[{type:"default"},{type:"all_group_chats"},{type:"all_chat_administrators"},{type:"chat",chat_id:env.CHAT_ID},{type:"chat_administrators",chat_id:env.CHAT_ID},{type:"all_private_chats"}];
      const result=[];
      for(const scope of scopes)for(const language_code of ["","ru","en","uz"])result.push({scope:scope.type,language:language_code||"default",commands:(await tg(env,"getMyCommands",{scope,language_code})).map(x=>x.command)});
      return json({ok:true,scopes:result});
    }
    if(path==="/api/setup"&&request.method==="POST"){
      const menu=items=>items.map(([command,description])=>({command,description}));
      const group=menu(GROUP_COMMANDS),personal=menu(PERSONAL_COMMANDS);
      // Telegram resolves language-specific and member-specific scopes first.
      const scopes=[
        [{type:"default"},group],
        [{type:"all_group_chats"},group],
        [{type:"all_chat_administrators"},group],
        [{type:"chat",chat_id:env.CHAT_ID},group],
        [{type:"chat_administrators",chat_id:env.CHAT_ID},group],
        [{type:"all_private_chats"},personal]
      ];
      for(const [scope,commands] of scopes){
        for(const language_code of ["","ru","en","uz"])await tg(env,"setMyCommands",{scope,commands,language_code});
      }
      await tg(env,"setChatMenuButton",{menu_button:{type:"web_app",text:"Профиль",web_app:{url:"https://birthday-bot.iv040606.workers.dev/app"}}});
      await tg(env,"setWebhook",{url:new URL("/telegram",request.url).href,secret_token:env.WEBHOOK_SECRET,allowed_updates:["message","callback_query"]});return json({ok:true});
    }
    return json({error:"not found"},404);
  }catch(e){console.error("Request failed",e.name);return json({error:"internal"},500);}
}};

const MINI_HTML = "<!doctype html><html lang=\"ru\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Roma12 • Birthday Club</title><script src=\"https://telegram.org/js/telegram-web-app.js\"></script><style>\n:root{color-scheme:dark;--bg:#101320;--card:#1b2032;--line:#343c55;--text:#f4f6ff;--muted:#aeb8d0;--accent:#f9cf5b}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px system-ui,sans-serif}main{max-width:980px;margin:auto;padding:20px 16px 48px}header{display:flex;align-items:center;gap:12px;margin-bottom:20px}.logo{background:var(--accent);color:#182033;width:48px;height:48px;border-radius:15px;display:grid;place-items:center;font-size:26px}h1{font-size:23px;margin:0}h2{font-size:19px;margin:0 0 16px}p{line-height:1.55}.muted{color:var(--muted);font-size:13px}.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px;margin:12px 0}.nav{display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;padding-bottom:4px;scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch}.nav::-webkit-scrollbar{display:none;width:0;height:0}.nav button{flex:0 0 auto}button{border:1px solid var(--line);background:#292f45;color:var(--text);border-radius:10px;padding:11px 14px;font:inherit;cursor:pointer;white-space:nowrap}button.active,button.primary{background:var(--accent);color:#141824;border-color:var(--accent);font-weight:700}button.danger{color:#ff9b9b}button:disabled{opacity:.5}input{width:100%;padding:12px;border:1px solid var(--line);border-radius:9px;background:#111626;color:var(--text);font:inherit;margin:5px 0 12px}label{color:var(--muted);font-size:13px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}.metric{font-size:25px;font-weight:700}.line{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);flex-wrap:wrap}.actions{display:flex;gap:6px;flex-wrap:wrap}.drop{display:flex;align-items:center;gap:15px}.drop img{width:86px;border-radius:10px}#message{white-space:pre-wrap;color:#ffd98b}dialog{background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:18px;width:min(92vw,460px);padding:20px}dialog::backdrop{background:#0009}\n\n.cal-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}.cal-head h2{margin:0;text-align:center;text-transform:capitalize}.cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.cal-week{text-align:center;color:var(--muted);font-size:11px;padding:8px 0}.cal-cell{min-width:0;min-height:clamp(54px,11vw,100px);padding:4px 2px;background:#151a2a;border:1px solid transparent;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:5px;font-size:12px;white-space:normal}.cal-cell.today{border-color:var(--accent)}.cal-cell.birthday{background:#393526;border-color:#857039;cursor:pointer}.cal-cell.empty{background:transparent}.cal-avatars{display:flex;justify-content:center;flex-wrap:wrap;gap:2px;width:100%}.cal-avatar{display:grid;place-items:center;flex:none;width:clamp(19px,5vw,36px);height:clamp(19px,5vw,36px);border-radius:50%;background:#65522b;color:#ffe7a4;font-weight:700;font-size:10px;overflow:hidden}.cal-avatar img{width:100%;height:100%;object-fit:cover}.cal-person{display:flex;gap:12px;align-items:center;margin:14px 0}.cal-person .cal-avatar{width:56px;height:56px;font-size:20px}.cal-person a{color:var(--accent)}.cal-months{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:12px 0}.cal-months button{padding:9px 3px;font-size:12px}.cal-legend{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px}.cal-legend button{font-size:12px;padding:8px}.calendar-card{padding:12px}@media(min-width:650px){.calendar-card{padding:20px}.cal-cell{font-size:15px;padding:8px}.cal-avatar{font-size:13px}}#birthdayDetails .cal-person a{ -webkit-tap-highlight-color:transparent; }#birthdayDetails .cal-person a:focus:not(:focus-visible){outline:none;box-shadow:none}#birthdayDetails .cal-person a:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:4px}</style></head><body><main><header><div class=\"logo\">★</div><div><h1>Roma12 Birthday Club</h1><div id=\"role\" class=\"muted\">Подключение к Telegram…</div></div></header><nav id=\"nav\" class=\"nav\"></nav><p id=\"message\" role=\"status\"></p><section id=\"view\"></section></main><dialog id=\"birthdayDetails\"><div id=\"birthdayDetailsBody\"></div><button id=\"birthdayDetailsClose\" type=\"button\" autofocus>Закрыть</button></dialog><dialog id=\"bindDialog\"><form id=\"bindForm\"><h2>Привязка Telegram ID</h2><p id=\"bindPerson\" class=\"muted\"></p><label>Числовой Telegram ID<input id=\"bindValue\" inputmode=\"numeric\" pattern=\"[0-9]{1,16}\" maxlength=\"16\" required placeholder=\"Например, 123456789\"></label><p class=\"muted\">Участник может узнать ID командой /myid в личных сообщениях бота.</p><p id=\"bindError\" role=\"alert\" style=\"color:#ff9b9b;white-space:pre-wrap\"></p><div class=\"actions\"><button type=\"submit\" class=\"primary\">Привязать</button><button type=\"button\" id=\"bindCancel\">Отмена</button></div></form></dialog><dialog id=\"avatarDialog\"><form id=\"avatarForm\"><h2>Резервная аватарка</h2><p id=\"avatarPerson\" class=\"muted\"></p><input id=\"avatarFile\" type=\"file\" accept=\"image/*\" required><p class=\"muted\">Используется только когда фото Telegram недоступно. Загружай фотографию, которую участник разрешает показывать группе.</p><img id=\"avatarPreview\" alt=\"\" style=\"display:none;width:100px;height:100px;border-radius:50%;object-fit:cover\"><p id=\"avatarError\" role=\"alert\" style=\"color:#ff9b9b\"></p><div class=\"actions\"><button type=\"submit\" class=\"primary\">Сохранить</button><button type=\"button\" id=\"avatarRemove\" class=\"danger\">Удалить резервную</button><button type=\"button\" id=\"avatarCancel\">Отмена</button></div></form></dialog><dialog id=\"editor\"><form id=\"form\"><h2 id=\"editorTitle\">Запись именинника</h2><label>Имя<input name=\"display_name\" maxlength=\"80\" required></label><label>Telegram-ник (необязательно)<input name=\"username\" placeholder=\"@username\"></label><div class=\"grid\"><label>День<input name=\"day\" type=\"number\" min=\"1\" max=\"31\" required></label><label>Месяц<input name=\"month\" type=\"number\" min=\"1\" max=\"12\" required></label></div><div class=\"actions\"><button type=\"submit\" class=\"primary\">Сохранить</button><button type=\"button\" id=\"cancel\">Отмена</button></div></form></dialog><script>\nconst tg=window.Telegram?.WebApp;tg?.ready();tg?.expand();\nconst view=document.getElementById(\"view\"),msg=document.getElementById(\"message\"),nav=document.getElementById(\"nav\"),editor=document.getElementById(\"editor\"),form=document.getElementById(\"form\");let me,tab=\"profile\",editing=null;\nfunction el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}\nfunction card(title){const n=el(\"div\",undefined,\"card\");if(title)n.append(el(\"h2\",title));view.append(n);return n}\nfunction button(text,fn,cls){const b=el(\"button\",text,cls);b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){msg.textContent=e.message}finally{b.disabled=false}};return b}\nasync function api(path,body){const r=await fetch(\"/mini/\"+path,{method:body?\"POST\":\"GET\",headers:{\"X-Telegram-Init-Data\":tg?.initData||\"\",\"Content-Type\":\"application/json\"},body:body?JSON.stringify(body):undefined,cache:\"no-store\"});const data=await r.json();if(!r.ok)throw Error(data.error||\"Ошибка сервера\");return data}\nconst date=p=>String(p.day).padStart(2,\"0\")+\".\"+String(p.month).padStart(2,\"0\");\nfunction line(parent,a,b){const row=el(\"div\",undefined,\"line\");row.append(el(\"span\",a),el(\"strong\",b));parent.append(row);return row}\nfunction showEditor(row){editing=row;form.reset();for(const k of [\"display_name\",\"username\",\"day\",\"month\"])form.elements[k].value=row?.[k]??\"\";editor.showModal()}\ndocument.getElementById(\"cancel\").onclick=()=>editor.close();\nform.onsubmit=async e=>{e.preventDefault();const submit=form.querySelector(\"[type=submit]\");submit.disabled=true;try{const data=Object.fromEntries(new FormData(form));await api(\"rows\",{...data,action:editing?\"edit\":\"add\",key:editing?.key});editor.close();await render(\"rows\")}catch(e){msg.textContent=e.message;editor.close()}finally{submit.disabled=false}};\n\nlet calendarMonth=null,calendarYear=null;\nconst avatarCache=new Map();\nconst details=document.getElementById(\"birthdayDetails\");\ndocument.getElementById(\"birthdayDetailsClose\").onclick=()=>details.close();\nfunction initials(p){return (p.avatar_name||p.display_name||p.username||\"?\").trim().split(/\\s+/).slice(0,2).map(x=>Array.from(x.replace(/^@/,\"\"))[0]?.toLocaleUpperCase()||\"\").join(\"\")||\"?\"}\nfunction avatarColor(p){\n  const palette=[[\"#ff936b\",\"#e95b66\"],[\"#ffc65c\",\"#e79036\"],[\"#a6d96a\",\"#56a75c\"],[\"#65d6c3\",\"#279f98\"],[\"#77baf9\",\"#4981d9\"],[\"#a5a0f9\",\"#7864d2\"],[\"#f2a0d0\",\"#c766a9\"]];\n  let hash=0;for(const ch of String(p.username||p.avatar_key||p.display_name||\"\").toLowerCase())hash=(Math.imul(31,hash)+ch.codePointAt(0))>>>0;\n  const [a,b]=palette[hash%palette.length];return \"linear-gradient(145deg,\"+a+\",\"+b+\")\";\n}\nfunction avatar(p){\n  const node=el(\"span\",initials(p),\"cal-avatar\");\n  node.style.background=avatarColor(p);node.style.color=\"#fff\";\n  if(p.has_avatar){\n    if(!avatarCache.has(p.avatar_key))avatarCache.set(p.avatar_key,(async()=>{\n      try{const response=await fetch(\"/mini/avatar\",{method:\"POST\",headers:{\"X-Telegram-Init-Data\":tg?.initData||\"\",\"Content-Type\":\"application/json\"},body:JSON.stringify({key:p.avatar_key}),cache:\"no-store\"});\n      if(!response.ok||!response.headers.get(\"Content-Type\")?.startsWith(\"image/\"))return null;\n      return URL.createObjectURL(await response.blob());}catch{return null;}\n    })());\n    avatarCache.get(p.avatar_key).then(url=>{if(url){const img=el(\"img\");img.alt=\"\";img.src=url;node.replaceChildren(img)}});\n  }\n  return node;\n}\nfunction birthdayDetails(people,day,month){\n  const body=document.getElementById(\"birthdayDetailsBody\");body.replaceChildren();\n  body.append(el(\"h2\",\"🎂 \"+String(day).padStart(2,\"0\")+\".\"+String(month+1).padStart(2,\"0\")));\n  for(const p of people){\n    const row=el(\"div\",undefined,\"cal-person\"),info=el(\"div\");\n    info.append(el(\"strong\",p.display_name),el(\"div\",\"День рождения: \"+date(p),\"muted\"));\n    if(p.username&&/^@[a-z0-9_]{5,32}$/i.test(p.username)){\n      const a=el(\"a\",p.username+\" ↗\");a.href=\"https://t.me/\"+p.username.slice(1);a.onclick=e=>{if(tg?.openTelegramLink){e.preventDefault();tg.openTelegramLink(a.href)}};info.append(a);\n    }else info.append(el(\"div\",\"Публичный Telegram-ник не указан\",\"muted\"));\n    row.append(avatar(p),info);body.append(row);\n  }\n  if(!details.open){details.showModal();document.getElementById(\"birthdayDetailsClose\").focus({preventScroll:true});}\n}\nfunction renderCalendar(container,people){\n  const now=new Date(Date.now()+5*3600000);\n  const currentY=now.getUTCFullYear(),currentM=now.getUTCMonth(),currentD=now.getUTCDate();\n  if(calendarMonth===null){calendarMonth=currentM;calendarYear=currentY;}\n  const months=[\"Январь\",\"Февраль\",\"Март\",\"Апрель\",\"Май\",\"Июнь\",\"Июль\",\"Август\",\"Сентябрь\",\"Октябрь\",\"Ноябрь\",\"Декабрь\"];\n  function draw(){\n    container.replaceChildren();const head=el(\"div\",undefined,\"cal-head\");\n    function shift(n){const d=new Date(Date.UTC(calendarYear,calendarMonth+n,1));calendarYear=d.getUTCFullYear();calendarMonth=d.getUTCMonth();draw()}\n    const prev=button(\"‹\",()=>shift(-1)),next=button(\"›\",()=>shift(1));prev.setAttribute(\"aria-label\",\"Предыдущий месяц\");next.setAttribute(\"aria-label\",\"Следующий месяц\");\n    head.append(prev,el(\"h2\",months[calendarMonth]+\" \"+calendarYear),next);container.append(head);\n    const picker=el(\"div\",undefined,\"cal-months\");months.forEach((m,i)=>picker.append(button(m.slice(0,3),()=>{calendarMonth=i;draw()},i===calendarMonth?\"active\":undefined)));container.append(picker);\n    const grid=el(\"div\",undefined,\"cal-grid\");\n    for(const d of [\"Пн\",\"Вт\",\"Ср\",\"Чт\",\"Пт\",\"Сб\",\"Вс\"])grid.append(el(\"div\",d,\"cal-week\"));\n    const offset=(new Date(Date.UTC(calendarYear,calendarMonth,1)).getUTCDay()+6)%7,days=new Date(Date.UTC(calendarYear,calendarMonth+1,0)).getUTCDate();\n    for(let i=0;i<offset;i++)grid.append(el(\"div\",undefined,\"cal-cell empty\"));\n    let count=0;\n    for(let day=1;day<=days;day++){\n      const entries=people.filter(p=>p.month===calendarMonth+1&&p.day===day);count+=entries.length;\n      const cell=entries.length?button(\"\",()=>birthdayDetails(entries,day,calendarMonth)):el(\"div\");\n      cell.className=\"cal-cell\"+(entries.length?\" birthday\":\"\")+(calendarYear===currentY&&calendarMonth===currentM&&day===currentD?\" today\":\"\");\n      cell.append(el(\"strong\",String(day)));\n      if(entries.length){cell.setAttribute(\"aria-label\",day+\" \"+months[calendarMonth]+\": \"+entries.map(p=>p.display_name).join(\", \"));const av=el(\"div\",undefined,\"cal-avatars\");entries.slice(0,3).forEach(p=>av.append(avatar(p)));if(entries.length>3)av.append(el(\"span\",\"+\"+(entries.length-3),\"muted\"));cell.append(av)}\n      grid.append(cell);\n    }\n    container.append(grid);const legend=el(\"div\",undefined,\"cal-legend\");legend.append(el(\"span\",\"🎂 Именинников: \"+count,\"muted\"),button(\"Сегодня\",()=>{calendarYear=currentY;calendarMonth=currentM;draw()}));container.append(legend);\n  }\n  draw();\n}\n\nlet bindingRow=null;\nconst bindDialog=document.getElementById(\"bindDialog\"),bindForm=document.getElementById(\"bindForm\"),bindValue=document.getElementById(\"bindValue\"),bindError=document.getElementById(\"bindError\");\nfunction showBinding(p){\n  bindingRow=p;bindError.textContent=\"\";bindValue.value=/^\\d+$/.test(p.user_id||\"\")?p.user_id:\"\";\n  document.getElementById(\"bindPerson\").textContent=(p.display_name||p.username||\"Участник\")+\" • \"+date(p)+\" • \"+(p.username||\"Без ника\");\n  bindDialog.showModal();\n}\ndocument.getElementById(\"bindCancel\").onclick=()=>bindDialog.close();\nbindForm.onsubmit=async e=>{\n  e.preventDefault();const submit=bindForm.querySelector(\"[type=submit]\");submit.disabled=true;bindError.textContent=\"\";\n  try{await api(\"bind\",{key:bindingRow.key,user_id:bindValue.value.trim()});avatarCache.clear();bindDialog.close();await render(\"rows\");msg.textContent=\"✅ Telegram ID успешно привязан.\";}\n  catch(e){if(bindDialog.open)bindError.textContent=e.message;else msg.textContent=e.message;}\n  finally{submit.disabled=false;}\n};\nlet avatarRow=null,avatarJPEG=null;\nconst avatarDialog=document.getElementById(\"avatarDialog\"),avatarForm=document.getElementById(\"avatarForm\"),avatarFile=document.getElementById(\"avatarFile\"),avatarError=document.getElementById(\"avatarError\"),avatarPreview=document.getElementById(\"avatarPreview\");\nfunction showAvatarEditor(p){avatarRow=p;avatarJPEG=null;avatarForm.reset();avatarError.textContent=\"\";avatarPreview.style.display=\"none\";document.getElementById(\"avatarPerson\").textContent=(p.display_name||p.username||\"Участник\")+\" • \"+date(p);avatarDialog.showModal();}\ndocument.getElementById(\"avatarCancel\").onclick=()=>avatarDialog.close();\navatarFile.onchange=async()=>{avatarJPEG=null;avatarError.textContent=\"\";avatarPreview.style.display=\"none\";const f=avatarFile.files[0];if(!f)return;if(f.size>15000000){avatarError.textContent=\"Файл слишком большой (максимум 15 МБ).\";return;}const url=URL.createObjectURL(f);try{const img=new Image();img.src=url;await img.decode();const canvas=document.createElement(\"canvas\");canvas.width=canvas.height=256;const ctx=canvas.getContext(\"2d\");const side=Math.min(img.width,img.height);ctx.fillStyle=\"#fff\";ctx.fillRect(0,0,256,256);ctx.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,256,256);const data=canvas.toDataURL(\"image/jpeg\",.85);avatarJPEG=data.split(\",\")[1];avatarPreview.src=data;avatarPreview.style.display=\"block\";}catch{avatarError.textContent=\"Не удалось открыть изображение.\";}finally{URL.revokeObjectURL(url);}};\nasync function saveFallback(action){avatarError.textContent=\"\";try{if(action===\"save\"&&!avatarJPEG)throw Error(\"Сначала выбери фотографию.\");await api(\"fallback-avatar\",{key:avatarRow.key,action,jpeg:avatarJPEG});avatarCache.clear();avatarDialog.close();msg.textContent=action===\"save\"?\"✅ Резервная аватарка сохранена.\":\"✅ Резервная аватарка удалена.\";}catch(e){avatarError.textContent=e.message;}}\navatarForm.onsubmit=async e=>{e.preventDefault();const b=avatarForm.querySelector(\"[type=submit]\");b.disabled=true;try{await saveFallback(\"save\");}finally{b.disabled=false;}};\ndocument.getElementById(\"avatarRemove\").onclick=async()=>{await saveFallback(\"delete\");};\nasync function render(next){tab=next;msg.textContent=\"\";view.replaceChildren();for(const b of nav.children)b.classList.toggle(\"active\",b.dataset.tab===tab);\nif(tab===\"profile\"){me=await api(\"me\");const p=me.profile,c=card(\"Мой профиль\");c.append(el(\"h2\",p.name));line(c,\"Telegram\",p.username?\"@\"+p.username:\"Не указан\");line(c,\"ID\",p.id);line(c,\"Дата рождения\",p.birthday?date(p.birthday):\"Не привязана к ID\");if(!p.birthday)c.append(el(\"p\",\"Если дата уже есть в календаре, попроси владельца подтвердить привязку. Для защиты данных записи по одному нику не показываются.\",\"muted\"));const d=card(\"Мои Starr Drop\");if(!p.drops.length)d.append(el(\"p\",\"Пока нет открытых подарков.\",\"muted\"));for(const item of p.drops){const row=el(\"div\",undefined,\"line drop\"),im=el(\"img\");if([\"rare\",\"super_rare\",\"epic\",\"mythic\",\"legendary\"].includes(item.asset))im.src=\"https://raw.githubusercontent.com/WillowRussia/Bbirthday-Bot-Roma12/main/assets/starr_drops/\"+item.asset+\".png\";im.alt=item.rarity;const t=el(\"div\");t.append(el(\"strong\",item.title),el(\"p\",item.reward),el(\"small\",item.date,\"muted\"));row.append(im,t);d.append(row)}}\nif(tab===\"calendar\"){const d=await api(\"calendar\"),c=card();c.classList.add(\"calendar-card\");renderCalendar(c,d.birthdays)}\nif(tab===\"stats\"){const d=await api(\"stats\"),c=card(\"Статистика\");for(const [k,v] of [[\"Участников\",d.registered],[\"Поздравительных дней\",d.runs],[\"Поздравлено\",d.people]])line(c,k,String(v))}\nif(tab===\"rows\"){const d=await api(\"rows\"),c=card(\"Таблица именинников\");c.append(button(\"+ Добавить\",()=>showEditor(null),\"primary\"));const search=el(\"input\");search.placeholder=\"Поиск имени или ника\";c.append(search);const list=el(\"div\");c.append(list);function draw(){list.replaceChildren();for(const p of d.rows.filter(p=>[p.display_name,p.username,p.key].join(\" \").toLowerCase().includes(search.value.toLowerCase()))){const row=el(\"div\",undefined,\"line\"),info=el(\"div\"),actions=el(\"div\",undefined,\"actions\");info.append(el(\"strong\",(p.display_name||p.username||\"Без имени\")+\" • \"+date(p)),el(\"div\",(p.username||\"Без ника\")+(p.deleted?\" • удалён\":\"\"),\"muted\"));actions.append(button(p.deleted?\"Восстановить\":\"Изменить\",()=>showEditor(p)));if(!p.deleted){info.append(el(\"div\",/^\\d+$/.test(p.user_id||\"\")?\"Telegram ID: \"+p.user_id:\"Telegram ID не привязан\",\"muted\"));actions.append(button(\"Привязать ID\",()=>showBinding(p)),button(\"Резервная аватарка\",()=>showAvatarEditor(p)));}if(!p.deleted)actions.append(button(\"Удалить\",async()=>{if(confirm(\"Удалить запись?\")){await api(\"rows\",{action:\"delete\",key:p.key});await render(\"rows\")}},\"danger\"));row.append(info,actions);list.append(row)}}search.oninput=draw;draw()}\nif(tab===\"access\"){const d=await api(\"access\"),c=card(\"Управление доступом\");c.append(el(\"p\",\"Пользователь должен сначала открыть приложение. Только владелец может выдавать и отзывать доступ.\",\"muted\"));for(const p of d.users){const row=el(\"div\",undefined,\"line\"),info=el(\"div\");info.append(el(\"strong\",p.display_name),el(\"div\",(p.username?\"@\"+p.username+\" • \":\"\")+p.user_id,\"muted\"));row.append(info);if(p.owner)row.append(el(\"strong\",\"Владелец\"));else row.append(button(p.admin?\"Отозвать\":\"Назначить админом\",async()=>{if(confirm(\"Изменить права пользователя?\")){await api(\"access\",{user_id:p.user_id,grant:!p.admin});await render(\"access\")}},p.admin?\"danger\":\"primary\"));c.append(row)}}\nif(tab===\"audit\"){const d=await api(\"audit\"),c=card(\"Журнал изменений веб-панели\");for(const p of d.rows)line(c,p.action+\" • \"+p.target,p.created_at+\" / \"+p.actor)}\n}\nasync function init(){if(!tg?.initData)throw Error(\"Открой приложение через кнопку бота в Telegram.\");me=await api(\"me\");document.getElementById(\"role\").textContent={owner:\"Владелец\",admin:\"Администратор\",member:\"Участник\"}[me.role];const tabs=[[\"profile\",\"Профиль\"],[\"calendar\",\"Календарь\"],[\"stats\",\"Статистика\"]];if(me.role!==\"member\")tabs.push([\"rows\",\"Именинники\"],[\"audit\",\"Журнал\"]);if(me.role===\"owner\")tabs.push([\"access\",\"Доступ\"]);for(const [key,title] of tabs){const b=button(title,()=>render(key));b.dataset.tab=key;nav.append(b)}await render(\"profile\")}init().catch(e=>msg.textContent=e.message);\n</script></body></html>";
