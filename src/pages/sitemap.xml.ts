export async function GET() {
  const pages = [
    '',
    'about',
    'contact',
    'services',
    'service-areas',
    'local-guide',
    'privacy-policy',
    'terms-conditions',
    'disclaimer',
  ];

  const services = [
    'portable-toilet-rental', 'porta-john-rental', 'restroom-trailer-rental',
    'construction-site-portable-toilets', 'event-porta-potty-rental',
    'luxury-portable-restrooms', 'temporary-restroom-rental',
    'portable-sanitation-services', 'outdoor-event-toilet-rental',
    'long-term-porta-potty-rental', 'short-term-porta-potty-rental',
    'standard-porta-potty', 'deluxe-porta-potty', 'ada-accessible-porta-potty',
    'handwashing-stations', 'vip-portable-restrooms', 'wedding-porta-potty-rental',
    'festival-porta-potty-rental', 'commercial-porta-potty-rental', 'residential-porta-potty-rental',
  ];

  const areas = [
    'memphis-tn', 'cordova-tn', 'collierville-tn', 'germantown-tn', 'lakeland-tn',
    'millington-tn', 'arlington-tn', 'atoka-tn', 'eads-tn', 'olive-branch-ms',
    'southaven-ms', 'horn-lake-ms', 'hernando-ms', 'nesbit-ms', 'walls-ms',
    'byhalia-ms', 'rossville-tn', 'moscow-tn', 'somerville-tn', 'oakland-tn',
    'tipton-county-tn', 'fayette-county-tn', 'shelby-county-tn', 'desoto-county-ms',
    'marshall-county-ms', 'piperton-tn', 'williston-tn', 'brunswick-tn', 'mason-tn', 'gallaway-tn',
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages.map(page => `
  <url>
    <loc>https://bartlettportapotty.com/${page}</loc>
    <changefreq>weekly</changefreq>
    <priority>${page === '' ? '1.0' : '0.8'}</priority>
  </url>`).join('')}
  ${services.map(service => `
  <url>
    <loc>https://bartlettportapotty.com/services/${service}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`).join('')}
  ${areas.map(area => `
  <url>
    <loc>https://bartlettportapotty.com/service-areas/${area}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`).join('')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
