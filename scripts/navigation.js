export function initNavigation(){
  const views=[...document.querySelectorAll('.view')];
  const navButtons=[...document.querySelectorAll('.navbtn')];
  function go(page){
    if(!document.getElementById('view-'+page)) page='home';
    const combinedGrammar=page==='152'||page==='153';
    const activeNavPage=combinedGrammar?'152':page;
    views.forEach(view=>{
      const visible=view.id==='view-'+page||(combinedGrammar&&['view-152','view-153'].includes(view.id));
      view.classList.toggle('active',visible);
    });
    navButtons.forEach(button=>{
      const active=button.dataset.page===activeNavPage;
      button.classList.toggle('active',active);
      button.setAttribute('aria-current',active?'page':'false');
      const group=button.closest('.nav-group');
      if(active&&group) group.open=true;
    });
    if(page==='153') document.getElementById('view-153').scrollIntoView();
    else window.scrollTo({top:0,behavior:'instant'});
    try{history.replaceState(null,'','#'+page)}catch{}
  }
  const navToggle=document.querySelector('.nav-toggle');
  function setNavExpanded(expanded){
    navToggle.setAttribute('aria-expanded',String(expanded));
  }
  navToggle.addEventListener('click',()=>{
    setNavExpanded(navToggle.getAttribute('aria-expanded')==='false');
  });
  document.querySelector('.sidebar').addEventListener('keydown',event=>{
    if(event.key==='Escape' && navToggle.offsetWidth && navToggle.getAttribute('aria-expanded')==='true'){
      setNavExpanded(false);
      navToggle.focus();
    }
  });
  navButtons.forEach(button=>button.addEventListener('click',()=>{
    go(button.dataset.page);
    if(navToggle.offsetWidth){
      setNavExpanded(false);
      const heading=document.querySelector('#view-'+button.dataset.page+' h1');
      if(heading){
        heading.tabIndex=-1;
        heading.focus({preventScroll:true});
      }
    }
  }));
  document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.goto)));
  window.addEventListener('hashchange',()=>go(location.hash.replace('#','')||'home'));
}
