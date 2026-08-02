(function(){
  const KEY = 'vaultedge_modal_last_shown';
  const INTERVAL = 30 * 60 * 1000; // 30 minutos em ms
  const modal = document.getElementById('first-visit-modal');
  if(!modal) return;

  const show = ()=>{
    modal.classList.add('fv-open');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  };

  const hide = ()=>{
    modal.classList.remove('fv-open');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    try {
      sessionStorage.setItem(KEY, Date.now().toString());
    } catch (err) {
      // ignore storage errors
    }
  };

  const scheduleShow = (delay) => {
    setTimeout(show, delay);
  };

  const accept = document.getElementById('fv-accept');
  const targetUrl = 'https://s.shopee.com.br/7prtzhUlQo?share_channel_code=1';
  if(accept) accept.addEventListener('click', ()=> {
    hide();
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    window.focus();
  });

  const getLastShown = () => {
    try {
      const stored = sessionStorage.getItem(KEY);
      return stored ? parseInt(stored, 10) : null;
    } catch (err) {
      return null;
    }
  };

  window.addEventListener('load', ()=> {
    const lastShown = getLastShown();
    const now = Date.now();
    if (!lastShown || now - lastShown >= INTERVAL) {
      scheduleShow(600);
    } else {
      scheduleShow(INTERVAL - (now - lastShown));
    }
  });
})();
