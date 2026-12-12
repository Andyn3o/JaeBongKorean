import { initAccess } from './access.js';
import { initNavigation } from './navigation.js';
import { initPractice } from './practice.js';
import { initVocabulary } from './vocabulary.js';

const pages = [
  'home',
  'grammar-152',
  'grammar-153',
  'reading-154',
  'speaking-155',
  'grammar-169',
  'reading-170',
  'speaking-171',
  'vocabulary',
  'sources',
];

async function readHtml(path) {
  const response = await fetch(new URL(path, import.meta.url));
  if (!response.ok) throw new Error(`Could not load ${path}: ${response.status}`);
  return response.text();
}

async function loadSite() {
  const [navigation, ...sections] = await Promise.all([
    readHtml('../partials/navigation.html'),
    ...pages.map(page => readHtml(`../pages/${page}.html`)),
  ]);

  document.getElementById('navigationSlot').outerHTML = navigation;
  document.getElementById('pageSlot').innerHTML = sections.join('\n');
  initNavigation();
  initPractice();
  initVocabulary();
}

initAccess(loadSite);
