import axios from 'axios';

const mapNewsApiArticles = (articles) => articles.map(a => ({
  title: a.title,
  description: a.description,
  url: a.url,
  imageUrl: a.urlToImage,
  source: a.source?.name,
  publishedAt: a.publishedAt
}));

const mapNyTimesArticles = (results) => results.map(r => ({
  title: r.title || r.headline?.main,
  description: r.abstract,
  url: r.url || (r.web_url ?? ''),
  imageUrl: r.multimedia?.length ? `https://www.nytimes.com/${r.multimedia[0].url}` : '',
  source: 'NYTimes',
  publishedAt: r.published_date || r.pub_date
}));

export const getNews = async (req, res) => {
  try {
    const { category = 'general', search = '' } = req.query;
    const provider = process.env.NEWS_PROVIDER || 'newsapi'; // 'newsapi' | 'nytimes'

    if (provider === 'nytimes') {
      if (!process.env.NYTIMES_API_KEY) {
        // Fallback sample when no key provided
        return res.json({ articles: [
          { title: 'Sample NYTimes Article', description: 'Demo content', url: '#', imageUrl: '', source: 'NYTimes', publishedAt: new Date().toISOString() },
        ]});
      }
      const url = `https://api.nytimes.com/svc/search/v2/articlesearch.json?q=${encodeURIComponent(search || category)}&api-key=${process.env.NYTIMES_API_KEY}`;
      const { data } = await axios.get(url);
      const items = mapNyTimesArticles(data.response?.docs || []);
      return res.json({ articles: items });
    } else {
      if (!process.env.NEWSAPI_KEY) {
        // Fallback sample when no key provided
        return res.json({ articles: [
          { title: 'Sample NewsAPI Headline', description: 'Demo content', url: '#', imageUrl: '', source: 'Demo', publishedAt: new Date().toISOString() },
        ]});
      }
      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${encodeURIComponent(category)}${search ? `&q=${encodeURIComponent(search)}` : ''}`;
      const { data } = await axios.get(url, {
        headers: { 'X-Api-Key': process.env.NEWSAPI_KEY }
      });
      const items = mapNewsApiArticles(data.articles || []);
      return res.json({ articles: items });
    }
  } catch (e) {
    console.error(e.response?.data || e.message);
    res.status(500).json({ message: 'Failed to fetch news' });
  }
};
