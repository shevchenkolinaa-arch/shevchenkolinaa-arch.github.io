/* AMURGIRLS: форма заявки, расписание, галерея */
var ZAYAVKA_URL='https://dima72shef27.app.n8n.cloud/webhook/zayavka';
var BOT_URL='https://t.me/amurgirls_studio_bot';
(function(){
var tt=document.querySelectorAll('.tt'),tabs=document.getElementById('tabs');
if(tabs&&tt.length){
 [].forEach.call(tt,function(el,i){var b=document.createElement('button');b.type='button';b.textContent=el.querySelector('h3').textContent;
  b.onclick=function(){[].forEach.call(tt,function(x,j){x.classList.toggle('on',j===i)});[].forEach.call(tabs.children,function(c,j){c.setAttribute('aria-pressed',j===i)})};
  tabs.appendChild(b)});
 tabs.children[0].click();
}
var f=document.getElementById('f');
if(f){var ok=document.getElementById('ok'),btn=f.querySelector('button');
 f.onsubmit=function(e){e.preventDefault();var phone=document.getElementById('t').value.trim();
  if(phone.replace(/\D/g,'').length<10){ok.textContent='Проверьте номер телефона.';return}
  if(document.getElementById('hp').value){return}
  btn.disabled=true;ok.textContent='Отправляем…';
  fetch(ZAYAVKA_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:document.getElementById('n').value.trim(),phone:phone,age:document.getElementById('a').value,consent:true,page:location.href,sent_at:new Date().toISOString()})})
  .then(function(r){if(!r.ok)throw new Error(r.status);ok.innerHTML='Спасибо! Мы скоро свяжемся с вами.<br>Чтобы получить ответ быстрее, напишите нашему помощнику в Telegram:<br><a class="btn" href="'+BOT_URL+'" target="_blank" rel="noopener">Продолжить в Telegram</a>';f.reset()})
  .catch(function(){ok.textContent='Не удалось отправить заявку. Позвоните нам: 8-914-153-5301.'})
  .then(function(){btn.disabled=false})};}
var lb=document.getElementById('lb');
if(lb){[].forEach.call(document.querySelectorAll('.gal img'),function(i){i.onclick=function(){lb.innerHTML='<img src="'+i.src+'" alt="'+i.alt+'">';lb.hidden=false}});
 lb.onclick=function(){lb.hidden=true};document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.hidden=true});}
})();
