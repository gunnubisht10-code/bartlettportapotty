import fs from 'fs';
import path from 'path';

// Service pages data
const services = [
  { slug: 'portable-toilet-rental', name: 'Portable Toilet Rental', desc: 'Professional portable toilet rental services' },
  { slug: 'porta-john-rental', name: 'Porta John Rental', desc: 'Quality porta john rental for any occasion' },
  { slug: 'restroom-trailer-rental', name: 'Restroom Trailer Rental', desc: 'Luxury restroom trailer rentals' },
  { slug: 'construction-site-portable-toilets', name: 'Construction Site Portable Toilets', desc: 'Durable portable toilets for construction sites' },
  { slug: 'event-porta-potty-rental', name: 'Event Porta Potty Rental', desc: 'Clean portable toilets for events' },
  { slug: 'luxury-portable-restrooms', name: 'Luxury Portable Restrooms', desc: 'Upscale portable restroom solutions' },
  { slug: 'temporary-restroom-rental', name: 'Temporary Restroom Rental', desc: 'Temporary restroom solutions' },
  { slug: 'portable-sanitation-services', name: 'Portable Sanitation Services', desc: 'Complete portable sanitation services' },
  { slug: 'outdoor-event-toilet-rental', name: 'Outdoor Event Toilet Rental', desc: 'Outdoor event portable toilets' },
  { slug: 'long-term-porta-potty-rental', name: 'Long-term Porta Potty Rental', desc: 'Long-term rental solutions' },
  { slug: 'short-term-porta-potty-rental', name: 'Short-term Porta Potty Rental', desc: 'Short-term rental options' },
  { slug: 'standard-porta-potty', name: 'Standard Porta Potty', desc: 'Economical standard porta potty units' },
  { slug: 'deluxe-porta-potty', name: 'Deluxe Porta Potty', desc: 'Deluxe porta potties with handwashing' },
  { slug: 'ada-accessible-porta-potty', name: 'ADA Accessible Porta Potty', desc: 'ADA compliant wheelchair accessible units' },
  { slug: 'handwashing-stations', name: 'Handwashing Stations', desc: 'Portable handwashing station rentals' },
  { slug: 'vip-portable-restrooms', name: 'VIP Portable Restrooms', desc: 'VIP portable restroom facilities' },
  { slug: 'wedding-porta-potty-rental', name: 'Wedding Porta Potty Rental', desc: 'Elegant portable restrooms for weddings' },
  { slug: 'festival-porta-potty-rental', name: 'Festival Porta Potty Rental', desc: 'High-capacity festival portable toilets' },
  { slug: 'commercial-porta-potty-rental', name: 'Commercial Porta Potty Rental', desc: 'Commercial grade portable toilets' },
  { slug: 'residential-porta-potty-rental', name: 'Residential Porta Potty Rental', desc: 'Residential portable toilet solutions' },
];

// City pages data
const cities = [
  { slug: 'memphis-tn', name: 'Memphis', state: 'TN', zip: '38103', desc: 'Tennessee\'s second-largest city, known for Beale Street, BBQ, and music heritage' },
  { slug: 'cordova-tn', name: 'Cordova', state: 'TN', zip: '38016', desc: 'Suburban community with excellent schools and family-friendly atmosphere' },
  { slug: 'collierville-tn', name: 'Collierville', state: 'TN', zip: '38017', desc: 'Historic town square and top-rated schools' },
  { slug: 'germantown-tn', name: 'Germantown', state: 'TN', zip: '38138', desc: 'Affluent suburb with beautiful parks and trails' },
  { slug: 'lakeland-tn', name: 'Lakeland', state: 'TN', zip: '38002', desc: 'Small-town charm with modern amenities' },
  { slug: 'millington-tn', name: 'Millington', state: 'TN', zip: '38053', desc: 'Home to the Naval Support Activity Mid-South' },
  { slug: 'arlington-tn', name: 'Arlington', state: 'TN', zip: '38002', desc: 'Growing community with family-oriented values' },
  { slug: 'atoka-tn', name: 'Atoka', state: 'TN', zip: '38004', desc: 'Rural community experiencing steady growth' },
  { slug: 'eads-tn', name: 'Eads', state: 'TN', zip: '38028', desc: 'Unincorporated community in Shelby County' },
  { slug: 'olive-branch-ms', name: 'Olive Branch', state: 'MS', zip: '38654', desc: 'Fast-growing city just south of Memphis' },
  { slug: 'southaven-ms', name: 'Southaven', state: 'MS', zip: '38671', desc: 'Third-largest city in Mississippi' },
  { slug: 'horn-lake-ms', name: 'Horn Lake', state: 'MS', zip: '38637', desc: 'Growing city with affordable housing' },
  { slug: 'hernando-ms', name: 'Hernando', state: 'MS', zip: '38632', desc: 'County seat of DeSoto County' },
  { slug: 'nesbit-ms', name: 'Nesbit', state: 'MS', zip: '38651', desc: 'Small town with big community spirit' },
  { slug: 'walls-ms', name: 'Walls', state: 'MS', zip: '38680', desc: 'Rural town in northern Mississippi' },
  { slug: 'byhalia-ms', name: 'Byhalia', state: 'MS', zip: '38611', desc: 'Historic small town atmosphere' },
  { slug: 'rossville-tn', name: 'Rossville', state: 'TN', zip: '38066', desc: 'Small town in Fayette County' },
  { slug: 'moscow-tn', name: 'Moscow', state: 'TN', zip: '38057', desc: 'Rural community with agricultural roots' },
  { slug: 'somerville-tn', name: 'Somerville', state: 'TN', zip: '38068', desc: 'County seat of Fayette County' },
  { slug: 'oakland-tn', name: 'Oakland', state: 'TN', zip: '38060', desc: 'Growing town in Fayette County' },
  { slug: 'tipton-county-tn', name: 'Tipton County', state: 'TN', zip: '38011', desc: 'Rural county in western Tennessee' },
  { slug: 'fayette-county-tn', name: 'Fayette County', state: 'TN', zip: '38068', desc: 'Agricultural county east of Memphis' },
  { slug: 'shelby-county-tn', name: 'Shelby County', state: 'TN', zip: '38103', desc: 'Most populous county in Tennessee' },
  { slug: 'desoto-county-ms', name: 'DeSoto County', state: 'MS', zip: '38632', desc: 'Fastest growing county in Mississippi' },
  { slug: 'marshall-county-ms', name: 'Marshall County', state: 'MS', zip: '38611', desc: 'County in northern Mississippi' },
  { slug: 'piperton-tn', name: 'Piperton', state: 'TN', zip: '38017', desc: 'Small town in Fayette County' },
  { slug: 'williston-tn', name: 'Williston', state: 'TN', zip: '38076', desc: 'Unincorporated community' },
  { slug: 'brunswick-tn', name: 'Brunswick', state: 'TN', zip: '38014', desc: 'Small rural community' },
  { slug: 'mason-tn', name: 'Mason', state: 'TN', zip: '38049', desc: 'Town in Tipton County' },
  { slug: 'gallaway-tn', name: 'Gallaway', state: 'TN', zip: '38036', desc: 'Small town in Fayette County' },
];

// Generate service pages
services.forEach((service) => {
  const content = `---
import Layout from '../../layouts/Layout.astro';
import Schema from '../../components/Schema.astro';
---

<Layout
  title="${service.name} Bartlett TN | ${service.desc}"
  description="${service.desc} in Bartlett, TN. Professional, clean, and reliable. Call (901) 256-6338 for same-day delivery. Available 24/7."
>
  <Schema type="service" data={{
    name: "${service.name}",
    description: "${service.desc}"
  }} />

  <section class="page-hero">
    <div class="container">
      <h1>${service.name} in Bartlett, TN</h1>
      <p>${service.desc}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2>Professional ${service.name} Services</h2>
      <p>Bryan Rental Works provides top-quality ${service.name.toLowerCase()} throughout Bartlett and surrounding areas. Whether you need units for a construction project, special event, or temporary facility, we deliver clean, well-maintained portable restrooms exactly when you need them.</p>

      <h3>Why Choose Our ${service.name}?</h3>
      <ul>
        <li>Clean, sanitized units delivered promptly</li>
        <li>Competitive pricing with no hidden fees</li>
        <li>24/7 availability for emergencies</li>
        <li>Regular maintenance and servicing</li>
        <li>Flexible rental terms</li>
        <li>Local, family-owned business</li>
      </ul>

      <h3>Common Uses</h3>
      <p>Our ${service.name.toLowerCase()} are perfect for construction sites, outdoor events, weddings, festivals, parks, emergency situations, and any location requiring temporary sanitation facilities.</p>

      <div style="margin-top: 2rem;">
        <a href="/contact" class="btn btn-primary">Request Free Quote</a>
        <a href="tel:+19012566338" class="btn btn-secondary" style="margin-left: 1rem;">Call (901) 256-6338</a>
      </div>
    </div>
  </section>
</Layout>

<style>
  .page-hero {
    background: linear-gradient(135deg, #1e40af 0%, #0891b2 100%);
    color: white;
    padding: 3rem 0;
    text-align: center;
  }
  .page-hero h1 {
    color: white;
    margin-bottom: 0.5rem;
  }
  .page-hero p {
    font-size: 1.25rem;
    opacity: 0.95;
  }
  ul {
    margin: 1rem 0 1rem 2rem;
  }
  li {
    margin-bottom: 0.5rem;
  }
</style>
`;

  const filePath = path.join(process.cwd(), 'src', 'pages', 'services', `${service.slug}.astro`);
  fs.writeFileSync(filePath, content);
  console.log(`Created: ${filePath}`);
});

// Generate city pages
cities.forEach((city) => {
  const content = `---
import Layout from '../../layouts/Layout.astro';
import Schema from '../../components/Schema.astro';
---

<Layout
  title="Porta Potty Rental ${city.name}, ${city.state} | Portable Toilet Rentals"
  description="Professional porta potty rental in ${city.name}, ${city.state}. Same-day delivery, 24/7 service. Call (901) 256-6338 for free quote."
>
  <Schema type="local" data={{
    "areaServed": {
      "@type": "City",
      "name": "${city.name}, ${city.state}"
    }
  }} />

  <section class="page-hero">
    <div class="container">
      <h1>Porta Potty Rental ${city.name}, ${city.state} | Portable Toilet Rentals</h1>
      <p>Professional portable sanitation services in ${city.name}</p>
    </div>
  </section>

  <section class="cta-banner">
    <div class="container text-center">
      <h2>Need a porta potty in ${city.name}, ${city.state} today?</h2>
      <p>We provide fast, reliable portable toilet rentals with same-day delivery available.</p>
      <a href="tel:+19012566338" class="btn btn-primary">Call Now: (901) 256-6338</a>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2>Porta Potty Rental Services in ${city.name}, ${city.state}</h2>
      <p>Bryan Rental Works proudly serves ${city.name} with professional portable toilet rental services. We understand the unique needs of ${city.name} residents and businesses, providing clean, reliable porta potties for construction sites, special events, and outdoor activities.</p>

      <h3>Same-Day Porta Potty Delivery in ${city.name}, ${city.state}</h3>
      <p>Need porta potties quickly? We offer same-day delivery throughout ${city.name} when you call before noon. Our local presence means faster response times and better service for your community.</p>

      <h2>Affordable Porta Potty Rental</h2>
      <p>Quality portable sanitation doesn't have to be expensive. We offer competitive rates on all porta potty rentals in ${city.name}, with transparent pricing and no hidden fees. Whether you need one unit or twenty, we'll create a rental package that fits your budget.</p>

      <h2>Portable Toilet Rental ${city.name} ${city.state}</h2>
      <p>From standard units to luxury restroom trailers, we have the perfect portable toilet solution for your ${city.name} project or event. All units are thoroughly cleaned, sanitized, and inspected before delivery.</p>

      <h2>${city.name}'s #1 Porta Potty Rental Company</h2>
      <p>Local residents and businesses trust Bryan Rental Works for reliable portable sanitation. We combine professional service with genuine community commitment, treating every customer like family.</p>

      <h2>About ${city.name}</h2>
      <p>${city.name} is ${city.desc}. Located in ${city.state}, this community is served by ZIP code ${city.zip} and surrounding areas.</p>

      <p>We're proud to serve ${city.name} with high-quality porta potty rentals for residential projects, commercial construction, municipal events, and everything in between.</p>

      <h2>Services</h2>
      <p>We provide comprehensive portable sanitation services in ${city.name} including:</p>
      <ul>
        <li>Standard porta potty rentals</li>
        <li>Deluxe units with handwashing stations</li>
        <li>ADA-accessible portable toilets</li>
        <li>Luxury restroom trailers</li>
        <li>Construction site packages</li>
        <li>Event porta potty rentals</li>
        <li>Regular maintenance and servicing</li>
      </ul>

      <div style="margin-top: 2rem;">
        <a href="/contact" class="btn btn-primary">Get Free Quote</a>
        <a href="tel:+19012566338" class="btn btn-secondary" style="margin-left: 1rem;">Call (901) 256-6338</a>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <h2>${city.name} Map</h2>
      <div style="margin-top: 1.5rem;">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52000!2d-89.8!3d35.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${city.name}!5e0!3m2!1sen!2sus!4v1234567890" width="100%" height="400" style="border:0; border-radius: 0.75rem;" allowfullscreen="" loading="lazy" title="${city.name} map"></iframe>
      </div>
    </div>
  </section>
</Layout>

<style>
  .page-hero {
    background: linear-gradient(135deg, #1e40af 0%, #0891b2 100%);
    color: white;
    padding: 3rem 0;
    text-align: center;
  }
  .page-hero h1 {
    color: white;
    margin-bottom: 0.5rem;
    font-size: 2rem;
  }
  .page-hero p {
    font-size: 1.125rem;
    opacity: 0.95;
  }
  .cta-banner {
    background: var(--accent);
    color: white;
    padding: 2.5rem 0;
  }
  .cta-banner h2 {
    color: white;
    margin-bottom: 1rem;
  }
  ul {
    margin: 1rem 0 1rem 2rem;
  }
  li {
    margin-bottom: 0.5rem;
  }
</style>
`;

  const filePath = path.join(process.cwd(), 'src', 'pages', 'service-areas', `${city.slug}.astro`);
  fs.writeFileSync(filePath, content);
  console.log(`Created: ${filePath}`);
});

console.log('✅ All pages generated successfully!');
