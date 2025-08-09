import { getNews } from './api.js';

const contentWrapper = document.getElementById('contentWrapper');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Initial load: top headlines
loadNews();

searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (query) {
    loadNews(query);
  } else {
    loadNews(); // load default headlines
  }
});

async function loadNews(query = '') {
  try {
    const { articles = [] } = await getNews(query);
    renderNews(articles);
  } catch (e) {
    console.error(e);
  }
}

function renderNews(newsData) {
  contentWrapper.innerHTML = ''; // clear previous
  const cards = newsData.map(news => {
    const img = news.urlToImage || 'fallback.jpg';
    const date = news.publishedAt ? new Date(news.publishedAt).toLocaleDateString() : '';
    const title = news.title || 'Untitled';
    const desc = news.description || '';
    const url = news.url || '#';

    return `
      <div class="card">
        <div class="card-image-wrapper">
          <img src="${img}" alt="News Image">
        </div>
        <div class="card-content">
          <span class="card-date">${date}</span>
          <h2 class="card-title">
            <a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>
          </h2>
          <div class="card-description">${desc}</div>
        </div>
      </div>
    `;
  }).join('');

  contentWrapper.insertAdjacentHTML('beforeend', cards);
}
