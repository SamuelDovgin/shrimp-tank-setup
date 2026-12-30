const D = {
  sections:[
    {group:"Start here",items:[
      ["home","🏡","Overview","Research hub and field guide"],
      ["ideal","🏆","Ideal setup","The selected low-tech planted display"],
      ["maintenance","🗓️","Maintenance guide","Exact routine for the selected tank"],
      ["builder","🛒","Tank builder & value","Budget configurations and shopping checklist"]]},
    {group:"Research topics",items:[
      ["tanks","🫙","Tank size & shape","Size, footprint and stability"],
      ["shrimp","🦐","Shrimp & color","Species and display varieties"],
      ["plants","🌱","Plants & carpet","Foreground, marimo and plant roles"],
      ["substrate","🪨","Substrate & aquascape","Gravel, soil, rocks and wood"],
      ["filtration","🫧","Filtration & equipment","Shrimp-safe circulation and hardware"],
      ["lighting","💡","Light, CO₂ & nutrients","Plant nutrition and low-tech settings"],
      ["cycling","🦠","Cycling & microbiology","Fishless cycling, biofilter and biofilm"],
      ["water","💧","Water chemistry & minerals","Calcium, magnesium, GH, KH, pH"],
      ["nutrition","🍃","Feeding & biofilm","Natural food and supplemental diet"],
      ["health","🔎","Health & troubleshooting","Problems, pests and biosecurity"],
      ["vacation","🧳","Vacation & automation","Tested multiweek readiness"]]},
    {group:"Lab & evidence",items:[
      ["tools","🧮","Calculators","Water, substrate, energy and mineral math"],
      ["journal","📒","My aquarium","Local test log, notes and backup"],
      ["experiments","🧪","Experiments","Controlled observations and decision log"],
      ["archive","📚","Research archive","Searchable citations and research briefs"]]}
  ],
  targets:[
    ["Temperature","68–75°F / 20–24°C","Prefer ~70–73°F; stable and cool enough for marimo. Check real overnight temperature."],
    ["pH","6.8–7.8","Operational starting band for Neo; prioritize breeder/source matching, not precision chasing."],
    ["General hardness","6–10 dGH","Calcium + magnesium equivalents; measure source water first."],
    ["Carbonate hardness","2–6 dKH","Buffering/alkalinity; avoid abrupt correction."],
    ["Ammonia / nitrite","0 detectable","Resolve any detectable amount; no livestock during cycling."],
    ["Nitrate","Prefer <10–20 mg/L","Use trend, baseline source nitrate and health; not a universal toxicity threshold."],
    ["Disinfectants","0 detectable","Condition all tap water; avoid chlorine/chloramine exposure."],
    ["Conductivity / TDS","Establish stable baseline","Trend only, not a measure of calcium or proof of safety."]
  ],
  shopping:[
    ["Tank","Aqueon 20-gallon long, rimmed glass or equivalent","1",30,65,"30¼ × 12½ × 12¾ in example. Measure stand first."],
    ["Lid","Aqueon Versa-Top 30 × 12 in (verify fit)","1",18,35,"Leave air-line passage and ventilation."],
    ["Filter","Aquarium Co-Op medium coarse sponge + Tetra Whisper 20, tubing/check valve","1 set",22,45,"Size for circulation; choose an adjustable quiet pump."],
    ["Light","hygger HG978 26 W (30–36 in) or comparable dimmable LED + timer","1",30,65,"Moderate light, six hours/day initially."],
    ["Substrate","Aqua Natural Diamond Black 1–2 mm gravel (verify inertness)","~10–13 L (likely 1–2 × 20 lb)",25,55,"2 in average bed; actual fill depends on footprint."],
    ["Hardscape","Known-origin inert lava/slate + aquarium driftwood","2–4 stones, 1 wood",18,40,"Soak/test separately; preserve foreground and filter access."],
    ["Carpet","Marsilea hirsuta tissue culture","4–6 cups",35,72,"Plant separated small plugs; buy fewer if budget allows slower fill."],
    ["Other plants","Anubias nana petite, Java moss, Cryptocoryne wendtii, optional Salvinia","2, 1, 2–3, small portion",25,55,"Rhizomes exposed, moderate background and limited floaters."],
    ["Marimo","Genuine Aegagropila linnaei","2–3 balls",12,30,"Conditional: verify legal traceable source and current invasive alert."],
    ["Test kit","API Freshwater Master + API GH/KH liquid kits","1 set",42,65,"Thermometer and conductivity meter as appropriate."],
    ["Supplies","Conditioner, root tabs, complete food, dedicated bucket/siphon","1 set",25,45,"No soap or concentrated mineral/medication dosing."],
    ["Livestock","Fire Red Neocaridina davidi, same line","10–15",25,60,"After confirmed cycle and maturation; breeder-matched chemistry."]
  ],
  ranks:{
    tanks:[
      ["S","20-gallon long","Best overall display","Long, shallow layout gives carpet space and volume; ~225 lb full for Aqueon example."],
      ["S","10-gallon rectangle","Best compact value","Easy to place, good equipment availability; less dilution and planting area than 20 long."],
      ["A","15-gallon shallow","Elegant compromise","Excellent foreground; less common compatible lids and lights."],
      ["A","29-gallon / 40 breeder","More stable, larger scope","More water and space, but higher cost and maintenance volume; 29 is taller."],
      ["B","6–8-gallon cube","Small display","Good looks, less footprint and error tolerance; may need more frequent top-offs."],
      ["B","5-gallon rectangle","Only if space constrained","Doable mature colony; reduced margin for feeding or temperature mistakes."],
      ["C","2–3-gallon nano","High attention per gallon","Small shifts are magnified; limited equipment and carpet area."],
      ["D","<2 gallon / bowl","Not for this project","Poor safety margin and difficult reliable filtration."]
    ],
    shrimp:[
      ["S","Neocaridina davidi","Fire red, blue dream, yellow, orange","Colorful, accessible, relatively broad chemistry; freshwater reproduction is incidental, not a goal."],
      ["A","Amano · Caridina multidentata","Larger translucent grazer","Good display alternative if you prefer no freshwater recruitment; larger and less colorful."],
      ["B","Crystal / Bee Caridina","Patterned specialist","Beautiful but often requires acidic low-KH RO + active soil and more precise prep."],
      ["B","Ghost shrimp","Inexpensive, translucent","Trade identification varies; some lookalikes may not be appropriate tankmates."],
      ["C","Bamboo / vampire shrimp","Filter-feeding specialists","Need suitable current and suspended food; not a simple grazing display."],
      ["D","Sulawesi shrimp","Warm-water specialist","Chemistry/temperature incompatible with easy cool-marimo design."]
    ],
    colors:[
      ["S","🔴 Fire Red / Bloody Mary","High contrast","Visible against green carpet and black substrate; same species, choose one stable line."],
      ["S","🟡 Yellow / Golden Back","High contrast","Bright against dark and green; same care as Neocaridina."],
      ["A","🟠 Orange / Sunkist","Warm accent","Visible, softer against warm wood."],
      ["A","🔵 Blue Dream","Cool accent","Beautiful but darker individuals may blend into dark substrate."],
      ["B","⚪ Snowball / white varieties","Subtle contrast","Verify species with breeder; some white lines differ in taxonomy."],
      ["B","🟢 Green Jade / 🟤 chocolate","Natural palette","Less visible against green or dark backdrop."],
      ["B","🌈 Mixed colors","Varied first generation","Crosses can produce less predictable wild-type colors over generations."]
    ],
    carpet:[
      ["S","Marsilea hirsuta / crenata","Slow clover carpet","Best low-trim compromise; root tabs, plant plugs, expect weeks/months and variable height."],
      ["A","Dwarf sagittaria","Grassy runner carpet","Easy low-tech spread; can become taller and invade other zones."],
      ["A","Helanthium tenellum","Small grassy runner","Can work without CO₂; medium light and nutrient roots."],
      ["B","Monte Carlo","Dense round-leaf lawn","Possible without CO₂ but inconsistent compactness, moderate/higher light and patience."],
      ["B","Dwarf hairgrass / microsword","Fine grassy texture","Slow establishment, needs good substrate-level light; may struggle without CO₂."],
      ["B","Cryptocoryne parva","Short rosettes","Very slow, not rapid lawn coverage."],
      ["C","Pearlweed","Trimmed green carpet","Easy stem plant but frequent clipping/replanting to keep it short."],
      ["D","HC Cuba / Glossostigma","Competition-style lawn","Higher intensity and CO₂ requirements conflict with easy maintenance."]
    ],
    plants:[
      ["S","Anubias nana petite","Slow epiphyte","Tie/glue rhizome to wood or lava; no buried rhizome; broad grazing leaves."],
      ["S","Java moss","Refuge and biofilm","Attach to hardscape; occasional thinning and debris removal."],
      ["S","Marimo","Required sculptural accent","Genuine algae ball only from safe, compliant source; shaded/cool edge."],
      ["A","Cryptocoryne wendtii","Midground structure","Root tabs in inert bed; transition melt possible, new growth matters."],
      ["A","Java fern / Bucephalandra","Slow epiphytes","Good shade plants; Buce often more costly, slower."],
      ["A","Salvinia / frogbit","Floating nutrient capture","Thin regularly to preserve carpet light, oxygen exchange and plant access."],
      ["B","Vallisneria / water wisteria","Fast background","Useful uptake and shelter, more runner/trimming work."],
      ["B","Rotala / Ludwigia","Stem color","Frequent trimming; red coloration often wants stronger light."],
      ["C","Duckweed","Rapid uptake","Difficult to remove, can blanket carpet light."]
    ],
    substrate:[
      ["S","Rounded dark inert fine gravel / coarse sand","1–3 mm","Stable water chemistry; anchors Marsilea; targeted root tabs. Test material."],
      ["A","Inert planted porous gravel","Plant-friendly","Useful anchoring; premium price and dusty variants; no inherent shrimp miracle."],
      ["B","Fine sand","Minimal visible debris trapping","Compaction and anchoring may limit rooted carpet; avoid excessively deep beds."],
      ["B","Active aquasoil","Nutrients + buffering","Great for bee shrimp and demanding plants, but may shift KH/pH and release ammonia; eventually exhausts."],
      ["C","Dirted/Walstad bed","Potential low-input ecosystem","More startup and cap integrity uncertainty; disturbance can release organics."],
      ["D","Unidentified decorative gravel","Unknown mineral/coating","Avoid mystery material, coatings, sharp edges."]
    ],
    rocks:[
      ["S","Known inert lava rock / slate","Dark texture","Good visual contrast and grazing surface; verify inertness, rinse, avoid sharp edges."],
      ["S","Aquarium driftwood / spider wood","Natural centerpiece","Supports epiphytes/biofilm; may release tannins and float initially."],
      ["A","Dragon / Ohko stone","Textured ridge","Clean mud from pockets; test actual rock, anchor securely."],
      ["A","Granite / quartz","Predictable if known source","Rinse and verify no contaminants; attractive simple lines."],
      ["B","Cholla wood","Porous shelter","Decomposes with time and collects debris; optional."],
      ["C","Seiryu / limestone / crushed coral","Carbonate release","Can raise hardness/alkalinity; useful only intentionally after tests."],
      ["D","Found or unknown ore / painted rock","Unverified material","Metal contaminants, paint or pH effects; avoid."]
    ],
    filters:[
      ["S","Air-driven sponge","Default","Affordable, reusable media, constant aeration and no exposed motor intake; visible and bubbling."],
      ["A","Dual sponge / two positions","Extra circulation","Accessible backups and alternating cleanings; more visual bulk; same pump is not independent redundancy."],
      ["A","Guarded hang-on-back","Cleaner interior","Prefilter intake, reusable media, gentle return; check restart, clogging and evaporation."],
      ["A","Hamburg mattenfilter","Large biofilm area","Safe when built correctly; takes up interior space."],
      ["B","Guarded internal power filter","Compact","Confirm no small gaps, gentle flow, easy media access."],
      ["B","Guarded canister","Minimal visual equipment","Good media capacity, higher cost/hose and seal maintenance; intake sponge mandatory."],
      ["C","Undergravel","Substrate-dependent","May conflict with rooted carpet and difficult deeper maintenance."],
      ["D","Filterless","Not chosen","Lower margin for oxygen/processing disturbances; cannot guarantee maintenance-free."]
    ],
    light:[
      ["S","Dimmable planted LED + timer","Predictable","Full footprint coverage and moderate intensity; start 6 hours then observe."],
      ["A","Low-tech moderate fixed LED","Good value","Use an external timer; avoid overly intense lights."],
      ["B","Smart ramping/sunset light","Aesthetic upgrade","Convenient but pay for measured light/coverage first."],
      ["C","High PAR + pressurized CO₂","Tighter carpets possible","More cost, monitoring, growth/trimming and failure modes."],
      ["D","DIY fluctuating CO₂ / liquid carbon shortcut","Poor fit","Inconsistent or potentially harmful; not equivalent to stable CO₂."]
    ],
    upkeep:[
      ["S","Conservative stocking + mature filter","Protect safety margin","Low bioload, effective aeration and repeated testing."],
      ["S","Lid + timed lighting","Passive automation","Reduces evaporation, limits algae/light variation."],
      ["S","Slow carpet and epiphytes","Reduce trimming","Marsilea, Anubias, moss with a little fast uptake."],
      ["A","Preportioned food + caretaker","Travel plan","Check temperature, bubbles, power and water level; avoid excess feed."],
      ["A","Battery backup air","Failure resilience","Test runtime and automatic cutover; maintain batteries."],
      ["B","Auto top-off with low-mineral water","Optional","Useful for substantial measured evaporation; test sensor/failure and overflow risks."],
      ["B","Tested automatic feeder","Optional","Often overfeeds tiny shrimp tanks; use only if validated dosage."],
      ["D","Vacation blocks / no checks for weeks","Not recommended","Risk of fouling, heat, power and evaporation failure."]
    ]
  },
  notes:{
    "biology":{title:"Shrimp biology, minerals & biofilter",icon:"🦐",desc:"Species choices, calcium and magnesium, cycling, water targets and scientific/husbandry source notes."},
    "plants":{title:"Plants, carpets & marimo",icon:"🌱",desc:"Carpet difficulty, plant nutrition, light and official invasive-species guidance."},
    "hardware":{title:"Hardware, substrate & upkeep",icon:"🫧",desc:"Equipment design, costs, rocks, practical comparisons and maintenance evidence."},
    "local-water-health":{title:"Local water, health & community experiences",icon:"💧",desc:"Municipal reports, health literature, Reddit maintenance reports, and their limitations."},
    "product-candidates":{title:"Equipment candidates & price snapshots",icon:"🛒",desc:"Specific equipment sizes, manufacturer specifications, observed retailer prices and compatibility caveats."},
    "plant-science":{title:"Plant science & Illinois marimo status",icon:"🔬",desc:"Marimo physiology, aquatic nitrogen uptake, carbon/light limits, and official Illinois invasive-species resources."},
    "nutrition-welfare":{title:"Nutrition, welfare & copper",icon:"🍃",desc:"Direct Neocaridina nutrition papers and practical feeding, stocking, molt and copper guidance."},
    "science":{title:"Scientific paper briefs",icon:"🔬",desc:"Primary findings and limitations of relevant aquarium microbiology, biofilm, and mineral physiology."}
  }
};
