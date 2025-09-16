// server.js
import express from 'express';
import cheerio from 'cheerio';

const app = express();

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0',
      'Accept': 'text/html'
    }
  });
  if (!res.ok) throw new Error('Failed to fetch ' + url);
  return await res.text();
}

app.get('/api/images', async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).json({ error: 'Missing url' });
  try {
    const html = await fetchText(url);
    const $ = cheerio.load(html);
    const imgs = [];
    $('img').each((i, el) => {
      const src = $(el).attr('src');
      if (src && src.startsWith('http')) imgs.push(src);
    });
    res.json({ images: imgs });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/', (req, res) => {
  res.send('<h1>ComicWrapper running!</h1>');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Listening on ' + PORT));
