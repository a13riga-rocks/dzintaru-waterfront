const buildings=[
  {
    "id": "1",
    "name": "Производственный корпус с пристройками",
    "area": "1 064,1",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [
      "Производство — 875,3 м²",
      "Технические помещения — 67,9 м²",
      "Административно-бытовая часть — 120,9 м²: раздевалки, душевые, комната отдыха"
    ],
    "plan": "558,96 605,81 605,96 750,96 750,119 730,119 730,200 758,200 758,226 650,226 644,202 597,200 597,175 570,175 558,141",
    "planPin": [
      676,
      161
    ],
    "height": "2,28–4,16 м; основной зал — 3,33 м"
  },
  {
    "id": "2",
    "name": "Производство, склады и администрация",
    "area": "874,4",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [
      "Производство — 451,8 м²",
      "Два склада готовой продукции — 131,3 м²",
      "Административные и вспомогательные помещения — 291,3 м²",
      "Административная часть — двухэтажная"
    ],
    "plan": "386,139 507,139 507,133 533,133 533,240 386,242",
    "planPin": [
      454,
      188
    ],
    "height": "Производство — 4,87 м; склады — 4,23–4,25 м; административная часть — около 2,4–2,55 м"
  },
  {
    "id": "3",
    "name": "Производственные и вспомогательные помещения",
    "area": "556,5",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [],
    "plan": "153,194 240,194 240,184 265,184 265,194 358,194 358,248 312,248 312,261 245,261 245,249 170,249 170,261 153,261",
    "planPin": [
      250,
      222
    ],
    "height": "2,09–4,54 м"
  },
  {
    "id": "4",
    "name": "Складское здание",
    "area": "98,9",
    "unit": "м²",
    "label": "Предварительная площадь",
    "rooms": [
      "Два помещения"
    ],
    "plan": "443,74 535,74 535,94 443,94",
    "planPin": [
      489,
      84
    ],
    "height": "До 3,76 м"
  },
  {
    "id": "5",
    "name": "Здание с частичным вторым этажом",
    "area": "245,9",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [
      "Первый этаж — 148,7 м²",
      "Второй этаж — 97,2 м² (расчётная площадь)"
    ],
    "plan": "199,100 297,100 297,130 199,130",
    "planPin": [
      244,
      114
    ],
    "height": "Первый этаж — 2,42–5,61 м"
  },
  {
    "id": "6",
    "name": "Пустующее здание насосной",
    "area": "10,1",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [],
    "plan": "172,83 198,83 198,100 172,100",
    "planPin": [
      185,
      91.5
    ],
    "height": "3,66 м"
  },
  {
    "id": "7",
    "name": "Проходная",
    "area": "35,9",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [
      "Помещения дежурных"
    ],
    "plan": "622,301 654,301 654,328 622,328",
    "planPin": [
      637,
      315
    ]
  },
  {
    "id": "8",
    "name": "Насосная",
    "area": "55,6",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [],
    "plan": "821,125 844,125 844,155 821,155",
    "planPin": [
      873,
      139
    ],
    "planAnchor": [
      832.5,
      140
    ]
  },
  {
    "id": "9",
    "name": "Здание магазина",
    "area": "15,2",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [],
    "plan": "711,282 741,282 741,299 711,299",
    "planPin": [
      765,
      282
    ],
    "planAnchor": [
      726,
      290.5
    ]
  },
  {
    "id": "10",
    "name": "Складской сарай",
    "area": "163,8",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [],
    "plan": "795,267 896,267 896,299 795,299",
    "planPin": [
      846,
      283
    ]
  },
  {
    "id": "11",
    "name": "Складской сарай",
    "area": "358",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [],
    "plan": "804,189 972,189 972,231 804,231",
    "planPin": [
      888,
      210
    ]
  },
  {
    "id": "13",
    "name": "Склад-погреб",
    "area": "68",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [],
    "plan": "98,82 104,82 104,67 121,67 121,82 138,82 138,110 98,110",
    "planPin": [
      118,
      96
    ]
  },
  {
    "id": "14",
    "name": "Трансформаторная подстанция",
    "area": "35,3",
    "unit": "м²",
    "label": "Общая площадь",
    "rooms": [],
    "plan": "80,222 115,222 115,250 80,250",
    "planPin": [
      97.5,
      236
    ]
  }
];
// Every outline is traced in the pixel coordinates of its own source image.
// Sea view: visible silhouettes, including facades; tree-covered edges are not invented.
const seaOutlines={
 '14':{shape:'1206,599 1282,619 1273,667 1251,718 1183,697 1195,625',pin:[1231,662]},
 '1':{shape:'333,400 339,397 339,390 359,388 360,397 400,390 426,387 482,369 500,380 529,405 531,421 515,427 515,434 500,439 485,448 467,450 449,459 449,478 402,490 342,501 336,480 333,449 335,426',pin:[400,454]},
 '2':{shape:'449,459 467,450 485,448 500,439 532,438 589,427 596,433 615,438 625,435 704,462 722,465 741,473 748,481 748,514 727,522 728,542 615,580 583,564 583,558 478,515 475,520 462,515 461,505 449,503',pin:[613,500]},
 '3':{shape:'727,522 758,509 758,489 766,483 953,550 982,560 985,568 1026,581 1027,552 1039,547 1068,557 1065,589 1097,599 1106,589 1143,602 1141,639 1134,641 1133,653 1071,696 977,666 971,670 925,653 925,649 908,642 894,649 849,631 849,609 731,568',pin:[981,620]},
 '5':{shape:'672,612 716,590 885,664 883,714 817,739 754,710 754,697 723,686 723,691 674,669',pin:[791,666]},
 '7':{shape:'648,373 667,360 699,376 696,379 691,379 691,384 682,386 680,392 674,396 662,389 660,383 650,378',pin:[716,361],anchor:[679,378]},
 '10':{shape:'479,325 495,318 545,340 546,356 516,361 482,343',pin:[566,307],anchor:[515,340]},
 '11':{shape:'424,322 456,340 473,348 476,365 466,369 454,374 430,378 424,370 423,356 420,352 420,348 425,340 422,338 427,334 423,329',pin:[388,315],anchor:[442,351]},
 '4':{shape:'350,511 380,501 472,542 475,571 441,584 418,573 413,566 399,563 386,558 372,547 356,540',pin:[414,544]}
};
// Presentation offset preserves the plan geometry in the new padded canvas.
const planOutlines=Object.fromEntries(buildings.map(b=>[b.id,{
 shape:b.plan.split(' ').map(pair=>{const [x,y]=pair.split(',').map(Number);return `${x+90},${y+115}`}).join(' '),
 pin:[b.planPin[0]+90,b.planPin[1]+115],
 anchor:b.planAnchor?[b.planAnchor[0]+90,b.planAnchor[1]+115]:null
}]));
const mapViews={
 archive:{src:'assets/sea.jpg',width:1600,height:1138,alt:'Аэрофотография территории с видом на море',disclosure:'Исходная фотография · контуры видимых частей зданий',outlines:seaOutlines},
 plan:{src:'assets/site-plan.svg?v=buildings-20261003',width:1200,height:600,alt:'Схема территории: река Saka, здания и улица Dzintaru',disclosure:'Схема по архивному плану · не для обмеров',outlines:planOutlines}
};
const quay={id:'quay',number:'17',name:'Причал',length:'70 м',depth:'4–4,5 м',services:['Электричество','Вода','Лёд']};
const quay18={id:'quay18',number:'18',name:'Причал D2B',length:'118,44 м',depth:'1,5–3,5 м',services:['Электричество','Вода']};
const mapObjects=[...buildings,quay,quay18];
// Owner-confirmed distant quay; the plan marker sits on the river, as requested by the owner.
mapViews.archive.outlines.quay18={pin:[140,211]};
mapViews.plan.outlines.quay18={pin:[1125,160]};
// Photo follows the owner's blue annotation; plan follows the corresponding shore segment.
mapViews.archive.outlines.quay={shape:'273,479 270,516 272,535 375,677 419,663 311,521 307,509 308,474',pin:[344,600]};
mapViews.plan.outlines.quay={shape:'480,169 483,169 592,153 695,169 822,190 822,201 695,182 592,168 483,184 480,184',pin:[637,163]};
function renderQuayHotspot(outline){
 const [x,y]=outline.pin,r=view==='plan'?17:24;
 return `<g class="hotspot quay-hotspot ${active==='quay'?'active':''}" data-id="quay" role="button" tabindex="0" aria-label="Причал №17: длина 70 м, глубина 4–4,5 м" aria-pressed="${active==='quay'}"><title>№17 · Причал · длина 70 м · глубина 4–4,5 м</title><polygon class="quay-area" points="${outline.shape}"></polygon><circle class="quay-badge" cx="${x}" cy="${y}" r="${r}"></circle><text class="quay-label" x="${x}" y="${y+1}">${quay.number}</text></g>`;
}
function renderQuay18Hotspot(outline){
 const [x,y]=outline.pin,r=view==='plan'?17:24;
 return `<g class="hotspot quay-hotspot quay18-hotspot ${active==='quay18'?'active':''}" data-id="quay18" role="button" tabindex="0" aria-label="Причал №18 — D2B" aria-pressed="${active==='quay18'}"><title>№18 · Причал D2B · длина 118,44 м · глубина 1,5–3,5 м</title><circle class="quay-badge" cx="${x}" cy="${y}" r="${r}"></circle><text class="quay-label" x="${x}" y="${y+1}">18</text></g>`;
}
function renderQuay18Detail(){
 return `<p class="eyebrow quay18-eyebrow">ПРИЧАЛ №18</p><p class="quay-address">Dzintaru iela 2B, Pāvilosta</p><img class="quay-photo" src="assets/quay-d2b-retouched.png" width="1448" height="1086" alt="Причал Dzintaru iela 2B: набережная, швартовные тумбы и сервисные колонки"><dl class="quay-details"><div><dt>Длина причала</dt><dd>${quay18.length}</dd></div><div><dt>Глубина у причала</dt><dd>${quay18.depth}</dd></div><div class="quay-equipment"><dt>Нагрузки</dt><dd>20 кН/м² · 10 т на ось</dd></div><div class="quay-equipment"><dt>Швартовное оборудование</dt><dd>Тумбы 10 т, отбойники</dd></div></dl><p class="quay18-services">Сервисные колонки</p><h3 class="quay-services-title">Доступно у причала</h3><ul class="quay-services">${quay18.services.map(service=>`<li><span aria-hidden="true">✓</span>${service}</li>`).join('')}</ul>`;
}
function renderQuayDetail(){
 return `<p class="eyebrow quay18-eyebrow">ПРИЧАЛ №17</p><p class="quay-address">Dzintaru iela 4, Pāvilosta</p><dl class="quay-details"><div><dt>Длина причала</dt><dd>${quay.length}</dd></div><div><dt>Глубина у причала</dt><dd>${quay.depth}</dd></div></dl><h3 class="quay-services-title">Доступно у причала</h3><ul class="quay-services">${quay.services.map(service=>`<li><span aria-hidden="true">✓</span>${service}</li>`).join('')}</ul>`;
}
let active='2',view='archive',suppressHoverUntil=0;
const map=document.getElementById('map'),svg=document.getElementById('hotspots'),detail=document.getElementById('detail');
function renderMap(){
 const config=mapViews[view];
 svg.setAttribute('viewBox',`0 0 ${config.width} ${config.height}`);
 svg.setAttribute('width',config.width);svg.setAttribute('height',config.height);
 svg.setAttribute('aria-label',config.alt+'. Выберите здание');
 const visible=mapObjects.filter(b=>config.outlines[b.id]);
 svg.innerHTML=`<image id="map-image" href="${config.src}" width="${config.width}" height="${config.height}" preserveAspectRatio="xMidYMid meet"><title>${config.alt}</title></image>`+visible.map(b=>{
  const outline=config.outlines[b.id],xy=outline.pin;
  if(b.id==='quay')return renderQuayHotspot(outline);
  if(b.id==='quay18')return renderQuay18Hotspot(outline);
  return `<g class="hotspot ${b.id===active?'active':''}" data-id="${b.id}" role="button" tabindex="0" aria-label="Здание ${b.id}: ${b.name}" aria-pressed="${b.id===active}"><title>№${b.id} · ${b.name} · ${b.area} ${b.unit}</title><polygon points="${outline.shape}"></polygon>${outline.anchor?`<line class="leader" x1="${xy[0]}" y1="${xy[1]}" x2="${outline.anchor[0]}" y2="${outline.anchor[1]}"></line>`:''}<circle cx="${xy[0]}" cy="${xy[1]}" r="${view==='plan'?17:24}"></circle><text x="${xy[0]}" y="${xy[1]+1}">${b.id}</text></g>`;
 }).join('');
 svg.querySelectorAll('.hotspot').forEach(el=>{
  el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'&&Date.now()>suppressHoverUntil)select(el.dataset.id)});
  el.addEventListener('focus',()=>select(el.dataset.id));el.addEventListener('click',()=>select(el.dataset.id));
  el.addEventListener('keydown',e=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();select(el.dataset.id)}
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const i=visible.findIndex(b=>b.id===el.dataset.id),n=(i+(e.key==='ArrowRight'?1:-1)+visible.length)%visible.length;svg.querySelector(`[data-id="${visible[n].id}"]`).focus()}
  });
 });
}
function select(id){active=id;const b=mapObjects.find(b=>b.id===id);svg.querySelectorAll('.hotspot').forEach(el=>{el.classList.toggle('active',el.dataset.id===id);el.setAttribute('aria-pressed',String(el.dataset.id===id))});document.querySelectorAll('.building-row').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.id===id)));if(id==='quay'){detail.innerHTML=renderQuayDetail();return;}if(id==='quay18'){detail.innerHTML=renderQuay18Detail();return;}detail.innerHTML=`<p class="eyebrow">ЗДАНИЕ №${b.id}</p><h2>${b.name}</h2><p class="area">${b.area} <small>${b.unit}</small></p><p class="source-label">${b.label}</p><dl>${b.height?`<div><dt>Высота помещений</dt><dd>${b.height}</dd></div>`:''}<div><dt>Электроснабжение здания</dt><dd>Мощность уточняется<br><small>400/230 V · 600 A — данные комплекса, не этого здания.</small></dd></div>${b.rooms.length?`<div class="rooms"><dt>Состав помещений</dt><dd><ul>${b.rooms.map(r=>`<li>${r}</li>`).join('')}</ul></dd></div>`:''}</dl>`;}
// The lower section complements the selected main view, using the same plan geometry.
function renderComplementaryView(){
 const media=document.getElementById('water-media');
 const showPlan=view==='archive';
 media.classList.toggle('show-plan',showPlan);
 if(!showPlan){
  media.innerHTML='<img src="assets/sea.jpg" width="1600" height="1138" alt="Вид территории Dzintaru 4, реки Saka и Балтийского моря" loading="lazy">';
  return;
 }
 const config=mapViews.plan;
 const objects=mapObjects.map(b=>{
  const outline=config.outlines[b.id];
  const [x,y]=outline.pin;
  return `<g>${outline.shape?`<polygon points="${outline.shape}"/>`:''}${outline.anchor?`<line x1="${x}" y1="${y}" x2="${outline.anchor[0]}" y2="${outline.anchor[1]}"/>`:''}<circle cx="${x}" cy="${y}" r="17"/><text x="${x}" y="${y+1}">${b.number||b.id}</text></g>`;
 }).join('');
 media.innerHTML=`<svg viewBox="0 0 1200 600" width="1200" height="600" role="img" aria-label="План территории Dzintaru 4 с номерами зданий и причалов"><image href="${config.src}" width="1200" height="600"/>${objects}</svg>`;
}
function setView(next){
 if(!mapViews[next])return;
 view=next;document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
 map.classList.toggle('plan',view==='plan');document.getElementById('image-disclosure').textContent=mapViews[view].disclosure;renderMap();renderComplementaryView();
}

document.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',()=>setView(el.dataset.view)));
document.getElementById('building-list').innerHTML=buildings.map(b=>`<button class="building-row" data-id="${b.id}" aria-pressed="${b.id===active}"><span class="number">${b.id.padStart(2,'0')}</span><span><strong>${b.name}</strong><small>${b.label}</small></span><span class="size">${b.area} ${b.unit}</span></button>`).join('');
document.querySelectorAll('.building-row').forEach(el=>el.addEventListener('click',()=>{suppressHoverUntil=Date.now()+1200;if(view!=='plan'&&!mapViews[view].outlines[el.dataset.id])setView('plan');select(el.dataset.id);document.getElementById('territory').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}));
setView('archive');select(active);
