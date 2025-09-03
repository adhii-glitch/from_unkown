// LOGIN
function checkLogin(){
  const user = document.getElementById('userid').value.trim();
  const pass = document.getElementById('password').value.trim();
  if(user === 'My Adhiiiii' && pass === 'Nikitha'){
    sessionStorage.setItem('isLoggedIn','1');
    window.location.href='home.html';
  }else{
    document.getElementById('error').textContent='Try again Sweetee 💖';
  }
}

// Hearts
(function hearts(){
  const c = document.getElementById('hearts'); if(!c) return;
  setInterval(()=>{
    const h=document.createElement('div');
    h.className='heart';
    h.style.left=Math.random()*100+'vw';
    h.style.animationDuration=(5+Math.random()*6)+'s';
    c.appendChild(h);
    setTimeout(()=>h.remove(),9000);
  },450);
})();

// Popup
function openLetter(){ document.getElementById('letterPopup').style.display='block'; }
function closeLetter(){ document.getElementById('letterPopup').style.display='none'; }

// Reply freeze
document.addEventListener('DOMContentLoaded',()=>{
  const btn=document.getElementById('nikiiiBtn');
  const box=document.getElementById('responseBox');
  const savedEl=document.getElementById('savedResponse');
  if(!btn) return;

  const locked=localStorage.getItem('nikiiiReplyLocked')==='1';
  const saved=localStorage.getItem('nikiiiReply');
  if(saved){
    savedEl.textContent='Her Reply: '+saved;
    box.style.display='none';
    btn.disabled=true;
  }else if(locked){
    box.style.display='none';
    btn.disabled=true;
  }

  btn.addEventListener('click',()=>{
    if(localStorage.getItem('nikiiiReplyLocked')==='1'){ btn.disabled=true; box.style.display='none'; return; }
    box.style.display='block';
  });
});

function saveResponse(){
  const ta=document.getElementById('nikiiiResponse');
  const savedEl=document.getElementById('savedResponse');
  const txt=(ta.value||'').trim();
  if(!txt) return;
  localStorage.setItem('nikiiiReply',txt);
  localStorage.setItem('nikiiiReplyLocked','1');
  savedEl.textContent='Her Reply: '+txt;
  document.getElementById('responseBox').style.display='none';
  const btn=document.getElementById('nikiiiBtn'); if(btn) btn.disabled=true;
}
