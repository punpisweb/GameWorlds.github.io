const games=[
{title:"The Witcher 3: Wild Hunt",year:2015,genre:"RPG",platform:"PC / PS / Xbox / Switch",dev:"CD Projekt Red",mode:"Single-player",hint:["Set in a fantasy world inspired by Slavic folklore.","The protagonist is a monster hunter who carries two swords."]},
{title:"Elden Ring",year:2022,genre:"Action RPG",platform:"PC / PS / Xbox",dev:"FromSoftware",mode:"Single-player",hint:["The game world was created with the author of A Song of Ice and Fire.","The developers are known for the Dark Souls series."]},
{title:"Minecraft",year:2011,genre:"Sandbox",platform:"PC / PS / Xbox / Switch",dev:"Mojang",mode:"Single-player / Co-op",hint:["The world is made of blocks that players can mine and place.","One of the best-selling games of all time."]},
{title:"Red Dead Redemption 2",year:2018,genre:"Action / Adventure",platform:"PC / PS / Xbox",dev:"Rockstar Games",mode:"Single-player",hint:["The story takes place in the American Wild West.","The protagonist is Arthur Morgan."]},
{title:"Grand Theft Auto V",year:2013,genre:"Action / Open World",platform:"PC / PS / Xbox",dev:"Rockstar Games",mode:"Single-player / Online",hint:["The game takes place in the fictional city of Los Santos.","For the first time in the series, players can switch between three protagonists."]},
{title:"Cyberpunk 2077",year:2020,genre:"RPG",platform:"PC / PS / Xbox",dev:"CD Projekt Red",mode:"Single-player",hint:["The setting is Night City.","The game features Johnny Silverhand."]},
{title:"Hollow Knight",year:2017,genre:"Metroidvania",platform:"PC / PS / Xbox / Switch",dev:"Team Cherry",mode:"Single-player",hint:["Explore an underground kingdom of insects.","The protagonist is a small, silent knight."]},
{title:"Stardew Valley",year:2016,genre:"Simulation",platform:"PC / PS / Xbox / Switch",dev:"ConcernedApe",mode:"Single-player / Co-op",hint:["The player inherits an old farm.","Grow crops, fish, and get to know the locals."]},
{title:"God of War",year:2018,genre:"Action / Adventure",platform:"PC / PlayStation",dev:"Santa Monica Studio",mode:"Single-player",hint:["The protagonist travels with his son, Atreus.","The story is based on Norse mythology."]},
{title:"The Last of Us Part II",year:2020,genre:"Action / Adventure",platform:"PlayStation",dev:"Naughty Dog",mode:"Single-player",hint:["The story unfolds in a post-apocalyptic world.","The protagonist is Ellie."]},
{title:"Portal 2",year:2011,genre:"Puzzle",platform:"PC / Xbox",dev:"Valve",mode:"Single-player / Co-op",hint:["Solve spatial puzzles using a special device.","The game features the sarcastic AI GLaDOS."]},
{title:"Hades",year:2020,genre:"Roguelike",platform:"PC / PS / Xbox / Switch",dev:"Supergiant Games",mode:"Single-player",hint:["Try to escape the underworld of Hades.","The protagonist is Zagreus, son of the god of the underworld."]},
{title:"Animal Crossing: New Horizons",year:2020,genre:"Simulation",platform:"Nintendo Switch",dev:"Nintendo",mode:"Single-player / Online",hint:["The player develops their own island.","Many of the island’s residents are talking animals."]},
{title:"Super Mario Odyssey",year:2017,genre:"Platformer",platform:"Nintendo Switch",dev:"Nintendo",mode:"Single-player",hint:["A famous plumber sets off on a grand adventure.","His companion is a sentient cap named Cappy."]},
{title:"Halo Infinite",year:2021,genre:"Shooter",platform:"PC / Xbox",dev:"343 Industries",mode:"Single-player / Online",hint:["The protagonist is Master Chief.","This is part of Xbox’s famous sci-fi series."]},
{title:"Persona 5 Royal",year:2019,genre:"JRPG",platform:"PC / PS / Xbox / Switch",dev:"P-Studio",mode:"Single-player",hint:["High school students lead double lives and explore palaces of the subconscious.","The story takes place in modern-day Japan."]},
{title:"Overwatch 2",year:2022,genre:"Shooter",platform:"PC / PS / Xbox / Switch",dev:"Blizzard",mode:"Multiplayer",hint:["A team-based shooter featuring heroes with different roles.","The roster includes Tracer and Mercy."]},
{title:"Baldur's Gate 3",year:2023,genre:"RPG",platform:"PC / PS / Xbox",dev:"Larian Studios",mode:"Single-player / Co-op",hint:["A role-playing game based on the rules of Dungeons & Dragons.","At the beginning of the story, the hero is threatened by an illithid parasite."]},
{title:"Celeste",year:2018,genre:"Platformer",platform:"PC / PS / Xbox / Switch",dev:"Maddy Makes Games",mode:"Single-player",hint:["A pixel-art platformer about climbing a mountain.","The protagonist is Madeline."]},
{title:"Apex Legends",year:2019,genre:"Battle Royale",platform:"PC / PS / Xbox / Switch",dev:"Respawn",mode:"Multiplayer",hint:["A free-to-play team shooter set in the Titanfall universe.","Squads of legends battle on an arena."]},
{title:"Among Us",year:2018,genre:"Social Deduction",platform:"PC / PS / Xbox / Switch",dev:"Innersloth",mode:"Multiplayer",hint:["Players try to identify the impostor among the crew.","The action often takes place aboard a spaceship."]}
];
const dayKey=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const target=games[hash(dayKey())%games.length], key="gw_"+dayKey();
let state=JSON.parse(localStorage.getItem(key)||'{"guesses":[],"done":false,"won":false}');
let stats=JSON.parse(localStorage.getItem("gw_stats")||'{"played":0,"wins":0,"streak":0,"last":""}');
const $=id=>document.getElementById(id);
$("today").textContent=new Intl.DateTimeFormat("en-US",{day:"numeric",month:"long",year:"numeric"}).format(new Date())+" · DAILY #"+String(hash(dayKey())%999+1).padStart(3,"0");
const translations = {
 en:{help:"How to play", daily:"One game · every day", headline:"Guess the game.", tagline:"Prove you know gaming.", subtitle:"A new video game every day. Use clues, compare game attributes, and find the answer in 6 attempts.", played:"Played", wins:"Win rate", streak:"Streak", today:"Today’s game", attempts:"Attempts:", search:"Search for a game...", submit:"Submit guess", rules:"How to play", clue:"Your first clue unlocks after two incorrect guesses."},
 ru:{help:"Правила", daily:"Одна игра · каждый день", headline:"Угадай игру.", tagline:"Докажи, что ты геймер.", subtitle:"Каждый день — новая видеоигра. Используй подсказки, сравнивай характеристики и найди правильный ответ за 6 попыток.", played:"Сыграно", wins:"Победы", streak:"Серия побед", today:"Сегодняшняя игра", attempts:"Попытки:", search:"Введи название игры...", submit:"Ответить", rules:"Правила", clue:"Первая подсказка откроется после двух неудачных попыток."}
};
function setLanguage(lang){
 const t=translations[lang]||translations.en;
 document.documentElement.lang=lang;
 $("helpBtn").textContent="ⓘ "+t.help; $("helpBtn").setAttribute("aria-label",t.help);
 document.querySelector(".eyebrow").lastChild.textContent=" "+t.daily;
 $("headline") && ($("headline").innerHTML=t.headline+"<br><em>"+t.tagline+"</em>");
 document.querySelector(".subtitle").textContent=t.subtitle;
 document.querySelectorAll(".stat small")[0].textContent=t.played;
 document.querySelectorAll(".stat small")[1].textContent=t.wins;
 document.querySelectorAll(".stat small")[2].textContent=t.streak;
 document.querySelector(".game-top strong").textContent=t.today;
 $("guess").placeholder=t.search; $("submit").textContent=t.submit;
 $("language").value=lang; localStorage.setItem("gw_language",lang);
}
$("language").addEventListener("change",e=>setLanguage(e.target.value));

// Local demo account: convenient UI preview, not production authentication.
const accountKey="gw_demo_account";
const readAccount=()=>{try{return JSON.parse(localStorage.getItem(accountKey)||"null")}catch(e){return null}};
function showAccount(){ $("accountBackdrop").classList.add("open"); refreshAccount(); }
function hideAccount(){ $("accountBackdrop").classList.remove("open"); }
function refreshAccount(){
 const a=readAccount(), auth=$("authView"), profile=$("profileView");
 auth.hidden=!!a;profile.hidden=!a;
 $("accountBtn").textContent=a?(a.name.split(" ")[0]||"Account"):"Sign in";
 if(!a)return;
 $("profileName").textContent=a.name;$("profileEmail").textContent=a.email;
 $("profileSummary").textContent=stats.played+" daily puzzles played · "+stats.wins+" wins · "+stats.streak+" day streak";
 const medals=[
  ["🎮","First steps","Play a daily puzzle",stats.played>=1],
  ["🏅","First victory","Solve one daily puzzle",stats.wins>=1],
  ["🔥","On a roll","Reach a 3-day streak",stats.streak>=3],
  ["💎","Dedicated","Play 7 daily puzzles",stats.played>=7],
  ["👑","Champion","Win 10 daily puzzles",stats.wins>=10],
  ["⚡","Perfect run","Win 5 days in a row",stats.streak>=5]
 ];
 $("rewardGrid").innerHTML=medals.map(m=>'<div class="reward '+(m[3]?"earned":"")+'"><span class="medal">'+m[0]+'</span><b>'+m[1]+'</b><small>'+m[2]+'</small></div>').join("");
}
$("accountBtn").addEventListener("click",showAccount);
$("closeAccount").addEventListener("click",hideAccount);
$("accountBackdrop").addEventListener("click",e=>{if(e.target===$("accountBackdrop"))hideAccount()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")hideAccount()});
$("emailForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=$("playerName").value.trim(),email=$("playerEmail").value.trim();
 if(!name||!email)return;
 localStorage.setItem(accountKey,JSON.stringify({name,email}));
 $("accountMessage").textContent="Demo profile created on this device.";
 refreshAccount();
});
document.querySelectorAll("[data-provider]").forEach(b=>b.addEventListener("click",()=>{
 $("accountMessage").textContent=b.dataset.provider+" sign-in is a visual placeholder. Connect an authentication service to enable it.";
}));
$("signOut").addEventListener("click",()=>{
 localStorage.removeItem(accountKey);$("accountMessage").textContent="Demo profile signed out on this device.";refreshAccount();
});

function persist(){localStorage.setItem(key,JSON.stringify(state));localStorage.setItem("gw_stats",JSON.stringify(stats))}
function renderStats(){$("played").textContent=stats.played;$("wins").textContent=stats.played?Math.round(stats.wins/stats.played*100)+"%":"0%";$("streak").textContent=stats.streak+" 🔥"}
function color(a,b,type){if(a===b)return"correct";if(type==="year"&&Math.abs(a-b)<=2)return"close";if(type==="platform"&&a.split(" / ").some(x=>b.includes(x)))return"close";if(type==="genre"&&a.split(" / ")[0]===b.split(" / ")[0])return"close";return"wrong"}
function render(){ $("attemptCount").textContent=state.guesses.length;$("rows").innerHTML="";state.guesses.forEach((g,i)=>{const tr=document.createElement("tr");const vals=[["title",g.title,"title"],["year",g.year,"year"],["genre",g.genre,"genre"],["platform",g.platform,"platform"],["dev",g.dev,"dev"],["mode",g.mode,"mode"]];vals.forEach(([k,v])=>{const td=document.createElement("td");td.textContent=v;td.className=k==="title"?(g.title===target.title?"correct":"wrong"):color(v,target[k],k);tr.appendChild(td)});$("rows").prepend(tr)});if(state.done){finish(state.won)}else{$("end").classList.remove("show");$("guess").disabled=false;$("submit").disabled=false}const hintIndex=Math.min(1,Math.floor(state.guesses.length/2));$("hint").textContent=state.guesses.length>=2?target.hint[hintIndex]:"Your first clue unlocks after two incorrect guesses."}
function finish(won){$("end").classList.add("show");$("endTitle").textContent=won?"🎉 Great job! You got it!":"🤝 No attempts left!";$("endText").textContent="Today’s answer: "+target.title+" ("+target.year+"). "+(won?"You solved it in "+state.guesses.length+" attempts.":"Come back tomorrow!");$("guess").disabled=true;$("submit").disabled=true}
function suggest(){const q=$("guess").value.trim().toLowerCase();$("suggestions").innerHTML="";if(!q)return;games.filter(g=>g.title.toLowerCase().includes(q)&&!state.guesses.some(x=>x.title===g.title)).slice(0,6).forEach(g=>{const b=document.createElement("button");b.textContent=g.title;b.onclick=()=>{$("guess").value=g.title;$("suggestions").innerHTML=""};$("suggestions").appendChild(b)})}
function guess(){if(state.done)return;const q=$("guess").value.trim().toLowerCase();if(!q)return;const g=games.find(x=>x.title.toLowerCase()===q);if(!g){$("message").textContent="Choose a game from the suggestion list.";return}if(state.guesses.some(x=>x.title===g.title)){$("message").textContent="You already tried that game.";return}state.guesses.push(g);$("guess").value="";$("suggestions").innerHTML="";const won=g.title===target.title;if(won||state.guesses.length>=6){state.done=true;state.won=won;if(!stats.last||stats.last!==dayKey()){stats.played++;if(won){stats.wins++;stats.streak++}else stats.streak=0;stats.last=dayKey()}}$("message").textContent=won?"Correct! You solved today’s game.":state.guesses.length>=6?"That was your last attempt.":"Not quite! Check the attribute colours.";persist();render();renderStats();if(readAccount())refreshAccount()}
$("guess").addEventListener("input",suggest);$("guess").addEventListener("keydown",e=>{if(e.key==="Enter")guess();if(e.key==="Escape")$("suggestions").innerHTML=""});$("submit").onclick=guess;document.addEventListener("click",e=>{if(!e.target.closest(".searchbox"))$("suggestions").innerHTML=""});
$("helpBtn").onclick=()=>$("how").scrollIntoView({behavior:"smooth"});$("share").onclick=async()=>{const squares=state.guesses.map(g=>g.title===target.title?"🟩":"⬛").join("");const msg="GameWorld's Daily\n"+dayKey()+"\n"+(state.won?"Solved in "+state.guesses.length+"/6":"Not solved")+"\n"+squares;if(navigator.share){try{await navigator.share({text:msg})}catch(e){}}else{await navigator.clipboard.writeText(msg);$("share").textContent="Copied!"}};
setLanguage(localStorage.getItem("gw_language")||"en");render();renderStats();if(state.done)finish(state.won);refreshAccount();
