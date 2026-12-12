export function initAccess(loadSite){
  const passwordDigest='38d424171d1562fe800447ec58de867e51b316f4b7a9188b9fe97f09a11d23c5';
  const storageKey='jaebong-access';
  const gate=document.getElementById('accessGate');
  const form=document.getElementById('accessForm');
  const password=document.getElementById('accessPassword');
  const error=document.getElementById('accessError');
  const submit=document.getElementById('accessSubmit');
  const site=document.getElementById('studySite');

  async function unlock(){
    await loadSite();
    gate.hidden=true;
    site.hidden=false;
    window.dispatchEvent(new Event('hashchange'));
  }

  function showLoadError(){
    error.textContent='載入網站失敗，請重新整理後再試一次。';
    error.hidden=false;
  }

  let remembered=false;
  try{
    remembered=sessionStorage.getItem(storageKey)===passwordDigest;
  }catch{}

  if(remembered){
    unlock().catch(showLoadError).finally(()=>{submit.disabled=false});
  }else{
    submit.disabled=false;
  }
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    submit.disabled=true;
    error.hidden=true;
    try{
      const bytes=new TextEncoder().encode(password.value);
      const digest=await crypto.subtle.digest('SHA-256',bytes);
      const hex=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
      if(hex===passwordDigest){
        try{
          await unlock();
        }catch{
          showLoadError();
          return;
        }
        try{sessionStorage.setItem(storageKey,passwordDigest)}catch(error){}
        form.reset();
        const heading=site.querySelector('.view.active h1');
        if(heading){
          heading.tabIndex=-1;
          heading.focus({preventScroll:true});
        }
        return;
      }
      error.textContent='密碼不正確，請再試一次。';
      password.select();
    }catch{
      error.textContent='無法驗證密碼，請使用 HTTPS 網址開啟網站。';
    }finally{
      error.hidden=gate.hidden;
      submit.disabled=false;
    }
  });
}
