const initial = {money:5000,staff:2,reputation:10,day:1,level:1,marketing:0,hired:0};
let state = {...initial};
const $ = id => document.getElementById(id);
function income(){return 250 + state.staff*50 + state.level*100 + state.marketing*75;}
function fmt(n){return '$ '+n.toLocaleString('en-US');}
function log(message){const li=document.createElement('li');li.textContent=`روز ${state.day}: ${message}`;$('log').prepend(li);}
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),1900);}
function render(){
 $('money').textContent=fmt(state.money);$('income').textContent=fmt(income());$('staff').textContent=state.staff;$('reputation').textContent=state.reputation;$('day').textContent=state.day;$('level').textContent='سطح '+state.level;
 $('missionProgress').style.width=Math.min(100,state.hired*100)+'%';$('missionStatus').textContent=`${Math.min(1,state.hired)} از ۱ استخدام`;
 if(state.hired){$('missionTitle').textContent='اولین استخدام انجام شد!';$('missionText').textContent='حالا با ارتقای دفتر، درآمدت رو بیشتر کن.';}
 const desks=document.querySelectorAll('.desk');desks[2].classList.toggle('locked',state.staff<3);desks[2].textContent=state.staff>=3?'🧑‍💼':'＋';
}
function spend(cost){if(state.money<cost){toast('سرمایه کافی نداری!');return false;}state.money-=cost;return true;}
$('startBtn').addEventListener('click',()=>{$('welcome').classList.add('hidden');$('game').classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});});
$('hire').addEventListener('click',()=>{if(!spend(1000))return;state.staff++;state.hired++;state.reputation+=2;log('یک کارمند جدید استخدام شد.');render();});
$('upgrade').addEventListener('click',()=>{if(!spend(2500))return;state.level++;state.reputation+=5;log('دفتر شرکت ارتقا پیدا کرد.');render();});
$('marketing').addEventListener('click',()=>{if(!spend(700))return;state.marketing++;state.reputation+=3;log('کمپین تبلیغاتی آغاز شد.');render();});
$('nextDay').addEventListener('click',()=>{const earned=income();state.money+=earned;state.day++;log(`روز کاری تمام شد؛ ${fmt(earned)} درآمد کسب کردی.`);render();toast(`${fmt(earned)} به حسابت اضافه شد!`);});
$('reset').addEventListener('click',()=>{if(!confirm('همه پیشرفتت پاک شود و بازی از اول شروع شود؟'))return;state={...initial};$('log').innerHTML='<li>شرکت جدیدت آماده شروع است!</li>';render();});
$('soundBtn').addEventListener('click',()=>toast('صدای بازی در نسخه بعدی اضافه می‌شود.'));
render();
