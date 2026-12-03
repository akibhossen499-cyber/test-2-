'use strict';

const page = (location.pathname.split('/').pop().replace(/\.html$/, '') || 'index');
const main = document.getElementById('main');
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const COMPANY = {
  name: 'Shams Sourcing',
  tagline: 'Sense of Quality',
  phone: '+880 1717-520091',
  phoneRaw: '8801717520091',
  email: 'saiful@shamssourcing.com',
  whatsapp: 'https://wa.me/8801717520091',
  website: 'https://shamssourcing.com',
  locationLabel: 'Dhaka, Bangladesh',
  address: 'House-12, Road-10, Sector-15/C-1, Diabari, Uttara (Beside of Metro North Station, Metro Pillar No. 39), Dhaka, Uttara 1230, Bangladesh',
  mapQuery: 'House-12, Road-10, Sector-15/C-1, Diabari, Uttara, Dhaka 1230, Bangladesh'
};

const CEO_MESSAGE = [
  'At Shams Sourcing, we believe that enduring business relationships are built on quality, trust and transparency.',
  'Our mission is to connect global brands with the strong sourcing and manufacturing capabilities of Bangladesh through dependable service, responsible production and clear communication at every stage.',
  'With a dedicated team, our own manufacturing capability and an experienced partner network, we focus on delivering consistent quality, competitive pricing and timely execution for every order.',
  'We value long-term partnerships over short-term transactions, and we remain committed to ethical business practices, continuous improvement and customer satisfaction. We look forward to being your trusted apparel sourcing and manufacturing partner.'
];

const PROFILE_PARAGRAPHS = [
  'Shams Sourcing is a reliable apparel sourcing and manufacturing partner based in Bangladesh, connecting global brands with high-quality, ethically produced garments.',
  'Leveraging Bangladesh’s strong textile and garment ecosystem, we provide end-to-end sourcing solutions tailored to our clients’ needs.',
  'Our expertise covers knitwear, woven garments, sweaters, denim, home textiles, fashion accessories and lingerie. We work closely with compliant and audited manufacturing partners to ensure consistent quality, competitive pricing and responsible production.',
  'From product development and accurate costing to quality assurance and shipment coordination, our experienced sourcing and merchandising team manages every stage with precision. At Shams Sourcing, we believe in efficiency, transparency and long-term partnerships, enabling our clients to source from Bangladesh with confidence.'
];

const WHY_CHOOSE = [
  'Fully integrated sourcing solutions under one roof',
  'Technically skilled and experienced sourcing & merchandising team',
  'Strong network of compliant and audited factories',
  'Expertise in product development, costing, order execution, QC and logistics',
  'Focus on brand safety, ethical standards and sustainability',
  'Decades of combined industry experience within management',
  'Commitment to long-term partnerships, not short-term transactions'
];

const OUR_STRENGTHS = [
  'One Stop Service',
  'Competitive Price',
  'Quality Assurance',
  'Two Decades of Industry Experience within Management',
  'On-Time Shipment',
  'Design Support',
  'Safe & Compliant Manufacturing',
  'Strong Product Technologists (R&D & QC)',
  'In-house Laboratory Facilities at Manufacturing Partners',
  'World-Renowned Machinery Used by Manufacturing Partners',
  'Green & Transparent Production Process'
];

const COMPLIANCE_ITEMS = [
  'Accord', 'Sedex', 'Better Work', 'Alliance', 'CE', 'BSCI', 'GOTS', 'Organic Content Standard', 'WRAP', 'ISO 9001:2015', 'BCI', 'FDA', 'SMETA'
];

const ST = {
  established: '2022',
  ceo: 'Sayed Saiful Haque',
  intro: 'Shams Textile is the sister concern of Shams Sourcing, focused on fabrics manufacturing and supply for export-oriented garments factories.',
  welcome: 'High-quality textile manufacturing and export, backed by modern machinery, experienced professionals and a strong focus on customer satisfaction.',
  mission: 'To become a globally trusted name in textiles by producing eco-friendly, innovative and superior-quality fabrics tailored to customer needs.',
  vision: 'To lead the South Asian textile industry through sustainable practices, technological advancement and a strong sense of corporate responsibility.',
  products: ['100% Cotton Sheeting', 'Twill', 'Voile & Poplin', 'Y/D & Printed', 'Herringbone', 'T/C & Polyester', 'T/R Cotton', 'AOP Printed'],
  certifications: ['Trade License', 'IRC (Import Registration Certificate)', 'ERC (Export Registration Certificate)', 'EAB (Export Association of Bangladesh)', 'TIN (Tax Identification Number)', 'BIN (Business Identification Number)', 'Chamber of Commerce Membership: NCCI'],
  payments: ['Local BTB', 'Letter of Credit', 'RTGS'],
  process: 'Though Shams Textile does not have its own dyeing mill, it dyes and prints fabrics through OEKO-TEX certified dyeing mills on a subcontract basis.',
  why: ['Strong commitment to quality and innovation', 'Fast turnaround time and reliable delivery', 'Transparent communication and custom solutions', 'Ethical manufacturing and sustainability focus'],
  capacityText: 'Shams Textile is a fabric specialist with advanced machinery including 05 shuttle looms and 25 rapier looms. It produces approximately 200,000 to 250,000 yards of fabric monthly.',
  stats: [
    ['200,000–250,000', 'Yards monthly production capacity'],
    ['05', 'Shuttle loom machines'],
    ['25', 'Rapier loom machines']
  ],
  strategic: 'At Shams Textile, our strategic direction is rooted in innovation, sustainability and global expansion. We continue strengthening operational capabilities, embracing technology and growing through trusted partnerships.',
  outlook: 'Looking ahead, Shams Textile aims to become a globally recognized textile leader through eco-friendly manufacturing, employee development and client-focused service while upholding quality and trust.',
  clients: [
    ['SRG', 'Fardar Fashion Ltd.; Apparel Village Ltd.; Refat Garments Ltd.; Vision Composite Knit Ltd.'],
    ['Beginning', 'Global Attire Ltd.; Fashion Flow Apparels Ltd.; SGWICUS (BD) Ltd., Dhaka EPZ'],
    ['GEORGE', 'SP Garments Ltd.'],
    ['Styllent Global', 'Azmat Apparels Limited; Hamid Tex Fashion Limited; Z-3 Composite Knitwear Ltd.'],
    ['SPORTS MASTER', 'Vision Composite Knit Ltd.'],
    ['BOYS SCOUT', 'GALPEX LIMITED'],
    ['B-Style', 'EXCOM Fashion LTD.'],
    ['Zara', 'Vertex RMG Division']
  ],
  office: 'Road-10, House-12, Sector-15/C-1, Diabari, Uttara (Beside of Metro North Station, Metro Pillar No. 39), Dhaka, Uttara 1230.',
  factory: 'Madhabdi, Narsingdi District, Dhaka Division, Bangladesh',
  email: 'shamstextile30@gmail.com',
  phone: '+880 1717-520091',
  website: 'https://shamstextile30.com/'
};

const PAGES = [
  ['Home', 'index'],
  ['About Us', 'about', [
    ['Company Profile', 'company-profile'],
    ['CEO Message', 'ceo-message'],
    ['Mission & Vision', 'mission-vision'],
    ['Why Choose Us', 'why-choose-us']
  ]],
  ['Products', 'products'],
  ['Gallery', 'gallery', [
    ['Product Gallery', 'product-gallery'],
    ['Factory', 'factory'],
    ['Machinery', 'machinery']
  ]],
  ['Sister Concern', 'sister-concern', [
    ['Shams Textile', 'shams-textile']
  ]],
  ['Contact', 'contact']
];

function qs(name){return new URLSearchParams(location.search).get(name)}
function capitalize(text){return text.replace(/\b\w/g, m => m.toUpperCase())}
function pageTitle(title){document.title = `${title} | ${COMPANY.name}`}
function link(text, href, cls='btn'){return `<a class="${cls}" href="${href}">${text}</a>`}
function section(html, cls=''){return `<section class="${cls}"><div class="wrap">${html}</div></section>`}
function banner(title, parent=''){
  const trail = parent ? `${parent} / ` : '';
  return `<div class="banner"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / ${trail}${title}</div><h1>${title}</h1></div></div>`;
}
function paragraphs(arr){return arr.map(p => `<p>${p}</p>`).join('')}

function renderTopBar(){
  const topWrap = document.querySelector('.top .wrap');
  if(!topWrap) return;
  const icons = {
    facebook: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.9.3-1.5 1.6-1.5H16V5.1c-.5-.1-1.3-.1-2.2-.1-2.2 0-3.8 1.3-3.8 3.8V11H7.5v3H10v7h3.5z" fill="currentColor"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zm0 1.8A2.7 2.7 0 0 0 4.8 7.5v9a2.7 2.7 0 0 0 2.7 2.7h9a2.7 2.7 0 0 0 2.7-2.7v-9a2.7 2.7 0 0 0-2.7-2.7h-9zm9.45 1.35a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8z" fill="currentColor"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 8.2a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM4.8 9.8h3.1V19H4.8V9.8zm5.1 0h3v1.3h.1c.4-.8 1.5-1.6 3.1-1.6 3.3 0 3.9 2.1 3.9 4.9V19h-3.1v-4c0-1 0-2.4-1.5-2.4s-1.7 1.1-1.7 2.3V19h-3.1V9.8z" fill="currentColor"/></svg>`
  };
  topWrap.innerHTML = `
    <div class="top-info-bar">
      <span class="info-chip info-location">${COMPANY.locationLabel}</span>
      <a class="info-chip info-mail" href="mailto:${COMPANY.email}">${COMPANY.email}</a>
      <a class="info-chip info-phone" href="tel:+${COMPANY.phoneRaw}">${COMPANY.phone}</a>
    </div>
    <div class="top-socials" aria-label="Social media">
      <span class="social-pill fb" role="img" aria-label="Facebook" title="Facebook">${icons.facebook}</span>
      <span class="social-pill ig" role="img" aria-label="Instagram" title="Instagram">${icons.instagram}</span>
      <span class="social-pill li" role="img" aria-label="LinkedIn" title="LinkedIn">${icons.linkedin}</span>
    </div>`;
}
function renderNav(){
  const nav = document.getElementById('navigation');
  if(!nav) return;
  nav.innerHTML = PAGES.map(([label, slug, subs]) => {
    const active = page === slug || (subs && subs.some(([, s]) => s === page));
    if (!subs) return `<div class="nav-item ${active ? 'active' : ''}"><a href="${slug}.html">${label}</a></div>`;
    return `<div class="nav-item ${active ? 'active' : ''}"><a href="${slug}.html">${label}</a><div class="drop">${subs.map(([sLabel, sSlug]) => `<a href="${sSlug}.html">${sLabel}</a>`).join('')}</div></div>`;
  }).join('');

  const btn = document.querySelector('.menu');
  if(btn){
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }
}

const uniqueCategories = [...new Set(PRODUCTS.map(p => p.category))];
function categoryId(cat){return cat.toLowerCase().replace(/[^a-z0-9]+/g,'-')}
function findCategoryIndex(cat){return PRODUCTS.findIndex(p => p.category === cat)}
function productCard(product, idx, opts={}){
  const actionLink = opts.gallery ? '' : `<a href="contact.html?category=${encodeURIComponent(product.category)}#quote">Inquire</a>`;
  return `<article class="product-card"><button type="button" data-image="${idx}" aria-label="View ${product.category} reference image"><img loading="lazy" src="${product.src}" alt="${product.category} reference"></button><div class="label"><span>${capitalize(product.category)}</span>${actionLink}</div></article>`;
}

function filters(current='All', base='products.html'){
  return `<div class="filters">${['All', ...uniqueCategories.map(capitalize)].map(cat => {
    const raw = cat === 'All' ? '' : uniqueCategories.find(c => capitalize(c) === cat);
    const href = raw ? `${base}?category=${encodeURIComponent(raw)}` : base;
    return `<a class="filter-chip ${current===cat?'active':''}" href="${href}">${cat}</a>`;
  }).join('')}</div>`;
}

function productGroups(selected=''){
  const cats = selected ? [selected] : uniqueCategories;
  return cats.map(cat => {
    const items = PRODUCTS.map((p, i) => [p, i]).filter(([p]) => p.category === cat);
    return `<div id="${categoryId(cat)}" class="product-group"><h2 class="category-title">${capitalize(cat)}</h2><div class="grid">${items.map(([p, i]) => productCard(p, i)).join('')}</div></div>`;
  }).join('');
}

function galleryGrid(categories=uniqueCategories){
  return categories.map(cat => {
    const items = PRODUCTS.map((p, i) => [p, i]).filter(([p]) => p.category === cat);
    return `<div class="gallery-group"><div class="gallery-head"><h2 class="category-title">${capitalize(cat)}</h2><a class="text-link" href="products.html?category=${encodeURIComponent(cat)}">View in products</a></div><div class="grid">${items.map(([p, i]) => productCard(p, i, {gallery:true})).join('')}</div></div>`;
  }).join('');
}

function homePage(){
  pageTitle('Home');
  const homeCats = ['Woven shirts', 'Polo shirts', 'Denim jeans', 'Jackets & outerwear'].filter(c => uniqueCategories.includes(c));
  return `
    <div class="hero"><div class="wrap hero-layout"><div class="hero-copy"><span class="eyebrow">Global apparel sourcing & manufacturing</span><h1>Connecting global brands with <em>quality apparel.</em></h1><p>Reliable sourcing, responsible manufacturing and end-to-end apparel solutions from Bangladesh, presented with a premium international standard.</p><div class="actions">${link('Explore Our Products', 'products.html')}${link('Request a Quote', 'contact.html#quote', 'btn outline')}</div><div class="hero-points"><span>European-quality presentation</span><span>Responsible sourcing</span><span>Own manufacturing capability</span></div></div><div class="hero-spacer"></div></div></div>
    ${section(`<div class="trust-grid"><div><strong>Quality</strong><span>Consistent product and sourcing standards</span></div><div><strong>Trust</strong><span>Clear communication and reliable execution</span></div><div><strong>Transparency</strong><span>Long-term partnership focused approach</span></div></div>`, 'trust-section')}
    ${section(`<div class="split split-tight"><div><img src="assets/factory-reference.webp" alt="Manufacturing reference"></div><div><span class="eyebrow">About ${COMPANY.name}</span><h2>Your trusted sourcing & manufacturing partner</h2>${paragraphs(PROFILE_PARAGRAPHS.slice(0,2))}<div class="stat-row"><div class="stat-box"><strong>Own Factory</strong><span>Garments manufacturing capability</span></div><div class="stat-box"><strong>Global Focus</strong><span>Serving brands and retail partners</span></div></div>${link('Read Company Profile', 'company-profile.html', 'btn outline')}</div></div>`)}
    ${section(`<div class="section-head"><div><span class="eyebrow">Product showcase</span><h2>Our product portfolio</h2><p>All categories from the company profile are organized under a clear and corporate presentation.</p></div>${link('View all products', 'products.html', 'btn outline')}</div><div class="grid">${homeCats.map(cat => {const idx=findCategoryIndex(cat); return idx>=0 ? productCard(PRODUCTS[idx], idx) : ''}).join('')}</div>`, 'paper')}
    ${section(`<div class="section-head"><div><span class="eyebrow">Why choose us</span><h2>Built for dependable sourcing partnerships</h2></div>${link('View all strengths', 'why-choose-us.html', 'btn outline')}</div><div class="icon-features">${[
      ['Competitive Pricing','Value-focused sourcing with quality in mind'],
      ['Consistent Quality','Structured QA and responsible production'],
      ['Flexible Sourcing','From development to shipment coordination'],
      ['Experienced Team','Skilled merchandising and sourcing support']
    ].map(([h,p]) => `<article class="icon-feature"><span class="feature-icon">✦</span><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>`)}
    ${section(`<div class="split split-tight"><div><img src="assets/textile-reference.webp" alt="Textile production reference"></div><div><span class="eyebrow">Sister concern</span><h2>Shams Textile</h2><p>${ST.intro}</p><div class="stats-inline">${ST.stats.map(([n,t])=>`<div><strong>${n}</strong><small>${t}</small></div>`).join('')}</div>${link('Explore Shams Textile', 'shams-textile.html')}</div></div>`, 'paper')}
    ${section(`<div class="section-head"><div><span class="eyebrow">Gallery preview</span><h2>Product gallery</h2></div>${link('View gallery', 'product-gallery.html', 'btn outline')}</div><div class="grid">${[0,24,64,118].map(i => productCard(PRODUCTS[i], i, {gallery:true})).join('')}</div>`)}
    ${section(`<div class="cta-card"><div><span class="eyebrow">Business inquiry</span><h2>Let’s build your next collection together.</h2><p>Connect with ${COMPANY.name} for sourcing, development and manufacturing inquiries.</p></div><div class="cta-actions">${link('Request a Quote', 'contact.html#quote')}${link('Chat on WhatsApp', COMPANY.whatsapp, 'btn outline')}</div></div>`, 'dark cta-section')}`;
}

function aboutPage(){
  pageTitle('About Us');
  return banner('About Us') + section(`<div class="prose"><h2>About ${COMPANY.name}</h2>${paragraphs(PROFILE_PARAGRAPHS.slice(0,2))}</div><div class="links">${[
    ['Company Profile','company-profile','Company introduction, strengths and sourcing capabilities.'],
    ['CEO Message','ceo-message','A leadership note introducing the company direction.'],
    ['Mission & Vision','mission-vision','The company’s purpose, goals and direction.'],
    ['Why Choose Us','why-choose-us','Key strengths and manufacturing-partner value proposition.']
  ].map(([h,u,p])=>`<a class="link-card" href="${u}.html"><h3>${h}</h3><p>${p}</p></a>`).join('')}</div>`) + ctaBlock();
}

function companyProfilePage(){
  pageTitle('Company Profile');
  return banner('Company Profile','About Us') + section(`<div class="split"><div><span class="eyebrow">Company introduction</span><h2>${COMPANY.name}</h2>${paragraphs(PROFILE_PARAGRAPHS)}<p>The company also has its own garments manufacturing facility.</p><div class="pill-list">${['Apparel Sourcing','Product Development','Fabric, Trims & Accessories Sourcing','Costing','Merchandising','Manufacturing Coordination','Quality Assurance','Shipment Coordination'].map(x=>`<span>${x}</span>`).join('')}</div></div><div><img src="assets/factory-reference.webp" alt="Apparel manufacturing reference"><p class="caption">Reference imagery based on the supplied company profile.</p></div></div>`) + ctaBlock();
}

function ceoMessagePage(){
  pageTitle('CEO Message');
  return banner('CEO Message','About Us') + section(`<div class="split ceo-split"><div><img class="ceo-photo" src="assets/ceo.webp" alt="Sayed Saiful Haque"></div><div><span class="eyebrow">Leadership</span><h2>Message from the CEO</h2>${paragraphs(CEO_MESSAGE)}<div class="signature-block"><h3>Sayed Saiful Haque</h3><p>CEO, ${COMPANY.name}</p></div></div></div>`) + ctaBlock();
}

function missionVisionPage(){
  pageTitle('Mission & Vision');
  return banner('Mission & Vision','About Us') + section(`<div class="mv-grid"><article class="mv-card"><span class="eyebrow">Our Mission</span><h2>Exceed expectations through quality sourcing</h2><p>At Shams Sourcing, our mission is to provide exceptional sourcing solutions that consistently exceed our customers’ expectations.</p><p>We are dedicated to upholding the highest standards of quality, compliance and ethical practices while sourcing fabrics, trims and accessories.</p><p>By leveraging our extensive supplier network and industry expertise, we ensure timely, cost-effective and reliable procurement.</p></article><article class="mv-card"><span class="eyebrow">Our Vision</span><h2>To be a trusted sourcing organization</h2><p>Shams Sourcing strives to be the most trusted and sought-after sourcing organization through ethical, law-abiding, sustainable and fully transparent processes.</p><p>We believe in empowering and respecting our employees, customers, suppliers and partners in order to achieve excellence in every endeavor.</p><p>We aim to be your ultimate sourcing partner, delivering reliability and confidence at every step.</p></article></div>`) + ctaBlock();
}

function whyChoosePage(){
  pageTitle('Why Choose Us');
  return banner('Why Choose Us','About Us') + section(`<span class="eyebrow">Core strengths</span><h2>A partner you can rely on</h2><div class="links">${WHY_CHOOSE.map(item=>`<div class="link-card"><p>${item}</p></div>`).join('')}</div><h2 style="margin-top:48px">Our strengths</h2><div class="pill-list">${OUR_STRENGTHS.map(x=>`<span>${x}</span>`).join('')}</div><div id="compliance" class="prose" style="margin-top:48px"><span class="eyebrow">Manufacturing partner compliance</span><h2>Compliance & standards reference</h2><p>The supplied company profile references the following manufacturing-partner certifications, audits and compliance programs. These are shown as profile-listed references and should be used only with approval and validity confirmation.</p><div class="pill-list">${COMPLIANCE_ITEMS.map(x=>`<span>${x}</span>`).join('')}</div></div>`) + ctaBlock();
}

function productsPage(){
  const selected = qs('category') || '';
  pageTitle('Products');
  return banner('Products') + section(`<div class="prose"><h2>Complete product range</h2><p>All product categories from the supplied profile are collected here in a structured and corporate presentation. No extra product category has been added.</p></div>${filters(selected?capitalize(selected):'All')}${productGroups(selected)}`) + ctaBlock();
}

function galleryPage(){
  pageTitle('Gallery');
  return banner('Gallery') + section(`<div class="links">${[
    ['Product Gallery','product-gallery','Browse the product collection arranged category-wise.'],
    ['Factory','factory','Reserved for future factory images.'],
    ['Machinery','machinery','Reserved for future machinery visuals.']
  ].map(([h,u,p])=>`<a class="link-card" href="${u}.html"><h3>${h}</h3><p>${p}</p></a>`).join('')}</div>`);
}

function productGalleryPage(){
  const selected = qs('category') || '';
  const cats = selected ? [selected] : uniqueCategories;
  pageTitle('Product Gallery');
  return banner('Product Gallery','Gallery') + section(`${filters(selected?capitalize(selected):'All', 'product-gallery.html')}${galleryGrid(cats)}`) + ctaBlock();
}

function emptyReservedPage(title, parent){
  pageTitle(title);
  return banner(title,parent) + `<section class="reserved-page"></section>`;
}

function sisterConcernPage(){
  pageTitle('Sister Concern');
  return banner('Sister Concern') + section(`<div class="split split-tight"><div class="logo-card"><img class="textile-page-logo" src="assets/textile-logo.webp" alt="Shams Textile logo"></div><div><span class="eyebrow">Sister concern</span><h2>Shams Textile</h2><p>${ST.intro}</p><p>${ST.welcome}</p>${link('View Shams Textile profile', 'shams-textile.html')}</div></div>`);
}

function shamsTextilePage(){
  pageTitle('Shams Textile');
  return banner('Shams Textile','Sister Concern') + section(`
    <div class="textile-hero-box">
      <div class="textile-hero-copy"><span class="eyebrow">Sister concern profile</span><h2>Fabrics manufacturing & supply for export-oriented garments factories</h2><p>${ST.intro}</p><p>${ST.welcome}</p><div class="pill-list">${ST.payments.map(x=>`<span>${x}</span>`).join('')}</div></div>
      <div class="logo-card"><img class="textile-page-logo" src="assets/textile-logo.webp" alt="Shams Textile logo"></div>
    </div>
    <div class="textile-stats">${ST.stats.map(([n,t])=>`<article class="stat-card"><strong>${n}</strong><span>${t}</span></article>`).join('')}</div>
    <div class="split textile-split">
      <div>
        <span class="eyebrow">Company overview</span>
        <h2>Overview</h2>
        <p><strong>Established in:</strong> ${ST.established}</p>
        <p><strong>Chief Executive Officer:</strong> ${ST.ceo}</p>
        <p><strong>CEO Message:</strong> “At Shams Textile, our goal is not just to meet industry standards, but to exceed them. We believe in sustainable growth, customer satisfaction, and innovation in every thread we produce.”</p>
      </div>
      <div>
        <span class="eyebrow">Mission & Vision</span>
        <h2>Direction of the business</h2>
        <p><strong>Mission:</strong> ${ST.mission}</p>
        <p><strong>Vision:</strong> ${ST.vision}</p>
      </div>
    </div>
    <div class="split textile-split paper-block">
      <div>
        <span class="eyebrow">Main products</span>
        <h2>Our main products</h2>
        <div class="pill-list">${ST.products.map(x=>`<span>${x}</span>`).join('')}</div>
      </div>
      <div>
        <span class="eyebrow">Process of dyeing</span>
        <h2>OEKO-TEX certified subcontract dyeing</h2>
        <p>${ST.process}</p>
        <p>${ST.capacityText}</p>
      </div>
    </div>
    <div class="split textile-split">
      <div>
        <span class="eyebrow">Certifications</span>
        <h2>Documentation & memberships</h2>
        <div class="pill-list">${ST.certifications.map(x=>`<span>${x}</span>`).join('')}</div>
      </div>
      <div>
        <span class="eyebrow">Why choose Shams Textile</span>
        <h2>Value proposition</h2>
        <div class="list-stack">${ST.why.map(x=>`<div class="check-item">${x}</div>`).join('')}</div>
      </div>
    </div>
    <div class="paper-block client-section">
      <span class="eyebrow">Our clients & customers</span>
      <h2>Buyer and garment factory references</h2>
      <div class="client-table">${ST.clients.map(([buyer,factories])=>`<div class="row"><div class="cell buyer"><strong>${buyer}</strong></div><div class="cell">${factories}</div></div>`).join('')}</div>
    </div>
    <div class="split textile-split">
      <div>
        <span class="eyebrow">Strategic focus</span>
        <h2>Future-ready direction</h2>
        <p>${ST.strategic}</p>
        <p>${ST.outlook}</p>
      </div>
      <div>
        <span class="eyebrow">Contact details</span>
        <h2>Reach Shams Textile</h2>
        <p><strong>Office Address:</strong> ${ST.office}</p>
        <p><strong>Factory Address:</strong> ${ST.factory}</p>
        <p><strong>Email:</strong> <a href="mailto:${ST.email}">${ST.email}</a></p>
        <p><strong>Phone:</strong> <a href="tel:${ST.phone.replace(/\s+/g,'')}">${ST.phone}</a></p>
        <p><strong>Website:</strong> <a href="${ST.website}" target="_blank" rel="noopener">${ST.website}</a></p>
        <div class="actions">${link('Visit Shams Textile', ST.website)}${link('Contact Shams Sourcing', 'contact.html', 'btn outline')}</div>
      </div>
    </div>
  `) + ctaBlock();
}

function contactPage(){
  pageTitle('Contact');
  const dirUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(COMPANY.mapQuery)}`;
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(COMPANY.mapQuery)}&output=embed`;
  return banner('Contact') + section(`
    <div class="contact-grid">
      <div>
        <span class="eyebrow">Get in touch</span>
        <h2>Let’s discuss your requirements</h2>
        <div class="contact-card">
          <p><strong>Address</strong><br>${COMPANY.address}</p>
          <p><strong>Phone</strong><br><a href="tel:${COMPANY.phone.replace(/\s+/g,'')}">${COMPANY.phone}</a></p>
          <p><strong>Email</strong><br><a href="mailto:${COMPANY.email}">${COMPANY.email}</a></p>
          <p><strong>Website</strong><br><a href="${COMPANY.website}" target="_blank" rel="noopener">${COMPANY.website}</a></p>
          <div class="actions">${link('Chat on WhatsApp', COMPANY.whatsapp)}${link('Open Directions', dirUrl, 'btn outline')}</div>
        </div>
      </div>
      <div class="map-card"><div class="map-head"><span>Office location</span><a href="${dirUrl}" target="_blank" rel="noopener">Open in Maps ↗</a></div><iframe title="Shams Sourcing location map" src="${embedUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
    </div>
    <div id="quote" class="form-columns">
      <div class="form-box"><span class="eyebrow">Contact form</span><h3>Send a message</h3><form id="contactForm" class="form-grid"><label>Full Name<input required name="name"></label><label>Email Address<input type="email" required name="email"></label><label>Phone Number<input name="phone"></label><label>Subject<input name="subject"></label><label class="full">Message<textarea required rows="6" name="message"></textarea></label><label class="consent full"><input type="checkbox" required> I agree to share this information for a business response.</label><button class="btn" type="submit">Send via Email</button></form><p class="notice">This static version opens your email client with a prepared message. A dedicated backend can be added later for direct submission.</p></div>
      <div class="form-box"><span class="eyebrow">Request a quote</span><h3>Business inquiry / RFQ</h3><form id="rfqForm" class="form-grid"><label>Full Name<input required name="name"></label><label>Company Name<input required name="company"></label><label>Business Email<input type="email" required name="email"></label><label>Phone / WhatsApp Number<input name="phone"></label><label>Country<input name="country"></label><label>Product Category<select name="category"><option value="">Select category</option>${uniqueCategories.map(cat=>`<option value="${cat}">${capitalize(cat)}</option>`).join('')}</select></label><label>Estimated Order Quantity<input name="qty"></label><label>Target Delivery Date<input name="date" type="date"></label><label class="full">Product Requirements<textarea rows="4" name="requirements"></textarea></label><label class="full">Additional Message<textarea rows="4" name="message"></textarea></label><label class="full">Tech Pack Upload<input type="file" name="techpack"></label><label class="full">Design File Upload<input type="file" name="designfile"></label><label class="consent full"><input type="checkbox" required> I agree to share this information for quotation response.</label><button class="btn" type="submit">Prepare RFQ Email</button></form><p class="notice">File upload fields are visible for layout demonstration. In this direct HTML version, files are not uploaded to a server. Backend integration is needed for real upload handling.</p></div>
    </div>
  `);
}

function privacyPage(){
  pageTitle('Privacy Notice');
  return banner('Privacy Notice') + section(`<div class="prose"><p>This draft privacy notice is provided for the static demonstration website. It explains that contact details, message contents and quotation requests may be collected for business communication purposes.</p><p>If the live website adds direct submission, backend storage or file upload handling, the privacy notice should be reviewed and updated before launch.</p></div>`);
}

function ctaBlock(){
  return section(`<div class="cta-card"><div><span class="eyebrow">Ready to connect?</span><h2>Let’s discuss your next apparel requirement.</h2></div><div class="cta-actions">${link('Contact Us', 'contact.html')}${link('Request a Quote', 'contact.html#quote', 'btn outline')}</div></div>`, 'paper');
}

function renderPage(){
  switch(page){
    case 'index': main.innerHTML = homePage(); break;
    case 'about': main.innerHTML = aboutPage(); break;
    case 'company-profile': main.innerHTML = companyProfilePage(); break;
    case 'ceo-message': main.innerHTML = ceoMessagePage(); break;
    case 'mission-vision': main.innerHTML = missionVisionPage(); break;
    case 'why-choose-us': main.innerHTML = whyChoosePage(); break;
    case 'products': main.innerHTML = productsPage(); break;
    case 'gallery': main.innerHTML = galleryPage(); break;
    case 'product-gallery': main.innerHTML = productGalleryPage(); break;
    case 'factory': main.innerHTML = emptyReservedPage('Factory','Gallery'); break;
    case 'machinery': main.innerHTML = emptyReservedPage('Machinery','Gallery'); break;
    case 'sister-concern': main.innerHTML = sisterConcernPage(); break;
    case 'shams-textile': main.innerHTML = shamsTextilePage(); break;
    case 'contact': main.innerHTML = contactPage(); break;
    case 'privacy': main.innerHTML = privacyPage(); break;
    default: main.innerHTML = homePage();
  }
}

function initForms(){
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const body = [
        `Name: ${data.get('name') || ''}`,
        `Email: ${data.get('email') || ''}`,
        `Phone: ${data.get('phone') || ''}`,
        `Subject: ${data.get('subject') || ''}`,
        '',
        data.get('message') || ''
      ].join('\n');
      location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent('Website Contact Message')}&body=${encodeURIComponent(body)}`;
    });
  }
  const rfqForm = document.getElementById('rfqForm');
  if(rfqForm){
    const category = qs('category');
    if(category && rfqForm.elements.category) rfqForm.elements.category.value = category;
    rfqForm.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(rfqForm);
      const body = [
        `Full Name: ${data.get('name') || ''}`,
        `Company Name: ${data.get('company') || ''}`,
        `Business Email: ${data.get('email') || ''}`,
        `Phone / WhatsApp: ${data.get('phone') || ''}`,
        `Country: ${data.get('country') || ''}`,
        `Product Category: ${data.get('category') || ''}`,
        `Estimated Quantity: ${data.get('qty') || ''}`,
        `Target Delivery Date: ${data.get('date') || ''}`,
        '',
        `Product Requirements: ${data.get('requirements') || ''}`,
        '',
        `Additional Message: ${data.get('message') || ''}`,
        '',
        'Note: In the static website version, file uploads are not transmitted. Please attach your tech pack and design files manually in your email.'
      ].join('\n');
      location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent('RFQ from Website')}&body=${encodeURIComponent(body)}`;
    });
  }
}

function initLightbox(){
  const dialog = document.getElementById('lightbox');
  if(!dialog) return;
  const img = dialog.querySelector('img');
  const cap = dialog.querySelector('p');
  let current = 0;

  function open(index){
    current = index;
    const item = PRODUCTS[current];
    if(!item) return;
    img.src = item.src;
    img.alt = `${capitalize(item.category)} preview`;
    cap.textContent = `${capitalize(item.category)} — ${item.source}`;
    dialog.showModal();
  }
  function move(step){
    current = (current + step + PRODUCTS.length) % PRODUCTS.length;
    const item = PRODUCTS[current];
    img.src = item.src;
    img.alt = `${capitalize(item.category)} preview`;
    cap.textContent = `${capitalize(item.category)} — ${item.source}`;
  }
  document.querySelectorAll('[data-image]').forEach(btn => btn.addEventListener('click', () => open(Number(btn.dataset.image))));
  dialog.querySelector('.close')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('.prev')?.addEventListener('click', () => move(-1));
  dialog.querySelector('.next')?.addEventListener('click', () => move(1));
  dialog.addEventListener('click', e => {
    const rect = dialog.getBoundingClientRect();
    if(e.clientY < rect.top || e.clientY > rect.bottom || e.clientX < rect.left || e.clientX > rect.right) dialog.close();
  });
}

renderTopBar();
renderNav();
renderPage();
initForms();
initLightbox();
