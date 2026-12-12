export function initPractice(){
  // Blur Chinese translations for self-testing.
  document.querySelectorAll('[data-blur]').forEach(b=>b.addEventListener('click',()=>{const card=document.getElementById(b.dataset.blur);const hiding=card.classList.toggle('muted-translation');b.textContent=hiding?'顯示中文翻譯':'遮住中文 · 自我練習';}));
  // Toggle full-reading translations.
  let translationsHidden=false;
  document.getElementById('toggleReadingTranslations').addEventListener('click',function(){translationsHidden=!translationsHidden;document.querySelectorAll('.reading-zh').forEach(el=>el.classList.toggle('hidden',translationsHidden));this.textContent=translationsHidden?'顯示所有中文翻譯':'隱藏所有中文翻譯';});
  const area=document.getElementById('draftArea');const status=document.getElementById('draftStatus');try{area.value=localStorage.getItem('korean_152_155_draft')||''}catch(e){}
  document.getElementById('saveDraft').addEventListener('click',()=>{try{localStorage.setItem('korean_152_155_draft',area.value);status.textContent='已儲存在這台裝置 ✓'}catch(e){status.textContent='此瀏覽器無法儲存；請手動複製草稿'}});
  document.getElementById('clearDraft').addEventListener('click',()=>{area.value='';try{localStorage.removeItem('korean_152_155_draft')}catch(e){}status.textContent='草稿已清空'});

  const marketArea=document.getElementById('marketDraft');const marketStatus=document.getElementById('marketDraftStatus');
  if(marketArea){try{marketArea.value=localStorage.getItem('korean_market_draft')||''}catch(e){}
  document.getElementById('saveMarketDraft').addEventListener('click',()=>{try{localStorage.setItem('korean_market_draft',marketArea.value);marketStatus.textContent='已儲存於本機 ✓'}catch(e){marketStatus.textContent='此瀏覽器不支援儲存，請複製草稿'}});
  document.getElementById('clearMarketDraft').addEventListener('click',()=>{marketArea.value='';try{localStorage.removeItem('korean_market_draft')}catch(e){}marketStatus.textContent='已清空'});}
  const toggle170=document.getElementById('toggleReading170');if(toggle170){let hidden170=false;toggle170.addEventListener('click',()=>{hidden170=!hidden170;document.querySelectorAll('#view-170 .reading-zh').forEach(el=>el.classList.toggle('hidden',hidden170));toggle170.textContent=hidden170?'顯示 P.170 中文':'隱藏 P.170 中文'});}
}
