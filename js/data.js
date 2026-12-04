/* Hiver Aircon site content. Text is taken from the live hiver.co.in pages;
   images live in /images (downloaded from the same site). */
window.HIVER = (function () {
  const PHONE = "+91 97731 59000";
  const PHONE_TEL = "+919773159000";
  const PHONE2 = "+91 73049 88179";
  const PHONE2_TEL = "+917304988179";
  const EMAIL = "sales@hiver.co.in";

  const APPS = [
    ["Chemical and Pharmaceuticals", "🧪"], ["Engineering and Industrial", "🏭"],
    ["Commercial and Institutional", "🏢"], ["Aeronautical Testing Facility", "✈️"],
    ["Defense Laboratory Testing Facility", "🛡️"], ["Computer Chip Manufacturing", "💾"],
    ["Injection Molding Machines", "⚙️"], ["Food and Beverage Industry", "🥛"],
    ["Dye and Pigment Manufacturing", "🎨"], ["Induction Hardening Machines", "🔥"]
  ];

  const COMMON = [
    "Lower total cost of ownership through design simplicity and reliability",
    "Multiple refrigeration circuits for part-load efficiency and back-up",
    "Compact and service-friendly layout"
  ];

  const PRODUCTS = [
    { id: "air-cooled-scroll", group: "Air-cooled chillers", name: "Air-Cooled Scroll Chillers",
      short: "10 to 90 TR with hermetic scroll compressors.", minTR: 10, maxTR: 90, minC: -10, maxC: 20,
      refr: "R134a, R404a, R407c, R410a",
      img: "air-cooled-scroll-chillers.jpg",
      gallery: ["air-cooled-scroll-chillers-2.jpg", "air-cooled-scroll-chillers-3.png", "air-cooled-scroll-chillers-6.png", "air-cooled-scroll-chillers-7.png", "air-cooled-scroll-chillers-8.png"],
      intro: "Air-cooled scroll chillers for comfort and process cooling, popular in hotels, offices, hospitals and industries.",
      build: "DX evaporator, air-cooled condenser with fan and multiple hermetic scroll compressors.",
      series: [["Single compressor", "AO1QM3XX"], ["Dual compressor", "AO2QM3XX"], ["Multiple compressor", "AO4QM3XX"]],
      feats: [...COMMON, "Direct-drive, low-speed (3600 rpm) scroll compressors with only two rotating parts", "Compressor profiles optimised for chilled-water and process duty"] },
    { id: "air-cooled-screw", group: "Air-cooled chillers", name: "Air-Cooled Screw Chillers",
      short: "30 to 400 TR with semi-hermetic screw compressors.", minTR: 30, maxTR: 400, minC: -10, maxC: 20,
      refr: "R134a",
      img: "air-cooled-chillers.jpg",
      gallery: ["air-cooled-chillers-1.jpg", "air-cooled-screw-chillers-1.png", "air-cooled-screw-chillers-2.png"],
      intro: "Air-cooled screw chillers for virtually any application needing precise temperature control, from hotels and hospitals to heavy industry.",
      build: "DX or flooded evaporator, air-cooled condenser with fan, electronic expansion valve and multiple semi-hermetic screw compressors.",
      series: [["Single compressor", "AE1QP3XX"], ["Dual compressor", "AE2QP3XX"], ["Multiple compressor", "AE4QP3XX"]],
      feats: [...COMMON, "Direct-drive, low-speed (3600 rpm) compressors with only one rotating part", "Variable frequency drive option", "User-friendly graphical display", "Easy BMS interface through standard protocols"] },
    { id: "water-cooled-scroll", group: "Water-cooled chillers", name: "Water-Cooled Scroll Chillers",
      short: "12 to 100 TR, comfort and process cooling.", minTR: 12, maxTR: 100, minC: -10, maxC: 20,
      refr: "R134a, R22, R404a, R407c, R410a",
      img: "water-cooled-scroll-chillers-New2.jpg",
      gallery: ["water-cooled-scroll-chillers-3.jpg", "water-cooled-scroll-chillers-4.png", "water-cooled-scroll-chillers-5.png", "water-cooled-scroll-chillers-6.png", "water-cooled-scroll-chillers-7.png"],
      intro: "Water-cooled scroll chillers for comfort and process cooling in hotels, offices, hospitals and industries.",
      build: "Multiple hermetic scroll compressors with multiple refrigeration circuits, compact and service-friendly.",
      series: [["Single compressor", "WO1QM3XX"], ["Dual compressor", "WO2QM3XX"], ["Multiple compressor", "WO4QM3XX"]],
      feats: [...COMMON, "Direct-drive, low-speed (3600 rpm) scroll compressors with only two rotating parts", "Comfort air-conditioning and process duty"] },
    { id: "water-cooled-screw", group: "Water-cooled chillers", name: "Water-Cooled Screw Chillers",
      short: "30 to 400 TR for heavy comfort and process loads.", minTR: 30, maxTR: 400, minC: -10, maxC: 20,
      refr: "R134a",
      img: "water-cooled-screw-chillers-2.jpg",
      gallery: ["water-cooled-screw-chillers.jpg", "water-cooled-screw-chillers-3.png", "water-cooled-screw-chillers-4.png", "water-cooled-screw-chillers-5.png", "water-cooled-screw-chillers-6.png"],
      intro: "Water-cooled screw chillers for hotels, offices, hospitals and heavy industries.",
      build: "Semi-hermetic screw compressors with multiple refrigeration circuits.",
      series: [["Single compressor", "WE1QP3XX"], ["Dual compressor", "WE2QP3XX"], ["Multiple compressor", "WE4QP3XX"]],
      feats: [...COMMON, "Direct-drive, low-speed (3600 rpm) compressors with only one rotating part", "Comfort air-conditioning and process duty"] },
    { id: "methanol-brine", group: "Low temperature brine chillers", name: "Methanol Brine Chillers",
      short: "0 to minus 70 °C, 10 to 400 TR, water-cooled screw.", minTR: 10, maxTR: 400, minC: -70, maxC: 0,
      refr: "R134a, R22, R23, R404a, R407c",
      img: "methanol-brine-chiller.png",
      gallery: ["methanol-brine-chiller-4.jpg", "methanol-brine-chiller-5.jpg", "low-temperature-brine-chillers.jpg"],
      intro: "Low-temperature methanol brine water-cooled screw chillers for chemical, pharmaceutical and other process cooling down to ultra-low temperatures.",
      build: "DX or flooded evaporator, shell-and-tube condenser, electronic expansion valve and screw compressors. Methanol is flammable, so the chiller is always supplied as two separate skids: refrigeration and brine.",
      series: [["Single compressor", "BE1QP3XX"], ["Dual compressor", "BE2QP3XX"], ["Multiple compressor", "BE4QP3XX"]],
      feats: [...COMMON, "Electronic expansion valves hold precise refrigerant flow at full and part load", "Two-skid design for safe handling of flammable methanol brine"] },
    { id: "meg-brine", group: "Low temperature brine chillers", name: "Monoethylene Glycol (MEG) Brine Chillers",
      short: "0 to minus 40 °C, 10 to 400 TR, single skid.", minTR: 10, maxTR: 400, minC: -40, maxC: 0,
      refr: "R134a, R22, R404a, R407c",
      img: "monoethylene-glycol-brine-chiller.png",
      gallery: ["monoethylene-glycol-brine-chiller-new1.jpg", "monoethylene-glycol-brine-chiller-new2.jpg", "monoethylene-glycol-brine-chiller-4.jpg", "monoethylene-glycol-brine-chiller-1.png", "monoethylene-glycol-brine-chiller5.png", "monoethylene-glycol-brine-chiller6.png"],
      intro: "Low-temperature MEG brine water-cooled screw chillers for chemical, pharmaceutical and other process cooling applications.",
      build: "DX or flooded evaporator, shell-and-tube condenser, electronic expansion valve and screw compressors. MEG is non-flammable, so the chiller is supplied as a single refrigeration skid.",
      series: [["Single compressor", "BE1QP3XX"], ["Dual compressor", "BE2QP3XX"], ["Multiple compressor", "BE4QP3XX"]],
      feats: [...COMMON, "Electronic expansion valves hold precise refrigerant flow at full and part load", "Single-skid design for simpler installation"] },
    { id: "process-water", group: "Industrial process water chillers", name: "Industrial Process Water Chillers",
      short: "1 to 400 TR, scroll or screw, air or water cooled.", minTR: 1, maxTR: 400, minC: 1, maxC: 20,
      tempNote: "chilled water duty (above 0 °C)", refr: "R134a, R404, R407c, R410a",
      img: "industrial-process-water-chillers-2.jpg",
      gallery: ["industrial-process-water-chillers-4.jpg", "air-cooled-scroll-chillers-2.jpg"],
      intro: "Scroll and screw type air-cooled and water-cooled process water chillers. Chilled water is a necessity for many industrial processes.",
      build: "Compact scroll and screw air-cooled and water-cooled units that install easily on site.",
      series: [["Single compressor", "HIS"], ["Dual compressor", "HID"], ["Multiple compressor", "HIM"]],
      feats: [...COMMON, "Air-cooled or water-cooled, scroll or screw", "Compact units that are easy to install"] }
  ];

  const SERVICES = [
    { id: "installation", name: "Installation and Commissioning", short: "Installation, testing and commissioning of chillers.",
      img: "installation-and-commissioning-1.jpg", icon: "🛠️", gallery: [],
      body: ["Hiver specialises in installation, testing and commissioning of air-conditioning and refrigeration plants, including our own chillers.", "Our team follows our own standard guidelines while executing installation, testing and commissioning, and trained specialists carry out the work on site."],
      points: ["Installation", "Testing", "Commissioning", "Trained site specialists"] },
    { id: "amc", name: "Annual Maintenance Contract", short: "Comprehensive (CAMC) and non-comprehensive (LAMC) contracts.",
      img: "amc-1.jpg", icon: "📅", gallery: ["amc-2.jpg", "annual-maintenance-contract-service.jpg"],
      body: ["Hiver provides preventive maintenance and periodic servicing for air-conditioning and refrigeration plants.", "Two types of Annual Maintenance Contract are offered: Comprehensive (CAMC) and Non-Comprehensive (LAMC). Ask us for the exact scope of each."],
      acc: [["Comprehensive AMC (CAMC) covers", ["Chillers and heat pumps maintained through the year (24x7, 365 days)", "Yearly check and setting of expansion valves", "Check of microprocessor function and control test", "Check and calibration of flow switches", "Quarterly check of antifreeze setting", "Check of LP/HP cut-out switches, replaced if defective", "All breakdowns, including compressor failure", "Filter drier core check and replacement if needed", "Quarterly cleaning of the electrical panel with an air blower", "Rewinding of fan and compressor motors"]]],
      points: ["CAMC", "LAMC", "24x7 breakdown cover (CAMC)"] },
    { id: "retrofits", name: "Repairing, Retrofits and Modernize", short: "Give older chillers new life.",
      img: "repair-retrofit.jpg", icon: "🔧", gallery: ["repair-retrofit-1.jpg", "repairing.jpg"],
      body: ["Hiver repairs, retrofits and modernises all types of air-conditioning and refrigeration plants, including our own chillers.", "All equipment ages, but older chillers can still benefit. Modernisation, retrofit, repair and optimisation services add value in several ways."],
      points: ["Maximum system efficiency and comfort", "Higher value of building or factory assets", "Lower operating and maintenance costs", "Longer equipment life"] },
    { id: "services", name: "Comprehensive Range of Services", short: "Inspection, repairs, retrofits and more for all chillers.",
      img: "comprehensive-range-of-technical-services.jpg", icon: "📋", gallery: ["comprehensive-range-of-technical-services-1.jpg"],
      body: ["A team of trained specialists provides a comprehensive range of technical services in support of all types of chillers.", "Services include inspection, repairs and retrofits for air-cooled and water-cooled chillers, modular chillers and heat pumps, and low-temperature brine chillers."],
      points: ["Service inspection", "Service repairs", "Service retrofits", "All chiller types"] },
    { id: "rental", name: "Rental Chiller Services", short: "Rental chillers available across India.",
      img: "Rental-Chiller-Services.jpg", icon: "🚚", gallery: ["Rental-Chiller-Services-1.jpg", "rental-services.jpg"],
      body: ["Hiver offers cooling solutions for unexpected equipment failure, planned shutdowns and many other situations. Rental equipment is available throughout India, so businesses in different locations can access it easily.", "The range includes air-cooled and water-cooled screw chillers and low-temperature brine chillers, suggested to suit your load, with the necessary ancillary components for a smooth installation."],
      points: ["Unexpected equipment failure", "Planned shutdown", "Production shortfalls", "Inlet air cooling", "Production bottlenecks", "Storage tank pressure control", "Capital funding shortage"] }
  ];

  const PILLARS = [
    { k: "Approach", i: "🧭", t: "We define the standard, not just follow it", p: "We work with building and industry owners to set measurable, year-over-year goals. From a first energy audit to a full performance review, we choose the method that fits the site." },
    { k: "Innovation", i: "💡", t: "Innovation starts with the customer's need", p: "Every design begins with what the customer's process requires. Our equipment is built for comfort, efficiency and reliability, and improved with each project." },
    { k: "Sustainability", i: "🌱", t: "Efficient plants that last", p: "We help organisations meet their sustainability goals with efficient systems and measurable results that hold up over the long term." },
    { k: "Energy", i: "⚡", t: "Cutting through energy complexity", p: "We guide customers through energy management, from defining goals to combining systems and services into one unified, easy-to-run solution." },
    { k: "Connected", i: "📡", t: "Connected building and industry solutions", p: "Save energy, save money, keep people comfortable and increase uptime. Centralised engineering gives you the data you need to make better decisions." }
  ];

  const DIVS = [
    ["01", "Sales and Marketing", "Understanding your load and recommending the right system.", "about"],
    ["02", "Manufacturing, R&D", "Designing and building chillers at our Nashik plant.", "products"],
    ["03", "After-Sales Services", "Installation, maintenance, repair and retrofits.", "installation"],
    ["04", "Parts and Supplies", "Genuine spares for Hiver and other chiller brands.", "parts"],
    ["05", "Rental Chiller Services", "Cooling on hire across India.", "rental"]
  ];

  const HERO = [
    { img: "slider1.jpg", title: "Energy efficient air-cooled screw and scroll chillers", link: "air-cooled-scroll" },
    { img: "slider6.jpg", title: "Energy efficient water-cooled screw and scroll chillers", link: "water-cooled-scroll" },
    { img: "slider8.jpg", title: "Energy efficient low-temperature brine chillers", link: "methanol-brine" },
    { img: "slider15.jpg", title: "Energy efficient industrial process water chillers", link: "process-water" }
  ];

  const CLIENTS = [1,2,3,4,5,6,7,9,10,11,12,13,14,15,16,18,19,21,22,23,24,27,28,30,31,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54].map(n => "clients/" + n + ".jpg");

  const PARTS_GALLERY = ["apare-parts.jpg", ...[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,22,23,24,25,26,27,28,29,30,31,32,35,36,37,38,39,40,41].map(n => "apare-parts-" + n + ".jpg"), ...[42,43,44,45,46,47,48,49,50,51,52].map(n => "sapare-parts-" + n + ".jpg")];

  const COUNTRIES = ["India", "Bangladesh", "Bhutan", "Nepal", "Sri Lanka", "United Arab Emirates", "Saudi Arabia", "Oman", "Kenya", "Other"];

  return { PHONE, PHONE_TEL, PHONE2, PHONE2_TEL, EMAIL, APPS, PRODUCTS, SERVICES, PILLARS, DIVS, HERO, CLIENTS, PARTS_GALLERY, COUNTRIES };
})();
