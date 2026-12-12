export function initVocabulary() {
  const input = document.getElementById('wordSearch');
  const chips = [...document.querySelectorAll('#wordFilters .chip')];
  const rows = [...document.querySelectorAll('#vocabTable tbody tr')];
  const stat = document.getElementById('wordStat');
  const empty = document.getElementById('noResults');
  let currentFilter = 'all';
  let translationsHidden = false;

  document.getElementById('vocabCountHome').textContent = rows.length;

  function renderWords() {
    const search = input.value.trim().toLowerCase();
    let shown = 0;
    for (const row of rows) {
      const { korean, zh, pos, page } = row.dataset;
      const matchesFilter = currentFilter === 'all' || currentFilter === page || currentFilter === pos;
      const matchesSearch = korean.toLowerCase().includes(search) || zh.toLowerCase().includes(search);
      row.hidden = !(matchesFilter && matchesSearch);
      if (!row.hidden) shown++;
    }
    stat.textContent = `顯示 ${shown} / ${rows.length} 個詞彙`;
    empty.style.display = shown ? 'none' : 'block';
  }

  input.addEventListener('input', renderWords);
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      currentFilter = chip.dataset.filter;
      for (const option of chips) option.classList.toggle('active', option === chip);
      renderWords();
    });
  }

  document.getElementById('toggleWordTranslations').addEventListener('click', function () {
    translationsHidden = !translationsHidden;
    document.querySelectorAll('#vocabTable .translation-cell').forEach(cell => {
      cell.style.filter = translationsHidden ? 'blur(5px)' : 'none';
      cell.style.userSelect = translationsHidden ? 'none' : 'auto';
    });
    this.textContent = translationsHidden ? '顯示中文' : '遮住中文 · 自測';
  });

  document.getElementById('copyWords').addEventListener('click', async function () {
    const text = rows.map(({ dataset: { korean, zh, pos, page } }) =>
      [korean, zh, pos, `P.${page}`].join('\t')
    ).join('\n');
    let copied;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      const field = document.createElement('textarea');
      field.value = text;
      document.body.appendChild(field);
      field.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        field.remove();
      }
    }
    this.textContent = copied ? '已複製 ✓' : '複製失敗';
    setTimeout(() => { this.textContent = '複製單字表'; }, 1500);
  });

  renderWords();
}
