function sendMsg(){
  let input = document.getElementById('msgInput');
  let text = input.value.trim();
  if(!text) return;
  let box = document.getElementById('messages');
  box.innerHTML += `<div class="msg user">${text}</div>`;
  input.value = '';
  box.scrollTop = box.scrollHeight;
  setTimeout(()=>{
    let reply = getReply(text.toLowerCase());
    box.innerHTML += `<div class="msg ai">${reply}</div>`;
    box.scrollTop = box.scrollHeight;
  }, 800);
}
function getReply(t){
  if(t.includes('salam') || t.includes('hi') || t.includes('hello')) return "Walaikum Assalam! 😊 Kaise hain aap? Aapko AI Agent chahiye ya price jan'na hai?";
  if(t.includes('price') || t.includes('rate') || t.includes('kitne') || t.includes('paisa')) return "Hamari 2 plans hain: <br>💰 <b>Basic - Rs 999</b><br>⭐ <b>Pro - Rs 2,499</b><br><br>Pro me Order System bhi hai. Kaunsa lena hai?";
  if(t.includes('order') || t.includes('lena') || t.includes('buy')) return "Zabardast! 🎉 Order ke liye apna <b>Naam aur WhatsApp Number</b> yahan likh dein. Hum aap se khud rabta karenge.";
  if(t.includes('kya') && t.includes('kar')) return "Main aapke customers se baat kar sakta hoon, unke sawalon ka jawab de sakta hoon aur order bhi le sakta hoon. Bilkul 24/7!";
  if(t.includes('bana') || t.includes('website')) return "Ji haan! Hum aapke liye aisi hi professional website + AI Agent bana denge. Neeche wala <b>Pro Plan</b> select karein.";
  if(t.includes('shukria') || t.includes('thank')) return "Koi baat nahi! 😊 Aap hamare liye special hain. Aur kuch poochna hai?";
  return "Samajh gaya! 🤔 Aap ye try karein: <b>'price kya hai?'</b> ya <b>'order karna hai'</b> likhein.";
}
function orderNow(plan){
  let box = document.getElementById('messages');
  box.innerHTML += `<div class="msg ai">✅ Aapne <b>${plan}</b> select kiya! Apna <b>Naam + WhatsApp Number</b> yahan likh dein, hum 5 minute me rabta karenge. 🙏</div>`;
  document.getElementById('chat').scrollIntoView({behavior:'smooth'});
  box.scrollTop = box.scrollHeight;
}
