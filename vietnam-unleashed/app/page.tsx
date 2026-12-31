"use client";

import { useMemo, useState } from "react";
import { Compass, MapPin, CalendarDays, Search, Utensils, Mountain, MoonStar, Sparkles, Plane, ArrowUpRight, ChevronDown, Clock3, Menu, X, Route, Waves, Bike, Camera, Heart, ExternalLink, SlidersHorizontal } from "lucide-react";

type Day = { place: string; title: string; image: string; morning: string; afternoon: string; evening: string; tag: string; travel?: string };
const photos = {
  hanoi: "https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?auto=format&fit=crop&w=1400&q=85",
  halong: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=85",
  ninhbinh: "https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&w=1400&q=85",
  danang: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1400&q=85",
  hoian: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=85",
  hue: "https://images.unsplash.com/photo-1570366583862-f91883984fde?auto=format&fit=crop&w=1400&q=85",
  hcmc: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1400&q=85",
  mekong: "https://images.unsplash.com/photo-1513415277900-a62401e19be4?auto=format&fit=crop&w=1400&q=85",
  phongnha: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=85",
  dalat: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85",
  hagiang: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85",
  muine: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=85",
  catba: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=85",
};

const baseDays: Day[] = [
  {place:"Hanoi",title:"Touch down & taste the chaos",image:photos.hanoi,tag:"CITY / FOOD",morning:"Arrive, check into a social hostel and get your bearings around Hoan Kiem Lake.",afternoon:"Walk the Old Quarter, try egg coffee and explore the tiny lanes around the lake.",evening:"Join a street-food crawl: phở, bún chả and bánh mì. Finish with Bia Hoi and rooftop drinks."},
  {place:"Ha Long Bay",title:"Limestone islands & open water",image:photos.halong,tag:"WATER ADVENTURE",travel:"Transfer from Hanoi to Tuan Chau Marina · around 2.5–3 hours",morning:"Head to the marina and board an overnight cruise through the limestone karsts.",afternoon:"Kayak into quiet lagoons, explore a cave and swim where conditions allow.",evening:"Sunset on deck, dinner with the group and a night aboard the boat."},
  {place:"Ninh Binh",title:"The inland Ha Long Bay",image:photos.ninhbinh,tag:"NATURE / HIKE",travel:"Return to the mainland and transfer to Ninh Binh",morning:"Travel to Ninh Binh and check into a countryside homestay.",afternoon:"Take a Trang An sampan boat ride through caves and towering karst scenery.",evening:"Climb the Mua Cave viewpoint if daylight and weather allow, then enjoy a relaxed local dinner."},
  {place:"Da Nang",title:"Beach reset & coastal energy",image:photos.danang,tag:"BEACH / CITY",travel:"Transfer to Hanoi, then fly to Da Nang · allow most of the day",morning:"Travel to the airport and fly south to Da Nang.",afternoon:"Check in, swim at My Khe Beach and recharge after the travel day.",evening:"Seafood dinner by the beach and a low-key night out."},
  {place:"Hoi An",title:"Lanterns, baskets & old-town magic",image:photos.hoian,tag:"CULTURE / FUN",travel:"Da Nang to Hoi An · around 45 minutes",morning:"Explore Hoi An Ancient Town, its yellow lanes, markets and Japanese Covered Bridge.",afternoon:"Take a basket-boat ride through the Cam Thanh coconut forest.",evening:"Try cao lầu, browse the night market and take a lantern boat ride on the river."},
  {place:"Da Nang",title:"Ride the legendary Hai Van Pass",image:photos.danang,tag:"ROAD TRIP / THRILL",morning:"Book a guided motorbike ride (or an easy-rider option) along the Hai Van Pass.",afternoon:"Stop at coastal viewpoints, then explore the Marble Mountains.",evening:"Catch sunset at My Khe and head out for drinks around the riverfront."},
  {place:"Hue",title:"Imperial stories & mountain roads",image:photos.hue,tag:"HISTORY / FOOD",travel:"Da Nang to Hue via the Hai Van route · around 2.5–3 hours",morning:"Travel north along the scenic coast with photo stops.",afternoon:"Explore the Imperial Citadel and choose one royal tomb based on your pace.",evening:"Try bún bò Huế and wander the riverside after dark."},
  {place:"Ho Chi Minh City",title:"Big-city buzz & rooftop nights",image:photos.hcmc,tag:"CITY / NIGHTLIFE",travel:"Fly from Hue or Da Nang to Ho Chi Minh City",morning:"Fly south and check into District 1 or 3.",afternoon:"Explore the central streets, Ben Thanh Market and the city’s café scene.",evening:"Go rooftop-hopping, then discover the food and nightlife around the city centre."},
  {place:"Cu Chi & Ho Chi Minh City",title:"Underground history, then go out",image:photos.hcmc,tag:"HISTORY / CITY",morning:"Take a guided half-day trip to the Cu Chi Tunnels; follow site safety rules.",afternoon:"Return to the city and visit the War Remnants Museum or explore local markets.",evening:"Dinner with the squad and a night around Bui Vien or a quieter cocktail bar."},
  {place:"Mekong Delta",title:"River life & the final chapter",image:photos.mekong,tag:"RIVER / LOCAL LIFE",travel:"Ho Chi Minh City to the Mekong · allow 2–3 hours each way depending on destination",morning:"Leave early for a guided Mekong Delta day trip.",afternoon:"Cruise smaller waterways, visit a local workshop or orchard and enjoy a regional lunch.",evening:"Return to Ho Chi Minh City for your onward flight or final group dinner."},
];
const extraDays: Day[] = [
  {place:"Phong Nha",title:"Into the cave country",image:photos.phongnha,tag:"CAVES / NATURE",morning:"Travel to Phong Nha and settle into a riverside stay.",afternoon:"Explore Paradise Cave or Phong Nha Cave with a local guide.",evening:"Relax by the river and plan tomorrow’s adventure."},
  {place:"Phong Nha",title:"Jungle trails & underground rivers",image:photos.phongnha,tag:"ADVENTURE",morning:"Join a guided trek through the national park.",afternoon:"Choose a permitted cave or river adventure suited to your fitness and budget.",evening:"Dinner at a local homestay and an early night."},
  {place:"Da Lat",title:"Pine forests & waterfall country",image:photos.dalat,tag:"HIGHLANDS",morning:"Travel to Da Lat and explore the cool highland town.",afternoon:"Visit a waterfall and take in the pine-forest scenery.",evening:"Explore the night market and try local snacks."},
  {place:"Da Lat",title:"Canyoning day",image:photos.dalat,tag:"ADRENALINE",morning:"Meet a certified canyoning operator for a full safety briefing.",afternoon:"Rappel, slide and scramble through the canyon on a guided trip.",evening:"Celebrate with a big group dinner and a well-earned rest."},
  {place:"Ha Giang",title:"The mountain loop begins",image:photos.hagiang,tag:"MOTORBIKE EXPEDITION",morning:"Travel to Ha Giang and meet a licensed local guide.",afternoon:"Start the loop with mountain roads, viewpoints and village stops.",evening:"Stay in a local homestay and share dinner with the group."},
  {place:"Dong Van",title:"High passes & unreal viewpoints",image:photos.hagiang,tag:"MOUNTAIN ADVENTURE",morning:"Continue the guided Ha Giang Loop through the karst plateau.",afternoon:"Take in the Ma Pi Leng area and stop at safe viewpoints.",evening:"Overnight in a mountain town; keep the schedule flexible for road conditions."},
  {place:"Ha Giang",title:"Complete the loop",image:photos.hagiang,tag:"ROAD TRIP",morning:"Enjoy the final scenic section with your guide.",afternoon:"Return to Ha Giang city and transfer onward when rested.",evening:"Overnight bus or local stay depending on onward connections."},
  {place:"Cat Ba Island",title:"Island time & Lan Ha Bay",image:photos.catba,tag:"ISLAND / KAYAK",morning:"Transfer to Cat Ba and check into your island stay.",afternoon:"Kayak in Lan Ha Bay with a reputable operator.",evening:"Seafood dinner and a relaxed waterfront evening."},
  {place:"Cat Ba Island",title:"Cliffs, coast & a slow afternoon",image:photos.catba,tag:"CLIMB / BEACH",morning:"Try guided rock climbing with a qualified local operator, if conditions allow.",afternoon:"Beach time or a national-park walk.",evening:"Sunset and a final island dinner."},
  {place:"Mui Ne",title:"Sand dunes & coastal finish",image:photos.muine,tag:"SAND / SEA",morning:"Travel to Mui Ne and visit the white sand dunes.",afternoon:"Try sandboarding with local guidance and explore the red dunes.",evening:"Beachside dinner and sunset to close the trip."},
  {place:"Phu Quoc",title:"Island finale",image:photos.catba,tag:"ISLAND / WATER",morning:"Fly to Phu Quoc if your schedule and budget allow.",afternoon:"Beach time, snorkelling or a boat excursion with a licensed operator.",evening:"Sunset dinner by the water."},
];
const durations = [5,7,10,14,21];
const experiences = [
  {name:"Phở & bún chả crawl",kind:"Food",place:"Hanoi",desc:"Slurp your way through the north’s iconic noodle dishes.",icon:Utensils},
  {name:"Egg coffee stop",kind:"Food",place:"Hanoi",desc:"A rich, creamy local coffee ritual in a tucked-away café.",icon:Utensils},
  {name:"Cao lầu & bánh mì",kind:"Food",place:"Hoi An",desc:"Local noodles and the famously crisp Vietnamese sandwich.",icon:Utensils},
  {name:"Seafood by the beach",kind:"Food",place:"Da Nang",desc:"Pick a lively local seafood spot near My Khe Beach.",icon:Utensils},
  {name:"Bia Hoi streets",kind:"Nightlife",place:"Hanoi",desc:"Join the tiny street-side tables for a social evening.",icon:MoonStar},
  {name:"Rooftop bar crawl",kind:"Nightlife",place:"Ho Chi Minh City",desc:"Cocktails, skyline views and a big-city night out.",icon:MoonStar},
  {name:"Ha Giang Loop",kind:"Adventure",place:"Ha Giang",desc:"A multi-day mountain expedition with a licensed local guide.",icon:Bike},
  {name:"Waterfall canyoning",kind:"Adventure",place:"Da Lat",desc:"Rappelling and natural slides with a certified operator.",icon:Mountain},
  {name:"Kayak the karsts",kind:"Adventure",place:"Ha Long / Lan Ha Bay",desc:"Paddle into lagoons and limestone scenery.",icon:Waves},
  {name:"Sandboarding",kind:"Adventure",place:"Mui Ne",desc:"Slide down the dunes with local guidance.",icon:Mountain},
  {name:"Lantern boat ride",kind:"Experience",place:"Hoi An",desc:"See the old town glow from the Thu Bon River.",icon:Sparkles},
  {name:"Mekong day trip",kind:"Experience",place:"Mekong Delta",desc:"Explore waterways, orchards and riverside communities.",icon:Waves},
  {name:"Cu Chi Tunnels",kind:"Experience",place:"Ho Chi Minh City",desc:"A guided visit to an important historic site.",icon:Compass},
  {name:"Trang An boat ride",kind:"Experience",place:"Ninh Binh",desc:"Glide through caves and dramatic limestone landscapes.",icon:Waves},
];

function makePlan(days: number): Day[] {
  if (days <= 10) return baseDays.slice(0, days);
  if (days <= 14) return [...baseDays, ...extraDays.slice(0, days - 10)];
  if (days <= 21) return [...baseDays, ...extraDays.slice(0, 11)];
  return baseDays;
}

export default function Home() {
  const [days, setDays] = useState(10);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [activeDay, setActiveDay] = useState(1);
  const [saved, setSaved] = useState<number[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const plan = useMemo(() => makePlan(days), [days]);
  const filtered = experiences.filter(x => (filter === "All" || x.kind === filter) && `${x.name} ${x.place} ${x.desc}`.toLowerCase().includes(query.toLowerCase()));
  const selected = plan[Math.min(activeDay - 1, plan.length - 1)];
  const setDuration = (n: number) => { setDays(n); setActiveDay(1); };
  const sidebar = <aside className="sidebar">
    <div className="sidebar-head"><div className="brand-mark"><Compass size={20}/></div><div><b>VIETNAM<br/>UNLEASHED</b><span>THE FRIENDS TRIP EDITION</span></div></div>
    <div className="side-label">YOUR TRIP</div>
    <a className="side-link active" href="#itinerary"><CalendarDays size={17}/> Itinerary <span className="side-count">{days}D</span></a>
    <a className="side-link" href="#destinations"><MapPin size={17}/> Destinations</a>
    <a className="side-link" href="#route"><Route size={17}/> Route map</a>
    <div className="side-label explore-label">EXPLORE AROUND YOU</div>
    <a className="side-link" href="#explore"><Utensils size={17}/> Food & cafés</a>
    <a className="side-link" href="#explore" onClick={() => setFilter("Adventure")}><Mountain size={17}/> Adventure</a>
    <a className="side-link" href="#explore" onClick={() => setFilter("Nightlife")}><MoonStar size={17}/> Nightlife</a>
    <a className="side-link" href="#explore" onClick={() => setFilter("Experience")}><Sparkles size={17}/> Local experiences</a>
    <div className="sidebar-bottom"><div className="side-tip"><Sparkles size={16}/><b>Squad tip</b><p>Keep one flexible day in each region. The best stories rarely happen on a strict schedule.</p></div><div className="side-foot">MADE FOR THE GROUP CHAT <span>✳</span></div></div>
  </aside>;

  return <main className="app-shell">
    {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)}>{sidebar}</div>}
    {sidebar}
    <section className="main-content">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button><div className="crumb">TRAVEL / <b>VIETNAM</b></div><div className="top-actions"><span className="season-pill"><span/> TRIP PLANNER 2027</span><button className="share-button" onClick={() => navigator.clipboard?.writeText(window.location.href)}><ExternalLink size={15}/> Share plan</button></div></header>
      <div className="page-wrap">
        <section className="hero">
          <img src={photos.halong} alt="Limestone islands rising from the water in Ha Long Bay" className="hero-img"/>
          <div className="hero-shade"/>
          <div className="hero-content"><div className="eyebrow"><span/> THE ULTIMATE SQUAD GETAWAY <span/></div><h1>VIETNAM<br/><i>UNLEASHED.</i></h1><p>From misty mountain passes to lantern-lit nights.<br/>One country. One crew. A thousand stories.</p><a href="#itinerary" className="hero-cta">Build your adventure <ArrowUpRight size={17}/></a></div>
          <div className="hero-stamp"><span>THE</span><b>GO<br/>WILD</b><span>TRAVEL CLUB · EST. 2027</span></div>
          <div className="hero-bottom"><span><MapPin size={14}/> VIETNAM · NORTH TO SOUTH</span><span>16°00′N 108°00′E</span></div>
        </section>

        <section className="planner-section" id="itinerary">
          <div className="section-kicker">01 / THE MASTER PLAN</div><div className="section-heading"><div><h2>How long have we got?</h2><p>Pick your days. We’ll shape the adventure.</p></div><div className="plan-meta"><CalendarDays size={16}/> CUSTOM TRIP LENGTH</div></div>
          <div className="duration-row">{durations.map(n => <button key={n} onClick={() => setDuration(n)} className={`duration-card ${days === n ? "chosen" : ""}`}><b>{n}</b><span>DAYS</span>{n === 10 && <em>POPULAR</em>}</button>)}</div>
          <div className="trip-summary"><div className="summary-icon"><Route size={20}/></div><div><b>{days}-day Vietnam adventure</b><span>{days <= 7 ? "A fast-paced taste of the north and central coast." : days === 10 ? "The greatest hits: north, central coast and the south." : days === 14 ? "Add caves, highlands and a little more breathing room." : "The full send: mountain loop, islands, caves and coast."}</span></div><div className="summary-stat"><b>{plan.length}</b><span>PLANNED DAYS</span></div></div>
        </section>

        <section className="itinerary-section">
          <div className="section-kicker">02 / DAY BY DAY</div><div className="section-heading"><div><h2>The adventure, mapped out.</h2><p>Every day has a story. Here’s the plan.</p></div><span className="tiny-note"><Clock3 size={14}/> Flexible timings · Local operators</span></div>
          <div className="itinerary-layout"><div className="day-list">{plan.map((d, i) => <button key={`${d.place}-${i}`} onClick={() => setActiveDay(i + 1)} className={`day-item ${activeDay === i + 1 ? "selected" : ""}`}><span className="day-number">{String(i + 1).padStart(2, "0")}</span><span className="day-place"><b>{d.place}</b><small>{d.title}</small></span><span className="day-arrow">↗</span></button>)}</div>
            <article className="day-detail"><div className="day-image-wrap"><img src={selected.image} alt={selected.place} className="day-image"/><span className="image-tag">{selected.tag}</span><button className={`save-button ${saved.includes(activeDay) ? "is-saved" : ""}`} onClick={() => setSaved(s => s.includes(activeDay) ? s.filter(x => x !== activeDay) : [...s, activeDay])} aria-label="Save day"><Heart size={17} fill={saved.includes(activeDay) ? "currentColor" : "none"}/></button><span className="image-day">DAY {String(activeDay).padStart(2, "0")} / {String(days).padStart(2, "0")}</span></div><div className="day-copy"><div className="day-copy-top"><span className="section-kicker">{selected.place.toUpperCase()} · DAY {activeDay}</span><span className="live-dot">● PLAN READY</span></div><h3>{selected.title}</h3>{selected.travel && <div className="travel-note"><Plane size={14}/>{selected.travel}</div>}<div className="schedule"><div className="schedule-item"><span className="time-icon morning">☀</span><div><small>MORNING</small><p>{selected.morning}</p></div></div><div className="schedule-item"><span className="time-icon afternoon">◒</span><div><small>AFTERNOON</small><p>{selected.afternoon}</p></div></div><div className="schedule-item"><span className="time-icon evening">☾</span><div><small>EVENING</small><p>{selected.evening}</p></div></div></div><div className="day-nav"><button disabled={activeDay === 1} onClick={() => setActiveDay(x => x - 1)}>← Previous day</button><span>{activeDay} of {days}</span><button disabled={activeDay === days} onClick={() => setActiveDay(x => x + 1)}>Next day →</button></div></div></article></div>
        </section>

        <section className="destinations-section" id="destinations"><div className="section-kicker">03 / THE HIT LIST</div><div className="section-heading"><div><h2>Places worth the passport stamp.</h2><p>A whole country of plot twists.</p></div><a className="text-link" href="https://www.google.com/maps/search/Vietnam+travel+destinations" target="_blank" rel="noreferrer">Explore map <ArrowUpRight size={15}/></a></div><div className="destination-grid">{[{name:"Ha Long Bay",region:"THE NORTH",desc:"Kayak through a limestone maze.",image:photos.halong,tag:"WATER ESCAPE"},{name:"Ninh Binh",region:"THE NORTH",desc:"Boat rides, caves and epic hikes.",image:photos.ninhbinh,tag:"KARST COUNTRY"},{name:"Hoi An",region:"CENTRAL COAST",desc:"Lanterns, food and riverside nights.",image:photos.hoian,tag:"AFTER DARK"},{name:"Da Nang",region:"CENTRAL COAST",desc:"Beach days and mountain roads.",image:photos.danang,tag:"COASTAL ENERGY"},{name:"Ha Giang",region:"THE FAR NORTH",desc:"The legendary mountain loop.",image:photos.hagiang,tag:"BIG ADVENTURE"},{name:"Phong Nha",region:"CENTRAL VIETNAM",desc:"Go underground in cave country.",image:photos.phongnha,tag:"UNDERGROUND"}] .map((p) => <a className="destination-card" href={`https://www.google.com/maps/search/${encodeURIComponent(p.name + " Vietnam")}`} target="_blank" rel="noreferrer" key={p.name}><img src={p.image} alt={p.name}/><span className="destination-tag">{p.tag}</span><div className="destination-copy"><small>{p.region}</small><h3>{p.name}</h3><p>{p.desc}</p><span className="destination-open">VIEW PLACE ↗</span></div></a>)}</div></section>

        <section className="map-section" id="route"><div className="section-kicker">04 / THE BIG PICTURE</div><div className="section-heading"><div><h2>North to south. No boring bits.</h2><p>Use the map to explore the main stops and plan your transfers.</p></div></div><div className="map-card"><div className="map-art"><div className="map-grid"/><svg viewBox="0 0 520 570" role="img" aria-label="Illustrative Vietnam route from Hanoi to Ho Chi Minh City"><path d="M278 42 C250 78 310 111 280 148 C255 180 304 214 278 251 C254 287 300 321 274 355 C246 393 285 427 264 462 C248 492 270 522 242 545" className="country-line"/><path d="M278 42 C250 78 310 111 280 148 C255 180 304 214 278 251 C254 287 300 321 274 355 C246 393 285 427 264 462 C248 492 270 522 242 545" className="route-line"/><g className="map-pin" transform="translate(278 42)"><circle r="8"/><text x="17" y="4">HANOI</text></g><g className="map-pin" transform="translate(280 148)"><circle r="7"/><text x="17" y="4">HA LONG BAY</text></g><g className="map-pin" transform="translate(278 251)"><circle r="7"/><text x="17" y="4">NINH BINH</text></g><g className="map-pin" transform="translate(274 355)"><circle r="7"/><text x="17" y="4">DA NANG / HOI AN</text></g><g className="map-pin" transform="translate(264 462)"><circle r="7"/><text x="17" y="4">DA LAT / MUI NE</text></g><g className="map-pin" transform="translate(242 545)"><circle r="8"/><text x="-17" y="-14" textAnchor="end">HO CHI MINH CITY</text></g><text x="65" y="115" className="map-water">GULF OF TONKIN</text><text x="55" y="410" className="map-water">SOUTH CHINA SEA</text></svg><span className="map-caption">ILLUSTRATIVE ROUTE · NOT TO SCALE</span></div><div className="route-stops"><div className="route-stop"><span className="stop-dot north"/><div><small>01 · NORTHERN VIETNAM</small><b>Hanoi → Ha Long Bay → Ninh Binh</b><p>Street food, overnight cruise, caves and karst landscapes.</p></div></div><div className="route-stop"><span className="stop-dot central"/><div><small>02 · CENTRAL VIETNAM</small><b>Phong Nha → Hue → Da Nang → Hoi An</b><p>Cave adventures, imperial history, coastal roads and lantern nights.</p></div></div><div className="route-stop"><span className="stop-dot south"/><div><small>03 · SOUTHERN VIETNAM</small><b>Da Lat → Ho Chi Minh City → Mekong</b><p>Highland thrills, city energy and river life.</p></div></div><a className="map-link" href="https://www.google.com/maps/search/Vietnam+travel+route" target="_blank" rel="noreferrer">Open Vietnam in Google Maps <ArrowUpRight size={15}/></a><p className="map-disclaimer">Long-distance legs are best handled by domestic flights or overnight transport. Actual route depends on your selected days.</p></div></div></section>

        <section className="explore-section" id="explore"><div className="section-kicker">05 / YOUR LOCAL SIDE QUESTS</div><div className="section-heading"><div><h2>Eat, explore, repeat.</h2><p>Search the good stuff around Vietnam.</p></div><span className="explore-count">{filtered.length} IDEAS TO GET YOU STARTED</span></div><div className="explore-tools"><div className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search food, activities, places..."/><kbd>⌕</kbd></div><div className="filter-row"><SlidersHorizontal size={15}/>{["All","Food","Adventure","Nightlife","Experience"].map(f => <button key={f} className={filter === f ? "filter-active" : ""} onClick={() => setFilter(f)}>{f}</button>)}</div></div><div className="experience-grid">{filtered.map((item) => {const Icon = item.icon; return <article className="experience-card" key={item.name}><div className="experience-icon"><Icon size={19}/></div><div className="experience-type">{item.kind.toUpperCase()}</div><h3>{item.name}</h3><p>{item.desc}</p><div className="experience-place"><MapPin size={13}/>{item.place}</div></article>})}{filtered.length === 0 && <div className="no-results">No matches yet. Try another search or category.</div>}</div></section>

        <section className="field-notes"><div className="field-note-copy"><div className="section-kicker">06 / BEFORE YOU GO</div><h2>A little prep.<br/><i>A lot more fun.</i></h2><p>Vietnam rewards curious travellers. Keep your plans flexible, book the big adventure days ahead and leave room for the unexpected.</p><a href="https://vietnam.travel/" target="_blank" rel="noreferrer" className="text-link">Official Vietnam tourism guide <ArrowUpRight size={15}/></a></div><div className="prep-list"><div><span>01</span><b>Get your entry sorted</b><p>Check current visa rules for every traveller’s passport before booking.</p></div><div><span>02</span><b>Move smart</b><p>Use domestic flights for long jumps; book reputable buses, trains and transfers.</p></div><div><span>03</span><b>Adventure responsibly</b><p>Choose licensed guides and check insurance covers motorbikes and adventure sports.</p></div><div><span>04</span><b>Pack for the regions</b><p>Weather varies across the country. Check the forecast for each stop.</p></div></div></section>
        <footer className="footer"><div className="footer-brand"><Compass size={20}/><b>VIETNAM UNLEASHED</b></div><span>BUILT FOR THE GROUP CHAT. MADE FOR THE STORIES.</span><a href="#top" onClick={e => {e.preventDefault(); window.scrollTo({top:0,behavior:"smooth"})}}>BACK TO TOP ↑</a></footer>
      </div>
    </section>
  </main>;
}
