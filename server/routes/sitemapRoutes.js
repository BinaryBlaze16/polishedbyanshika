const express = require('express');
const Product = require('../models/Product');
const Category = require('../models/Category');

const router = express.Router();

const BASE_URL = 'https://polishedbyanshika.in';

const STATIC_PAGES = [
  { loc: '/', changefreq: 'weekly', priority: '1.0' },
  { loc: '/shop', changefreq: 'daily', priority: '0.9' },
  { loc: '/custom-order', changefreq: 'monthly', priority: '0.8' },
  { loc: '/faq', changefreq: 'monthly', priority: '0.7' },
  { loc: '/shipping-policy', changefreq: 'yearly', priority: '0.5' },
  { loc: '/return-policy', changefreq: 'yearly', priority: '0.5' },
  { loc: '/privacy-policy', changefreq: 'yearly', priority: '0.4' },
  { loc: '/terms', changefreq: 'yearly', priority: '0.4' },
];

const COLLECTION_PAGES = [
  { loc: '/shop/bridal', changefreq: 'weekly', priority: '0.85' },
  { loc: '/shop/almond', changefreq: 'weekly', priority: '0.85' },
  { loc: '/shop/coffin-y2k', changefreq: 'weekly', priority: '0.85' },
  { loc: '/shop/minimalist', changefreq: 'weekly', priority: '0.85' },
];

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const formatDate = (date) => {
  if (!date) return new Date().toISOString().split('T')[0];
  return new Date(date).toISOString().split('T')[0];
};

router.get('/sitemap.xml', async (req, res) => {
  try {
    const [products, categories] = await Promise.all([
      Product.find({ isActive: true }).select('slug updatedAt').sort({ updatedAt: -1 }).lean(),
      Category.find({ isActive: true }).select('slug updatedAt').lean(),
    ]);

    const today = new Date().toISOString().split('T')[0];
    const seenLocs = new Set();
    const urlEntries = [];

    const addUrl = ({ loc, lastmod, changefreq, priority }) => {
      const fullLoc = `${BASE_URL}${loc}`;
      if (seenLocs.has(fullLoc)) return;
      seenLocs.add(fullLoc);
      urlEntries.push(
        `  <url>\n` +
          `    <loc>${escapeXml(fullLoc)}</loc>\n` +
          (lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : '') +
          (changefreq ? `    <changefreq>${changefreq}</changefreq>\n` : '') +
          (priority ? `    <priority>${priority}</priority>\n` : '') +
          `  </url>`
      );
    };

    STATIC_PAGES.forEach((page) => addUrl({ ...page, lastmod: today }));
    COLLECTION_PAGES.forEach((page) => addUrl({ ...page, lastmod: today }));

    categories.forEach((cat) => {
      if (cat?.slug) {
        addUrl({
          loc: `/shop/${cat.slug}`,
          lastmod: formatDate(cat.updatedAt),
          changefreq: 'weekly',
          priority: '0.8',
        });
      }
    });

    products.forEach((product) => {
      if (product?.slug) {
        addUrl({
          loc: `/product/${product.slug}`,
          lastmod: formatDate(product.updatedAt),
          changefreq: 'weekly',
          priority: '0.8',
        });
      }
    });

    const xml =
      `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      `${urlEntries.join('\n')}\n` +
      `</urlset>\n`;

    res.header('Content-Type', 'application/xml; charset=utf-8');
    res.header('Cache-Control', 'public, max-age=3600');
    return res.status(200).send(xml);
  } catch (error) {
    console.error('❌ Sitemap generation error:', error.message);
    return res.status(500).send('Unable to generate sitemap');
  }
});

module.exports = router;

