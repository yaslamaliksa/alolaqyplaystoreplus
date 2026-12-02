'use strict';
// PUBG prices supplied by the user; other game prices are illustrative. Verify catalog before launch.
const games = {
  pubg: {name:'PUBG Mobile', mark:'PUBG', packs:[['8,100 شدة UC',250],['16,200 شدة UC',400],['32,400 شدة UC',800]]},
  freefire: {name:'Free Fire', mark:'FF', packs:[['100 Diamonds',4.99],['310 Diamonds',14.99],['520 Diamonds',24.99]]},
  roblox: {name:'Roblox', mark:'RBLX', packs:[['400 Robux',19.99],['800 Robux',39.99],['1700 Robux',79.99]]},
  cod: {name:'Call of Duty Mobile', mark:'COD', packs:[['80 CP',4.99],['420 CP',19.99],['880 CP',39.99]]},
  fortnite: {name:'Fortnite', mark:'FN', packs:[['1000 V-Bucks',34.99],['2800 V-Bucks',89.99]]}
};
const icons = {"pubg": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/4f/8d/38/4f8d3800-68b5-1c53-b0f7-7d46bda6a394/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg", "freefire": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/dc/bf/97/dcbf97dc-5ddd-b7ff-7412-6a90acec45be/AppIcon-1724779650-1x_U007emarketing-0-7-0-85-220-0.png/512x512bb.jpg", "roblox": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1a/d2/cb/1ad2cbec-1379-4465-60d2-472353ed3d7d/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/1200x630wa.jpg", "cod": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/26/9e/6a/269e6a24-f599-359e-72bd-39f7a8041110/AppIcon-1x_U007emarketing-0-9-0-85-220-0.png/1200x630wa.png", "fortnite": "https://www.macotakara.jp/archives/001/202505/700af9be984eed36.png"};
const $=id=>document.getElementById(id);
const form=$('topup-form'), game=$('game'), pack=$('pack'), consent=$('consent'), submit=$('submit'), phone=$('phone'), username=$('username');
const pay=()=>form.querySelector('input[name="payment"]:checked')?.value||'';
const selected=()=>games[game.value]?.packs[Number(pack.value)] && pack.value!=='' ? games[game.value].packs[Number(pack.value)] : null;
const money=n=>n.toFixed(2)+' ر.س';
const types={pubg:'UC',freefire:'DIAMONDS',roblox:'ROBUX',cod:'CP',fortnite:'V-BUCKS'};
const tones={pubg:'#ffa62c',freefire:'#edcf46',roblox:'#527aff',cod:'#f4db47',fortnite:'#ad79ff'};
function iconFor(key){const frame=document.createElement('span');frame.className='game-image '+key;const fallback=document.createElement('span');fallback.className='image-fallback';fallback.textContent=games[key].mark;frame.append(fallback);const im=document.createElement('img');im.alt='';im.src=icons[key];im.referrerPolicy='no-referrer';im.addEventListener('error',()=>im.remove());frame.append(im);return frame;}
for(const [key,item] of Object.entries(games)){
 game.add(new Option(item.name,key));const b=document.createElement('button');b.type='button';b.className='game-card';b.dataset.game=key;b.style.setProperty('--tone',tones[key]);b.setAttribute('aria-pressed','false');
 const art=document.createElement('div');art.className='game-art';art.append(iconFor(key));const code=document.createElement('span');code.className='game-code';code.textContent=types[key];art.append(code);const info=document.createElement('div');info.className='game-info';const name=document.createElement('strong');name.textContent=item.name;const action=document.createElement('span');action.textContent='اختر اللعبة ←';info.append(name,action);b.append(art,info);b.addEventListener('click',()=>{game.value=key;game.dispatchEvent(new Event('change',{bubbles:true}));document.getElementById('order').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});$('game-grid').append(b);
}
function renderPacks(){const grid=$('pack-grid');grid.replaceChildren();games[game.value]?.packs.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='pack-card';b.dataset.pack=String(i);b.setAttribute('aria-pressed','false');const name=document.createElement('strong');name.textContent=p[0];const price=document.createElement('span');price.textContent=money(p[1]);b.append(name,price);b.addEventListener('click',()=>{pack.value=String(i);updateSummary();});grid.append(b);});}
let lastIcon='';
function updateSummary(){const item=games[game.value], p=selected();if(lastIcon!==game.value){lastIcon=game.value;$('game-mark').replaceChildren();if(item)$('game-mark').append(iconFor(game.value));else $('game-mark').textContent='✦';}document.querySelectorAll('.game-card').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.game===game.value)));document.querySelectorAll('.pack-card').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pack===pack.value)));$('summary-game').textContent=item?.name||'لم يتم اختيار لعبة';$('summary-pack').textContent=p?.[0]||'اختر باقة الشحن';$('subtotal').textContent=p?money(p[1]):'—';$('total').textContent=(p?.[1]||0).toFixed(2);$('summary-payment').textContent=pay()||'—';submit.disabled=!consent.checked||!selected()||!username.value.trim()||!/^\+?[0-9]{8,15}$/.test(normalizePhone(phone.value))||!pay();$('form-note').textContent=consent.checked?(submit.disabled?'أكمل البيانات المطلوبة وحدد طريقة الدفع.':'يمكنك الآن مراجعة الطلب التجريبي.'):'يجب الموافقة على الشروط أولاً لتفعيل المتابعة.';}
game.addEventListener('change',()=>{pack.replaceChildren(new Option(game.value?'اختر باقة الشحن':'اختر اللعبة أولاً',''));pack.disabled=!games[game.value];games[game.value]?.packs.forEach((p,i)=>pack.add(new Option(`${p[0]} — ${money(p[1])}`,String(i))));renderPacks();updateSummary();});
form.addEventListener('change',updateSummary);form.addEventListener('input',updateSummary);
function normalizePhone(s){return s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[\s()-]/g,'');}
function validate(){const n=normalizePhone(phone.value);phone.setCustomValidity(/^\+?[0-9]{8,15}$/.test(n)?'':'أدخل رقم هاتف صالحاً من 8 إلى 15 رقماً.');username.setCustomValidity(username.value.trim()?'':'أدخل اسم المستخدم أو معرّف اللاعب.');}
phone.addEventListener('input',()=>phone.setCustomValidity(''));username.addEventListener('input',()=>username.setCustomValidity(''));
$('open-terms').addEventListener('click',()=>$('terms-dialog').showModal());
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.close).close()));
form.addEventListener('submit',event=>{event.preventDefault();validate();if(!consent.checked||!form.reportValidity()||!selected()||!pay())return;const rows=[['اللعبة',games[game.value].name],['الباقة',selected()[0]],['اسم المستخدم',username.value.trim()],['رقم الهاتف',normalizePhone(phone.value)],['طريقة الدفع',pay()],['الإجمالي التجريبي',money(selected()[1])]];const target=$('result-details');target.replaceChildren();for(const [label,value] of rows){const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;row.append(dt,dd);target.append(row);}$('result-dialog').showModal();});
// Prevent any network submission in this static prototype. No payment credentials are collected.
updateSummary();
