const API_KEY = "ffe8d2ce1c1f4ade9675393c04b26520";
const BASE_URL = "https://newsapi.org/v2";

export async function getNews(query = '') {
  const url = query
    ? `${BASE_URL}/everything?q=${encodeURIComponent(query)}&apiKey=${API_KEY}`
    : `${BASE_URL}/top-headlines?country=us&apiKey=${API_KEY}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data;
}


