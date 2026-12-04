(function () {
  "use strict";
  const D = window.HIVER;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const img = (src, alt, extra = "") => `<img src="images/${src}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>`;
  const PRODUCT = id => D.PRODUCTS.find(p => p.id === id);
  const SERVICE = id => D.SERVICES.find(s => s.id === id);
  const groups = () => [...new Set(D.PRODUCTS.map(p => p.group))];

  /* ---------- shared fragments ---------- */
  const hero = ({ title, lead, crumbs = [], image, alt }) => `
    <section class="hero sm${image ? " withimg" : ""}"><div class="wrap">
      <div class="rv in"><div class="crumb"><a href="#home">Home</a>${crumbs.map(c => ` / ${c[1] ? `<a href="#${c[1]}">${esc(c[0])}</a>` : esc(c[0])}`).join("")}</div>
      <h1>${esc(title)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ""}</div>
      ${image ? `<div class="hero-img rv right in">${img(image, alt || title, 'loading="eager"').replace('loading="lazy" ', "")}</div>` : ""}
    </div></section>`;

  const band = () => `<div class="wrap" style="padding-bottom:80px"><div class="rv"><div class="cta-band"><div><h3>Not sure which chiller you need?</h3><p>Share your load and temperature. Our engineers will recommend a system and send a quote.</p></div><a class="btn pri" href="#enquiry">Request a quote</a></div></div></div>`;

  const productCard = p => `<a class="card" href="#${p.id}"><div class="im">${img(p.img, p.name)}</div><div class="body"><div class="n">${esc(p.group.toUpperCase())}</div><h3>${esc(p.name)}</h3><p>${esc(p.short)}</p><span class="more">View range</span></div></a>`;
  const serviceCard = s => `<a class="card" href="#${s.id}"><div class="im">${img(s.img, s.name)}</div><div class="body"><h3>${esc(s.name)}</h3><p>${esc(s.short)}</p><span class="more">Learn more</span></div></a>`;
  const gallery = (files, alt, cls = "") => files.length ? `<div class="gal ${cls}">${files.map((f, i) => `<button type="button" data-lb="${esc(files.join("|"))}" data-i="${i}" aria-label="Enlarge image ${i + 1}">${img(f, alt + " " + (i + 1))}</button>`).join("")}</div>` : "";
  const clientsStrip = () => {
    const a = D.CLIENTS.slice(0, Math.ceil(D.CLIENTS.length / 2)), b = D.CLIENTS.slice(Math.ceil(D.CLIENTS.length / 2));
    const row = (arr, rev) => `<div class="marq${rev ? " rev" : ""}"><div class="track">${[...arr, ...arr].map(c => `<div>${img(c, "Client logo")}</div>`).join("")}</div></div>`;
    return row(a, false) + row(b, true);
  };

  /* ---------- finder ---------- */
  const finderMatches = (tr, temp) => D.PRODUCTS.filter(p => tr >= p.minTR && tr <= p.maxTR && temp >= p.minC && temp <= p.maxC);
  const finderResults = (tr, temp) => {
    const m = finderMatches(tr, temp);
    return `<b style="color:var(--head)">${m.length ? `${m.length} matching chiller famil${m.length > 1 ? "ies" : "y"}` : "No single family covers this. Talk to our engineers."}</b>
      <div class="res">${m.map((p, i) => `<a href="#${p.id}" style="animation-delay:${i * 60}ms"><span class="l">${img(p.img, p.name)}<span><b>${esc(p.name)}</b><br><small>${p.minTR} to ${p.maxTR} TR</small><span class="mb" aria-hidden="true"><i style="left:${p.minTR / 4}%;width:${(p.maxTR - p.minTR) / 4}%"></i><u style="left:${Math.min(tr / 4, 99)}%"></u></span></span></span><span style="color:var(--accent);font-weight:600">View →</span></a>`).join("")}</div>`;
  };
  const finder = () => `<div class="finder" id="finder"><div class="row">
    <div><label>Cooling load: <output id="f-tr">60 TR</output><input type="range" id="f-tri" min="1" max="400" value="60" aria-label="Cooling load in TR"></label>
      <div class="chips" data-t="f-tri" role="group" aria-label="Quick load picks">${[10, 50, 100, 250, 400].map(v => `<button type="button" data-v="${v}">${v} TR</button>`).join("")}</div></div>
    <div><label>Lowest outlet temperature: <output id="f-t">-5 °C</output><input type="range" id="f-ti" min="-70" max="20" value="-5" aria-label="Lowest outlet temperature in °C"></label>
      <div class="chips" data-t="f-ti" role="group" aria-label="Quick temperature picks">${[[7, "Chilled water"], [0, "Process"], [-20, "Brine"], [-40, "Deep"], [-60, "Ultra low"]].map(([v, n]) => `<button type="button" data-v="${v}">${n} ${v}°</button>`).join("")}</div></div></div>
    <div id="f-res" aria-live="polite">${finderResults(60, -5)}</div>
    <div class="note">Indicative only, based on each family's published capacity and temperature range. Our engineers confirm the final selection.</div></div>`;

  /* ---------- pages ---------- */
  const pages = {};

  pages.home = () => `
    <section class="hero big"><div class="slides" id="slides">${D.HERO.map((h, i) => `<div class="slide${i === 0 ? " on" : ""}"><img src="images/${h.img}" alt="${esc(h.title)}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></div>`).join("")}</div>
      <div class="wrap"><div class="eyebrow rv in">Nashik-built · ISO 9001:2015</div>
        <h1 class="rv in" style="--d:80ms">Chillers built in Nashik for <em>industries that can't afford downtime</em></h1>
        <p class="lead rv in" style="--d:160ms">Hiver Aircon designs and manufactures air-cooled, water-cooled, process water and low-temperature brine chillers, backed by installation, maintenance, spares and rental.</p>
        <div class="cta rv in" style="--d:240ms"><a class="btn pri" href="#enquiry">Request a quote</a><a class="btn ghost" href="#products">Explore products</a></div>
        <a class="slide-cap rv in" style="--d:320ms" id="slide-cap" href="#${D.HERO[0].link}"><span class="t">${esc(D.HERO[0].title)}</span><span class="go">Read more</span></a>
        <div class="badges rv in" style="--d:400ms"><span class="badge">Est. 2013</span><span class="badge">Mumbai HQ · Nashik factory</span><span class="badge">Rental across India</span></div>
      </div>
      <div class="dots"><div class="wrap" id="dots">${D.HERO.map((h, i) => `<button class="dot" data-s="${i}" aria-label="Slide ${i + 1}"><i></i></button>`).join("")}<span class="arrs"><button class="arr" data-a="-1" aria-label="Previous slide">‹</button><button class="arr" data-a="1" aria-label="Next slide">›</button></span></div></div>
    </section>
    <div class="stats"><div class="wrap"><div class="grid rv">
      <div class="stat"><b>1–400</b><span>Tons of refrigeration (TR) range</span></div>
      <div class="stat"><b>−70°C</b><span>Lowest brine temperature</span></div>
      <div class="stat"><b data-count="5">0</b><span>Operational divisions</span></div>
      <div class="stat"><b data-count="2013">0</b><span>Year established</span></div></div></div></div>
    <section class="sec"><div class="wrap"><div class="rv"><div class="eyebrow">Product finder</div><h2>Find the right chiller family</h2><p class="sub">Move the sliders to your load and the lowest temperature you need.</p>${finder()}</div></div></section>
    <section class="sec alt"><div class="wrap"><div class="rv"><div class="eyebrow">Our products</div><h2>Seven chiller ranges</h2><p class="sub">Click any range for capacity, temperature, refrigerants and model series.</p></div>
      <div class="cards c4 stagger">${D.PRODUCTS.slice(0, 4).map(productCard).join("")}</div>
      <div class="cards stagger" style="margin-top:20px">${D.PRODUCTS.slice(4).map(productCard).join("")}</div></div></section>
    <section class="sec"><div class="wrap two"><div class="rv left"><div class="photo">${img("office.jpg", "The Hiver team outside the Nashik factory")}<span class="tag">Our Nashik factory team</span></div></div>
      <div class="rv right"><div class="eyebrow">Why Hiver</div><h2>Designed, built and serviced by one team</h2><p style="color:var(--mute)">Engineering, manufacturing and R&amp;D happen under one roof at our Nashik plant, and the same company handles installation, maintenance, spares and rental.</p>
      <ul class="checks"><li>Multiple refrigeration circuits for part-load efficiency and back-up</li><li>Compact, service-friendly layouts</li><li>Support for Trane, York, Carrier, Dunham-Bush and Kirloskar chillers</li></ul>
      <div style="margin-top:24px"><a class="btn ghost" href="#about">About Hiver</a></div></div></div></section>
    <section class="sec alt"><div class="wrap"><div class="rv"><div class="eyebrow">Services</div><h2>Support for the full life of your chiller</h2><p class="sub">From commissioning to rental, one team handles it.</p></div>
      <div class="cards stagger">${[...D.SERVICES.map(serviceCard), `<a class="card" href="#parts"><div class="im">${img("OEM-spare-parts1.jpg", "Spare parts")}</div><div class="body"><h3>Parts and Supplies</h3><p>Genuine spares for Hiver and other brands.</p><span class="more">Learn more</span></div></a>`].join("")}</div></div></section>
    <section class="sec"><div class="wrap"><div class="rv"><div class="eyebrow">Industries we serve</div><h2>Where Hiver chillers run</h2><p class="sub">Applications listed on our product pages.</p><div>${D.APPS.map(a => `<span class="pill">${a[1]} ${esc(a[0])}</span>`).join("")}</div></div></div></section>
    <section class="sec alt"><div class="wrap"><div class="rv"><div class="eyebrow">Trusted by</div><h2>Our clients</h2><p class="sub">Companies across pharma, chemicals, engineering and more run Hiver equipment.</p></div></div>${clientsStrip()}<div class="wrap" style="margin-top:26px"><a class="btn ghost" href="#clients">See all clients</a></div></section>
    ${band()}`;

  pages.about = () => {
    const p = D.PILLARS;
    return `${hero({ title: "About Hiver Aircon", lead: "An ISO 9001:2015 certified company established in 2013, led by Managing Director Mr. Shivaji Dorade.", crumbs: [["About us"]] })}
    <section class="sec"><div class="wrap two"><div class="rv left"><div class="photo">${img("office.jpg", "The Hiver team outside the Nashik factory")}<span class="tag">Hiver Aircon, Nashik factory</span></div></div>
      <div class="rv right"><div class="eyebrow">Who we are</div><h2>India's air-conditioning and commercial refrigeration specialist</h2><p style="color:var(--mute)">Hiver Aircon Private Limited specialises in air-conditioning and commercial refrigeration, with a focus on low-temperature brine chillers and industrial process water chillers.</p><p style="color:var(--mute);margin-top:12px">Our head office is in Mumbai and our manufacturing facility is in Nashik.</p>
      <ul class="checks"><li>Engineering, manufacturing and R&amp;D under one roof</li><li>After-sales service, parts and rental chillers from the same team</li><li>Support for Trane, York, Carrier, Dunham-Bush and Kirloskar chillers</li></ul></div></div></section>
    <section class="sec alt"><div class="wrap"><div class="rv"><div class="eyebrow">How we work</div><h2>Five principles behind every Hiver chiller</h2>
      <div class="tabs" role="tablist">${p.map((x, n) => `<button class="tab${n === 0 ? " on" : ""}" role="tab" data-pillar="${n}">${x.k}</button>`).join("")}</div>
      <div class="panel" id="pillar"><div class="ico">${p[0].i}</div><div><h3>${esc(p[0].t)}</h3><p>${esc(p[0].p)}</p></div></div></div></div></section>
    <section class="sec"><div class="wrap"><div class="rv"><div class="eyebrow">Our divisions</div><h2>Five divisions, one team</h2></div><div class="cards stagger" style="margin-top:24px">${D.DIVS.map(([n, t, d, l]) => `<a class="card plain" href="#${l}"><div class="body"><div class="n">${n}</div><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="more">Explore</span></div></a>`).join("")}</div></div></section>
    <section class="sec vision"><div class="wrap"><div class="rv"><div class="eyebrow">Our vision</div><p class="vq">To be among the global business leaders of air conditioning and refrigeration systems, with a team that goes <em>the extra mile</em> to keep customers delighted year after year.</p></div></div></section>
    ${band()}`;
  };

  pages.products = () => `${hero({ title: "Products and systems", lead: "Pick a range to see capacity, temperature, refrigerants and model series.", crumbs: [["Products"]] })}
    <section class="sec"><div class="wrap">${groups().map(g => `<div class="rv"><h2 style="font-size:22px;margin-top:8px">${esc(g)}</h2></div><div class="cards stagger" style="margin:14px 0 36px">${D.PRODUCTS.filter(p => p.group === g).map(productCard).join("")}</div>`).join("")}
    <div class="rv"><h2>Or let the finder choose</h2><div style="margin-top:14px">${finder()}</div></div></div></section>${band()}`;

  const product = p => {
    const mid = Math.round((p.minTR + p.maxTR) / 2);
    return `${hero({ title: p.name, lead: p.intro, crumbs: [["Products", "products"], [p.name]], image: p.img, alt: p.name })}
    <section class="sec"><div class="wrap layout"><div>
      <div class="rv"><table class="spec"><tbody>
        <tr><th>Capacity</th><td>${p.minTR} to ${p.maxTR} TR</td></tr>
        <tr><th>Temperature</th><td>${p.tempNote ? esc(p.tempNote) : `${p.maxC} °C down to ${p.minC} °C`}</td></tr>
        <tr><th>Refrigerants</th><td>${esc(p.refr)}</td></tr>
        <tr><th>Construction</th><td>${esc(p.build)}</td></tr>
        ${p.series.map(s => `<tr><th>${s[0]} series</th><td>${s[1]}</td></tr>`).join("")}</tbody></table></div>
      <div class="rv"><div class="box" style="margin-top:22px" id="loadchk" data-min="${p.minTR}" data-max="${p.maxTR}"><h3>Does this range cover your load?</h3>
        <label style="font-size:14px;font-weight:600;color:var(--head);display:block">Load: <span id="lc-v">${mid}</span> TR <input type="range" id="lc-r" min="1" max="400" value="${mid}"></label>
        <div class="rangebar"><i style="left:${p.minTR / 4}%;width:${(p.maxTR - p.minTR) / 4}%"></i><u id="lc-u" style="left:calc(${mid / 4}% - 2px)"></u></div>
        <p id="lc-m" style="font-size:14px;margin-top:10px"></p></div></div>
      <div class="rv"><h2 style="font-size:24px;color:var(--head);margin:30px 0 12px">Key features</h2><ul class="checks">${p.feats.map(f => `<li>${esc(f)}</li>`).join("")}</ul></div>
      ${p.gallery.length ? `<div class="rv"><h2 style="font-size:24px;color:var(--head);margin:30px 0 12px">Gallery</h2>${gallery(p.gallery, p.name)}</div>` : ""}
      <div class="rv"><h2 style="font-size:24px;color:var(--head);margin:30px 0 12px">Applications</h2><div>${D.APPS.map(a => `<span class="pill">${a[1]} ${esc(a[0])}</span>`).join("")}</div></div>
    </div>
    <aside class="side"><div class="box dark"><h3>Get a quote</h3><p>Tell us your load, temperature and location for ${esc(p.name.toLowerCase())}.</p><a class="btn pri block" href="#enquiry">Request a quote</a></div>
      <div class="box"><h3>Other chillers</h3><ul>${D.PRODUCTS.filter(x => x.id !== p.id).map(o => `<li><a href="#${o.id}">${esc(o.name)}</a></li>`).join("")}</ul></div></aside></div></section>`;
  };

  const service = s => `${hero({ title: s.name, lead: s.short, crumbs: [["Services"], [s.name]], image: s.img, alt: s.name })}
    <section class="sec"><div class="wrap layout"><div class="prose">
      <div class="rv">${s.body.map(b => `<p>${esc(b)}</p>`).join("")}</div>
      ${s.points ? `<div class="rv"><h2>${s.id === "rental" ? "When rental makes sense" : "What you get"}</h2><ul class="checks">${s.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
      ${s.acc ? `<div class="rv" style="margin-top:24px">${s.acc.map(([t, items], i) => `<div class="acc${i === 0 ? " open" : ""}"><button type="button" aria-expanded="${i === 0}">${esc(t)}<span>+</span></button><div class="ac"><div><ul class="checks">${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div></div>`).join("")}</div>` : ""}
      ${s.gallery.length ? `<div class="rv" style="margin-top:28px">${gallery([s.img, ...s.gallery], s.name)}</div>` : ""}
    </div><aside class="side"><div class="box dark"><h3>Talk to service</h3><p>Describe your plant and the help you need.</p><a class="btn pri block" href="#enquiry">Send enquiry</a></div>
      <div class="box"><h3>All services</h3><ul>${D.SERVICES.map(x => `<li><a class="${x.id === s.id ? "on" : ""}" href="#${x.id}">${esc(x.name)}</a></li>`).join("")}<li><a href="#parts">Parts and Supplies</a></li></ul></div></aside></div></section>`;

  pages.parts = () => `${hero({ title: "Parts and Supplies", lead: "Genuine spares, expert advice and a large inventory.", crumbs: [["Parts and Supplies"]], image: "OEM-spare-parts1.jpg", alt: "Spare parts" })}
    <section class="sec"><div class="wrap layout"><div class="prose"><div class="rv">
      <p>Hiver recommends using only factory-specified genuine spare parts to keep chillers and pumps running efficiently and in good health.</p>
      <p>Our spare-parts specialists understand our chillers and heat pumps well. They are available to advise on every spare-parts enquiry, at fair and competitive prices. Hiver always maintains a large inventory of spare parts.</p>
      <h2>We supply parts for</h2><div style="margin-bottom:20px">${["Hiver chillers", "Trane", "York", "Carrier", "Dunham-Bush", "Kirloskar"].map(b => `<span class="pill">${b}</span>`).join("")}</div>
      <div class="cbox"><h3>Procurement and spares enquiries</h3><p><b>Purchase engineer:</b> <a href="tel:+917304985565">+91 73049 85565</a><br><b>Email:</b> <a href="mailto:store@hiver.co.in">store@hiver.co.in</a></p></div></div>
      <div class="rv"><h2>Parts we handle</h2>${gallery(D.PARTS_GALLERY, "Spare part", "parts")}</div></div>
    <aside class="side"><div class="box dark"><h3>Need a part?</h3><p>Send the chiller model and part details.</p><a class="btn pri block" href="#enquiry">Send enquiry</a></div></aside></div></section>`;

  pages.clients = () => `${hero({ title: "Our clients", lead: "Companies that run Hiver equipment.", crumbs: [["Clients"]] })}
    <section class="sec"><div class="wrap"><div class="cgrid stagger">${D.CLIENTS.map(c => `<div class="rv">${img(c, "Client logo")}</div>`).join("")}</div></div></section>${band()}`;

  const LOCS = [
    { id: "mumbai", name: "Corporate office · Mumbai", addr: "Unit No. D1406, 14th Floor, Raheja Residency, Dindoshi, Opp Film City Road, Gen A K Vaidya Marg, Near Infiniti IT Park, Malad East, Mumbai 400 097", q: "Raheja Residency, Dindoshi, Malad East, Mumbai 400097" },
    { id: "nashik", name: "Factory · Nashik", addr: "Gat No. 135, Shivaji Nagar (Malwadi), Gonde Five Star Industrial MIDC Zone, Near Samruddhi Mahamarg IC 21, Tal. Sinnar, Dist. Nashik 422103, Maharashtra", q: "Gonde Five Star Industrial MIDC, Sinnar, Nashik 422103" }
  ];
  const mapSrc = l => "https://www.google.com/maps?q=" + encodeURIComponent(l.q) + "&output=embed";
  const dirHref = l => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(l.q);
  const findUs = () => `<section class="sec alt"><div class="wrap"><div class="rv"><div class="eyebrow">Find us</div><h2>Visit our office or factory</h2><p class="sub">Choose a location to see it on the map, or open directions in Google Maps.</p></div>
    <div class="findus rv"><div class="locs" role="tablist" aria-label="Locations">${LOCS.map((l, i) => `<div class="loc${i ? "" : " on"}" data-loc="${i}" role="tab" tabindex="0" aria-selected="${i === 0}"><h3>${esc(l.name)}</h3><p>${esc(l.addr)}</p><a class="dir" href="${dirHref(l)}" target="_blank" rel="noopener">Get directions →</a></div>`).join("")}</div>
    <div class="mapbox"><iframe id="map" title="Map of ${esc(LOCS[0].name)}" src="${mapSrc(LOCS[0])}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><div class="mapnote">Map needs an internet connection. <a id="map-open" href="${dirHref(LOCS[0])}" target="_blank" rel="noopener">Open in Google Maps</a></div></div></div></div></section>`;

  pages.contact = () => `${hero({ title: "Contact us", lead: "Reach the right team directly.", crumbs: [["Contact"]] })}
    <section class="sec"><div class="wrap"><div class="cards c2 stagger">
      <div class="cbox"><h3>Corporate office</h3><p>Hiver Aircon Private Limited<br>Unit No. D1406, 14th Floor, Raheja Residency, Dindoshi, Opp Film City Road, Gen A K Vaidya Marg, Near Infiniti IT Park, Malad East, Mumbai 400 097</p></div>
      <div class="cbox"><h3>Factory</h3><p>Hiver Aircon Private Limited<br>Gat No. 135, Shivaji Nagar (Malwadi), Gonde Five Star Industrial MIDC Zone, Near Samruddhi Mahamarg IC 21, Tal. Sinnar, Dist. Nashik 422103, Maharashtra</p></div>
      <div class="cbox"><h3>Sales</h3><p><b>Phone:</b> <a href="tel:+912228304470">+91 22 2830 4470</a>, <a href="tel:+919773159000">+91 97731 59000</a>, <a href="tel:+917304988179">+91 73049 88179</a><br><b>Email:</b> <a href="mailto:sales@hiver.co.in">sales@hiver.co.in</a></p></div>
      <div class="cbox"><h3>Gujarat region</h3><p><b>Mr. Kartik Khatri</b>, Head Sales and Service, Gujarat<br><b>Phone:</b> <a href="tel:+917304988179">+91 73049 88179</a><br><b>Email:</b> <a href="mailto:sales03@hiver.co.in">sales03@hiver.co.in</a></p></div>
      <div class="cbox"><h3>Procurement</h3><p><b>Purchase engineer:</b> <a href="tel:+917304985565">+91 73049 85565</a><br><b>Email:</b> <a href="mailto:store@hiver.co.in">store@hiver.co.in</a></p></div>
      <div class="cbox"><h3>Careers</h3><p>Send your CV to <a href="mailto:hrd01@hiver.co.in">hrd01@hiver.co.in</a></p></div></div>
      <div class="rv" style="margin-top:30px;text-align:center"><a class="btn pri" href="#enquiry">Send an enquiry</a></div></div></section>${findUs()}`;

  pages.enquiry = () => `${hero({ title: "Enquiry", lead: "Tell us what you need to cool. Our team replies with a recommendation and a quote.", crumbs: [["Enquiry"]] })}
    <section class="sec"><div class="wrap two" style="align-items:start"><div class="rv left"><div class="eyebrow">What to include</div><h2>The more detail, the faster the quote</h2>
      <ul class="checks"><li>Cooling load in TR or kW</li><li>Lowest outlet temperature and fluid (water, MEG or methanol brine)</li><li>Air-cooled or water-cooled preference</li><li>Site location and any datasheet or drawing you can attach to the email</li></ul>
      <div class="cbox" style="margin-top:24px"><h3>Prefer to call?</h3><p><a href="tel:${D.PHONE_TEL}">${D.PHONE}</a> · <a href="tel:${D.PHONE2_TEL}">${D.PHONE2}</a><br><a href="mailto:${D.EMAIL}">${D.EMAIL}</a></p></div></div>
    <div class="rv right" id="formbox"><form class="q" id="enq" novalidate>
      <div class="r2"><label>Company name *<input name="company" autocomplete="organization"><span class="err" data-e="company"></span></label><label>Contact person *<input name="person" autocomplete="name"><span class="err" data-e="person"></span></label></div>
      <label>Address / city / location *<input name="address" autocomplete="street-address"><span class="err" data-e="address"></span></label>
      <div class="r2"><label>Country *<select name="country">${D.COUNTRIES.map(c => `<option>${c}</option>`).join("")}</select></label><label>Phone / mobile *<input name="phone" type="tel" placeholder="+91 …" autocomplete="tel"><span class="err" data-e="phone"></span></label></div>
      <label>Email *<input name="email" type="email" autocomplete="email"><span class="err" data-e="email"></span></label>
      <label>Requirement details *<textarea name="req" rows="4" placeholder="Capacity, temperature, fluid, location…"></textarea><span class="err" data-e="req"></span></label>
      <button class="btn pri" type="submit">Send enquiry</button>
      <p style="font-size:12.5px;color:var(--mute)">This opens your email app with the details filled in, addressed to ${D.EMAIL}.</p></form></div></div></section>`;

  /* ---------- routing ---------- */
  const TITLES = { about: "About us", products: "Products", parts: "Parts and Supplies", contact: "Contact", enquiry: "Enquiry", clients: "Clients" };
  const app = $("#app");
  let cleanup = [];
  let current = null, first = true;

  function render() {
    const id = (location.hash || "#home").slice(1) || "home";
    if (id === current) return;
    current = id;
    cleanup.forEach(f => f()); cleanup = [];
    const prod = PRODUCT(id), svc = SERVICE(id);
    app.innerHTML = prod ? product(prod) : svc ? service(svc) : (pages[id] || pages.home)();
    document.title = (prod ? prod.name : svc ? svc.name : TITLES[id] || "Industrial and Low-Temperature Brine Chillers") + " | Hiver Aircon";
    window.scrollTo(0, 0);
    if (first) first = false; else $("#main").focus({ preventScroll: true });
    app.classList.remove("page-in"); void app.offsetWidth; app.classList.add("page-in");
    markNav(id);
    enhance();
  }

  /* ---------- header / footer ---------- */
  function chrome() {
    $("#chrome-top").innerHTML = `
      <div class="topbar"><div class="wrap"><span><b>Industrial process and low-temperature brine chillers, made in Nashik</b></span><span class="tb-r"><a href="tel:${D.PHONE_TEL}">${D.PHONE}</a><i>|</i><a href="tel:${D.PHONE2_TEL}">${D.PHONE2}</a><i class="hm">|</i><a class="hm" href="mailto:${D.EMAIL}">${D.EMAIL}</a></span></div></div>
      <header class="nav" id="nav"><div class="wrap">
        <a class="logo" href="#home" aria-label="Hiver Aircon home"><img src="images/hiver-logo.jpg" alt="Hiver" width="125" height="46"></a>
        <div class="tools"><button class="theme" id="theme" type="button" aria-label="Switch to dark mode" aria-pressed="false">🌙</button><button class="burger" id="burger" aria-label="Menu" aria-expanded="false">☰</button></div>
        <nav class="menu" id="menu">
          <div class="mi"><a href="#home" data-r="home">Home</a></div>
          <div class="mi"><a href="#about" data-r="about">About us</a></div>
          <div class="mi" data-dd><button type="button" data-g="p">Products ▾</button><div class="dd">${groups().map(g => `<div><div class="g">${g}</div>${D.PRODUCTS.filter(p => p.group === g).map(p => `<a href="#${p.id}" data-r="${p.id}">${p.name}</a>`).join("")}</div>`).join("")}</div></div>
          <div class="mi" data-dd><button type="button" data-g="s">Services ▾</button><div class="dd">${D.SERVICES.map(s => `<a href="#${s.id}" data-r="${s.id}">${s.name}</a>`).join("")}</div></div>
          <div class="mi"><a href="#parts" data-r="parts">Parts</a></div>
          <div class="mi"><a href="#clients" data-r="clients">Clients</a></div>
          <div class="mi"><a href="#contact" data-r="contact">Contact</a></div>
          <a class="btn pri" href="#enquiry">Get a quote</a>
        </nav></div></header>`;
    $("#chrome-bottom").innerHTML = `
      <footer><div class="wrap">
        <div><a class="flogo" href="#home"><img src="images/hiver-logo.jpg" alt="Hiver"></a><p>HIVER Aircon Pvt. Ltd.<br>ISO 9001:2015 certified. Chillers, service, spares and rental.<br><a href="mailto:${D.EMAIL}">${D.EMAIL}</a><br><a href="tel:${D.PHONE_TEL}">${D.PHONE}</a><br><a href="tel:${D.PHONE2_TEL}">${D.PHONE2}</a></p></div>
        <div><h4>Products</h4><ul>${D.PRODUCTS.map(p => `<li><a href="#${p.id}">${p.name}</a></li>`).join("")}</ul></div>
        <div><h4>Services</h4><ul>${D.SERVICES.map(s => `<li><a href="#${s.id}">${s.name}</a></li>`).join("")}<li><a href="#parts">Parts and Supplies</a></li></ul></div>
        <div><h4>Company</h4><ul><li><a href="#about">About us</a></li><li><a href="#clients">Clients</a></li><li><a href="#contact">Contact and careers</a></li><li><a href="#enquiry">Enquiry</a></li></ul></div>
      </div><div class="legal">© Hiver Aircon Pvt. Ltd. Content and images from hiver.co.in.</div></footer>
      <div class="fab"><div class="fab-menu" id="fab-menu" hidden><a href="tel:${D.PHONE_TEL}">📞 ${D.PHONE}</a><a href="tel:${D.PHONE2_TEL}">📞 ${D.PHONE2}</a><a href="mailto:${D.EMAIL}">✉️ Email us</a><a href="#enquiry">📝 Enquiry form</a></div><button class="btn pri" id="fab-btn" aria-expanded="false">💬 Talk to us</button></div>
      <div class="mbar" role="navigation" aria-label="Quick actions"><a href="tel:${D.PHONE_TEL}">📞 Call</a><a class="pri" href="#enquiry">Get a quote</a><a href="mailto:${D.EMAIL}">✉️ Email</a></div>
      <button class="totop" id="totop" aria-label="Back to top">↑</button>
      <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Image viewer"><button class="x" aria-label="Close">✕</button><button class="p" aria-label="Previous">‹</button><img alt=""><button class="nx" aria-label="Next">›</button></div>`;

    // light / dark mode (remembers the choice, follows the device until then)
    const htmlEl = document.documentElement, tbtn = $("#theme"), meta = document.querySelector("meta[name=theme-color]");
    const saved = () => { try { return localStorage.getItem("hiver-theme"); } catch (e) { return null; } };
    const applyTheme = t => { htmlEl.dataset.theme = t; tbtn.textContent = t === "dark" ? "☀️" : "🌙"; tbtn.setAttribute("aria-pressed", t === "dark"); tbtn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode"); if (meta) meta.content = t === "dark" ? "#071d35" : "#0b2a4a"; };
    applyTheme(htmlEl.dataset.theme === "dark" ? "dark" : "light");
    tbtn.onclick = () => { const t = htmlEl.dataset.theme === "dark" ? "light" : "dark"; htmlEl.classList.add("theme-anim"); applyTheme(t); try { localStorage.setItem("hiver-theme", t); } catch (e) { } setTimeout(() => htmlEl.classList.remove("theme-anim"), 450); };
    matchMedia("(prefers-color-scheme:dark)").addEventListener("change", e => { if (!saved()) applyTheme(e.matches ? "dark" : "light"); });

    const menu = $("#menu"), burger = $("#burger");
    const closeMenu = () => { menu.classList.remove("open"); burger.textContent = "☰"; burger.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); $$("[data-dd]").forEach(x => { x.classList.remove("open"); $("button", x).setAttribute("aria-expanded", "false"); }); };
    burger.onclick = () => { const o = menu.classList.toggle("open"); burger.textContent = o ? "✕" : "☰"; burger.setAttribute("aria-expanded", o); document.body.classList.toggle("menu-open", o); };
    document.addEventListener("keydown", e => { if (e.key === "Escape") { closeMenu(); const fm2 = $("#fab-menu"); if (fm2 && !fm2.hidden) { fm2.hidden = true; $("#fab-btn").textContent = "💬 Talk to us"; $("#fab-btn").setAttribute("aria-expanded", "false"); } } });
    matchMedia("(min-width:1021px)").addEventListener("change", closeMenu);
    $$("[data-dd] > button").forEach(b => { b.setAttribute("aria-haspopup", "true"); b.setAttribute("aria-expanded", "false"); b.onclick = e => { const mi = b.parentElement; const was = mi.classList.contains("open"); $$("[data-dd]").forEach(x => { x.classList.remove("open"); $("button", x).setAttribute("aria-expanded", "false"); }); if (!was) { mi.classList.add("open"); b.setAttribute("aria-expanded", "true"); } e.stopPropagation(); }; });
    document.addEventListener("click", e => {
      if (!e.target.closest("[data-dd]")) $$("[data-dd]").forEach(x => { x.classList.remove("open"); $("button", x).setAttribute("aria-expanded", "false"); });
      if (e.target.closest("#menu a") || (menu.classList.contains("open") && !e.target.closest("#nav"))) closeMenu();
    });
    const fm = $("#fab-menu"), fb = $("#fab-btn");
    fb.onclick = () => { fm.hidden = !fm.hidden; fb.textContent = fm.hidden ? "💬 Talk to us" : "Close"; fb.setAttribute("aria-expanded", !fm.hidden); };
    fm.onclick = () => { fm.hidden = true; fb.textContent = "💬 Talk to us"; };
    $("#totop").onclick = () => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });

    if (matchMedia("(hover:hover)").matches && !reduced) {
      document.addEventListener("pointermove", e => { const c = e.target.closest && e.target.closest(".card"); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }, { passive: true });
    }
    document.addEventListener("pointerdown", e => {
      const b = e.target.closest && e.target.closest(".btn"); if (!b || reduced) return;
      const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, sp = document.createElement("span");
      sp.className = "rip"; sp.style.cssText = "width:" + d + "px;height:" + d + "px;left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px";
      b.appendChild(sp); setTimeout(() => sp.remove(), 650);
    });

    let tick = false;
    const onScroll = () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => {
        const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
        $("#nav").classList.toggle("stuck", y > 20);
        $("#totop").classList.toggle("on", y > 600);
        $("#progress").style.transform = `scaleX(${h > 0 ? y / h : 0})`;
        tick = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    initLightbox();
  }

  function markNav(id) {
    $$("#menu [data-r]").forEach(a => a.classList.toggle("on", a.dataset.r === id));
    const isP = !!PRODUCT(id) || id === "products", isS = !!SERVICE(id);
    $$("#menu [data-g]").forEach(b => b.classList.toggle("on", (b.dataset.g === "p" && isP) || (b.dataset.g === "s" && isS)));
  }

  /* ---------- lightbox ---------- */
  function initLightbox() {
    const lb = $("#lb"), im = $("img", lb); let list = [], idx = 0;
    const show = () => { im.src = "images/" + list[idx]; im.style.animation = "none"; void im.offsetWidth; im.style.animation = ""; };
    const open = (l, i) => { list = l; idx = i; show(); lb.classList.add("on"); document.body.style.overflow = "hidden"; $(".x", lb).focus(); };
    const close = () => { lb.classList.remove("on"); document.body.style.overflow = ""; };
    const step = d => { idx = (idx + d + list.length) % list.length; show(); };
    document.addEventListener("click", e => { const b = e.target.closest("[data-lb]"); if (b) open(b.dataset.lb.split("|"), +b.dataset.i); });
    $(".x", lb).onclick = close; $(".p", lb).onclick = () => step(-1); $(".nx", lb).onclick = () => step(1);
    lb.onclick = e => { if (e.target === lb) close(); };
    document.addEventListener("keydown", e => { if (!lb.classList.contains("on")) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
  }

  /* ---------- per-page behaviour ---------- */
  function enhance() {
    // stagger children
    $$(".stagger").forEach(g => Array.from(g.children).forEach((c, i) => { c.classList.add("rv"); c.style.setProperty("--d", Math.min(i, 10) * 70 + "ms"); }));
    // reveal on scroll
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    $$(".rv:not(.in)").forEach(el => io.observe(el)); cleanup.push(() => io.disconnect());
    // counters
    const co = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; co.unobserve(e.target);
      const to = +e.target.dataset.count; if (reduced) { e.target.textContent = to; return; }
      const t0 = performance.now(), d = 1400;
      const f = t => { const p = Math.min((t - t0) / d, 1); e.target.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    }), { threshold: .6 });
    $$("[data-count]").forEach(el => co.observe(el)); cleanup.push(() => co.disconnect());

    // hero slider
    const slides = $$("#slides .slide");
    if (slides.length) {
      const dots = $$("#dots .dot"), cap = $("#slide-cap"), DUR = 6000; let i = 0, timer;
      const go = n => {
        i = (n + slides.length) % slides.length;
        slides.forEach((s, k) => s.classList.toggle("on", k === i));
        dots.forEach((d, k) => { d.classList.remove("on", "done"); void d.offsetWidth; if (k < i) d.classList.add("done"); if (k === i && !reduced) d.classList.add("on"); });
        cap.href = "#" + D.HERO[i].link; cap.firstChild.textContent = D.HERO[i].title;
        cap.firstChild.style.animation = "none"; void cap.offsetWidth; cap.firstChild.style.animation = "";
      };
      const play = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => go(i + 1), DUR); };
      dots.forEach(d => d.style.setProperty("--dur", DUR + "ms"));
      dots.forEach(d => d.onclick = () => { go(+d.dataset.s); play(); });
      $$("#dots .arr").forEach(b => b.onclick = () => { go(i + +b.dataset.a); play(); });
      const heroEl = $("#slides").parentElement;
      if (matchMedia("(hover:hover) and (min-width:1101px)").matches && !reduced) {
        heroEl.addEventListener("pointermove", e => { const r = heroEl.getBoundingClientRect(); heroEl.style.setProperty("--px", ((e.clientX - r.left) / r.width - .5) * -26 + "px"); heroEl.style.setProperty("--py", ((e.clientY - r.top) / r.height - .5) * -14 + "px"); });
        heroEl.addEventListener("pointerleave", () => { heroEl.style.setProperty("--px", "0px"); heroEl.style.setProperty("--py", "0px"); });
      }
      document.addEventListener("keydown", kb); function kb(e) { if (e.target.closest("input,textarea,select")) return; if (e.key === "ArrowRight" && scrollY < 400) { go(i + 1); play(); } if (e.key === "ArrowLeft" && scrollY < 400) { go(i - 1); play(); } }
      cleanup.push(() => document.removeEventListener("keydown", kb));
      go(0); play(); cleanup.push(() => clearInterval(timer));
      let sx = null; const box = $("#slides").parentElement;
      box.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
      box.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) { go(i + (dx < 0 ? 1 : -1)); play(); } }, { passive: true });
      document.addEventListener("visibilitychange", onVis); function onVis() { document.hidden ? clearInterval(timer) : play(); }
      cleanup.push(() => document.removeEventListener("visibilitychange", onVis));
    }

    // images fade in once loaded (no pop-in)
    $$("#app img[loading=lazy]").forEach(im => { if (im.complete) return; im.classList.add("ld"); const d = () => im.classList.remove("ld"); im.addEventListener("load", d, { once: true }); im.addEventListener("error", d, { once: true }); });

    // contact: switch the map between locations
    const locs = $$(".loc");
    if (locs.length) {
      const pick = n => { const l = LOCS[n]; locs.forEach((x, k) => { x.classList.toggle("on", k === n); x.setAttribute("aria-selected", k === n); });
        const f = $("#map"); f.src = mapSrc(l); f.title = "Map of " + l.name; $("#map-open").href = dirHref(l); };
      locs.forEach((el, n) => { el.onclick = e => { if (e.target.closest("a")) return; pick(n); }; el.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(n); } }; });
    }

    // finder
    const f = $("#finder");
    if (f) {
      const tr = $("#f-tri", f), t = $("#f-ti", f);
      const upd = () => { $("#f-tr", f).textContent = tr.value + " TR"; $("#f-t", f).textContent = t.value + " °C"; $("#f-res", f).innerHTML = finderResults(+tr.value, +t.value); };
      tr.oninput = t.oninput = upd;
      $$(".chips button", f).forEach(b => b.onclick = () => {
        const el = $("#" + b.parentElement.dataset.t, f); el.value = b.dataset.v; upd();
        $$("button", b.parentElement).forEach(x => x.classList.toggle("on", x === b));
      });
      const clr = e => $$(".chips button.on", f).forEach(x => { if ($("#" + x.parentElement.dataset.t, f) === e.target) x.classList.remove("on"); });
      tr.addEventListener("input", clr); t.addEventListener("input", clr);
    }

    // product load check
    const lc = $("#loadchk");
    if (lc) {
      const r = $("#lc-r"), min = +lc.dataset.min, max = +lc.dataset.max;
      const upd = () => { const v = +r.value, ok = v >= min && v <= max; $("#lc-v").textContent = v; $("#lc-u").style.left = `calc(${v / 4}% - 2px)`;
        const m = $("#lc-m"); m.style.color = ok ? "var(--ok)" : "var(--warn)"; m.textContent = ok ? `Yes, this range covers ${v} TR.` : "Outside this range. See the other families, or ask us about multiple units."; };
      r.oninput = upd; upd();
    }

    // pillars tabs
    const pt = $$("[data-pillar]");
    pt.forEach(b => b.onclick = () => {
      const p = D.PILLARS[+b.dataset.pillar]; pt.forEach(x => x.classList.toggle("on", x === b));
      const el = $("#pillar"); el.innerHTML = `<div class="ico">${p.i}</div><div><h3>${esc(p.t)}</h3><p>${esc(p.p)}</p></div>`;
      el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
    });

    // accordions
    $$(".acc > button").forEach(b => b.onclick = () => { const a = b.parentElement, o = a.classList.toggle("open"); b.setAttribute("aria-expanded", o); });

    // enquiry form
    const form = $("#enq");
    if (form) $$("input,select,textarea", form).forEach(el => el.addEventListener("input", () => { el.classList.remove("bad"); const s = $(`[data-e=${el.name}]`, form); if (s) s.textContent = ""; }));
    if (form) form.onsubmit = e => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(form).entries()), err = {};
      ["company", "person", "address"].forEach(k => { if (!v[k].trim()) err[k] = "Required"; });
      if (!/^[+\d][\d\s-]{7,}$/.test(v.phone.trim())) err.phone = "Enter a valid phone number";
      if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) err.email = "Enter a valid email";
      if (!v.req.trim()) err.req = "Please describe your requirement";
      $$("[data-e]", form).forEach(s => { s.textContent = err[s.dataset.e] || ""; const i = $(`[name=${s.dataset.e}]`, form); i.classList.toggle("bad", !!err[s.dataset.e]); });
      if (Object.keys(err).length) { const first = $(".bad", form); if (first) first.focus(); return; }
      const body = `Company: ${v.company}\nContact person: ${v.person}\nAddress: ${v.address}\nCountry: ${v.country}\nPhone: ${v.phone}\nEmail: ${v.email}\n\nRequirement:\n${v.req}`;
      location.href = `mailto:${D.EMAIL}?subject=${encodeURIComponent("Chiller enquiry from " + v.company)}&body=${encodeURIComponent(body)}`;
      const box = $("#formbox"); box.innerHTML = "";
      const ok = document.createElement("div"); ok.className = "ok";
      ok.innerHTML = "<b>Almost done.</b> "; ok.append(`Thanks, ${v.person}. Your email app should now open with the enquiry ready to send. If it did not, write to ${D.EMAIL} or call ${D.PHONE} / ${D.PHONE2}.`);
      box.append(ok);
    };
  }

  chrome();
  addEventListener("hashchange", render);
  render();
})();
