/* ============================================================
   APP LOGIC
   Reads content from MOCK_DATA, icons from ICONS / getIcon().
   ============================================================ */

(function(){
  "use strict";

  function pickWeightedImage(list){
    return list[Math.floor(Math.random() * list.length)];
  }

  /* ---------------- icon / mascot injection ---------------- */
  function injectIcons(){
    document.querySelectorAll('[data-icon]').forEach(el=>{
      const name = el.getAttribute('data-icon');
      el.innerHTML = getIcon(name);
    });
    document.querySelectorAll('[data-mascot]').forEach(el=>{
      const mascotList = Array.isArray(MOCK_DATA.mascotImages) && MOCK_DATA.mascotImages.length > 0
        ? MOCK_DATA.mascotImages
        : [MOCK_DATA.mascotImage];
      el.innerHTML = `<img src="${pickWeightedImage(mascotList)}" alt="" style="width:100%;height:100%;object-fit:contain;">`;
    });
  }

  /* ---------------- background floating decor ---------------- */
  const bgDecor = document.getElementById('bgDecor');
  const useImages = MOCK_DATA.bgDecorMode === 'image' && MOCK_DATA.bgDecorImages.length > 0;
  const decorList = useImages ? MOCK_DATA.bgDecorImages : MOCK_DATA.bgDecorIcons;
  if(useImages) bgDecor.classList.add('imageMode');

  function pickBgDecorImage(list){
    const idx = Math.floor(Math.random() * list.length);
    return list[idx];
  }

  for(let i=0;i<14;i++){
    const s = document.createElement('span');
    const item = useImages ? pickBgDecorImage(decorList) : decorList[i % decorList.length];
    if(useImages){
      s.innerHTML = `<img src="${item}" alt="">`;
    } else {
      s.innerHTML = getIcon(item);
    }
    s.style.left = (Math.random()*94+2) + 'vw';
    s.style.animationDuration = (10 + Math.random()*10) + 's';
    s.style.animationDelay = (Math.random()*10) + 's';
    const size = useImages ? (56 + Math.random()*44) : (14 + Math.random()*14);
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    bgDecor.appendChild(s);
  }

  /* ---------------- state ---------------- */
  const state = {
    name:'', age:null, height:null,
    cutestPick:null,
    proposeAnswer:null,
    date:null, timeSlot:null, manualTime:null,
    drink:null, food:null, flower:null
  };

  const routes = ['name','age','height','cutest','propose','schedule','drinks','food','flower','final'];
  let currentIndex = 0;

  const dotsWrap = document.getElementById('progressDots');
  routes.forEach((r,i)=>{
    const dot = document.createElement('i');
    dot.dataset.idx = i;
    dotsWrap.appendChild(dot);
  });

  function updateDots(){
    [...dotsWrap.children].forEach((d,i)=>{
      d.classList.remove('done','current');
      if(i < currentIndex) d.classList.add('done');
      else if(i === currentIndex) d.classList.add('current');
    });
  }

  const mascotText = document.getElementById('mascotText');

  function navigate(routeName){
    const idx = routes.indexOf(routeName);
    if(idx === -1) return;
    currentIndex = idx;
    clearInterval(noMoveTimer);
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    document.getElementById('page-'+routeName).classList.add('active');
    updateDots();
    mascotText.textContent = MOCK_DATA.mascotMessages[routeName] || '';
    window.location.hash = '#/' + routeName;
    document.querySelector('.stage').scrollTop = 0;
    if(routeName === 'propose') startNoDodge();
    if(routeName === 'final') enterFinal();
  }

  window.addEventListener('hashchange', ()=>{
    const r = location.hash.replace('#/','');
    if(routes.includes(r)) navigate(r);
  });

  document.querySelectorAll('[data-back]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      if(currentIndex>0) navigate(routes[currentIndex-1]);
    });
  });

  /* ---------------- populate static page copy from MOCK_DATA ---------------- */
  function fillPageCopy(routeName){
    const data = MOCK_DATA.pages[routeName];
    if(!data) return;
    const section = document.getElementById('page-'+routeName);
    if(!section) return;
    const eyebrowEl = section.querySelector('[data-field="eyebrow"]');
    const titleEl = section.querySelector('[data-field="title"]');
    const subEl = section.querySelector('[data-field="sub"]');
    const hintEl = section.querySelector('[data-field="hint"]');
    if(eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;
    if(titleEl && data.title) titleEl.textContent = data.title;
    if(subEl && data.sub) subEl.textContent = data.sub;
    if(hintEl && data.hint) hintEl.textContent = data.hint;
  }
  ['name','height','cutest','propose','schedule','drinks','food','flower'].forEach(fillPageCopy);

  // age page title is dynamic (depends on name), set default first
  document.getElementById('ageTitle').textContent = MOCK_DATA.pages.age.titleDefault;
  document.querySelector('#page-age [data-field="eyebrow"]').textContent = MOCK_DATA.pages.age.eyebrow;
  document.querySelector('#page-age [data-field="sub"]').textContent = MOCK_DATA.pages.age.sub;

  // propose buttons
  document.getElementById('yesBtn').textContent = MOCK_DATA.propose.yesLabel;
  document.getElementById('noBtn').textContent = MOCK_DATA.propose.noLabel;

  /* ---------------- generic info modal ---------------- */
  const modal = document.getElementById('infoModal');
  const modalText = document.getElementById('modalText');
  const modalSubText = document.getElementById('modalSubText');
  let modalNextRoute = null;

  function showModal(text, subText, nextRoute){
    modalText.textContent = text;
    modalSubText.textContent = subText || '';
    modalSubText.style.display = subText ? 'block' : 'none';
    modalNextRoute = nextRoute;
    modal.classList.add('show');
  }
  document.getElementById('modalContinue').addEventListener('click', ()=>{
    modal.classList.remove('show');
    if(modalNextRoute) navigate(modalNextRoute);
  });

  /* ---------------- PAGE: name ---------------- */
  const inputName = document.getElementById('inputName');
  document.getElementById('btnName').addEventListener('click', ()=>{
    const val = inputName.value.trim();
    const err = document.getElementById('errName');
    if(!val){ err.textContent = MOCK_DATA.errors.name; return; }
    err.textContent = '';
    state.name = val;

    document.getElementById('ageTitle').textContent =
      MOCK_DATA.pages.age.titleWithName.replace('{name}', val);

    const isMatch = val.toLowerCase() === MOCK_DATA.targetName.toLowerCase();
    const textTemplate = isMatch ? MOCK_DATA.nameModal.matchText : MOCK_DATA.nameModal.noMatchText;
    const text = textTemplate.replace('{name}', val);
    showModal(text, '', 'age');
  });
  inputName.addEventListener('keydown', e=>{ if(e.key==='Enter') document.getElementById('btnName').click(); });

  /* ---------------- PAGE: age ---------------- */
  const inputAge = document.getElementById('inputAge');
  document.getElementById('btnAge').addEventListener('click', ()=>{
    const val = parseInt(inputAge.value, 10);
    const err = document.getElementById('errAge');
    if(!val || val<1 || val>120){ err.textContent = MOCK_DATA.errors.age; return; }
    err.textContent = '';
    state.age = val;

    const a = MOCK_DATA.ageModal;
    let text;
    if(val > 50) text = a.senior;
    else if(val >= 30) text = a.adult;
    else if(val >= 18) text = a.youngAdult;
    else if(val >= 10) text = a.teen;
    else text = a.baby;

    showModal(text, '', 'height');
  });
  inputAge.addEventListener('keydown', e=>{ if(e.key==='Enter') document.getElementById('btnAge').click(); });

  /* ---------------- PAGE: height ---------------- */
  const inputHeight = document.getElementById('inputHeight');
  document.getElementById('btnHeight').addEventListener('click', ()=>{
    const val = parseInt(inputHeight.value, 10);
    const err = document.getElementById('errHeight');
    if(!val || val<50 || val>250){ err.textContent = MOCK_DATA.errors.height; return; }
    err.textContent = '';
    state.height = val;

    const h = MOCK_DATA.heightModal;
    let text;
    if(val > 170) text = h.tall;
    else if(val < 135) text = h.veryShort;
    else text = h.normal;

    showModal(text, '', 'cutest');
  });
  inputHeight.addEventListener('keydown', e=>{ if(e.key==='Enter') document.getElementById('btnHeight').click(); });

  /* ---------------- PAGE: cutest ---------------- */
  const cutestGifWrap = document.getElementById('cutestGifWrap');
  if(MOCK_DATA.cutestGif){
    cutestGifWrap.innerHTML = `<img src="${MOCK_DATA.cutestGif}" alt="" class="cutestGif">`;
  }

  const gifPages = {
    age: document.getElementById('gif-age'),
    height: document.getElementById('gif-height'),
    propose: document.getElementById('gif-propose'),
    schedule: document.getElementById('gif-schedule'),
    drinks: document.getElementById('gif-drinks'),
    food: document.getElementById('gif-food'),
    flower: document.getElementById('gif-flower')
  };

  Object.entries(gifPages).forEach(([page, el]) => {
    if(!el) return;
    const src = MOCK_DATA.pageGifs && MOCK_DATA.pageGifs[page];
    if(src){
      el.innerHTML = `<img src="${src}" alt="" class="pageGif">`;
    }
  });

  const cutestGrid = document.getElementById('cutestGrid');
  MOCK_DATA.cutestOptions.forEach(opt=>{
    const btn = document.createElement('button');
    btn.className = 'choiceCard';
    btn.dataset.pick = opt.key;
    const visual = opt.image
      ? `<img class="cardImg" src="${opt.image}" alt="${opt.label}">`
      : `<span class="cardIcon">${getIcon(opt.icon)}</span>`;
    btn.innerHTML = `
      <span class="check icon">${getIcon('check')}</span>
      ${visual}
      <span class="lbl">${opt.label}</span>
    `;
    btn.addEventListener('click', ()=>{
      cutestGrid.querySelectorAll('.choiceCard').forEach(c=>c.classList.remove('selected'));
      btn.classList.add('selected');
      state.cutestPick = opt.key;
      const text = MOCK_DATA.cutestModalText.replace('{name}', state.name || 'there');
      showModal(text, '', 'propose');
    });
    cutestGrid.appendChild(btn);
  });

  /* ---------------- PAGE: propose (dodging No button) ---------------- */
  const proposeZone = document.getElementById('proposeZone');
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  let noMoveTimer = null;

  function moveNoButton(){
    const zoneRect = proposeZone.getBoundingClientRect();
    const btnW = noBtn.offsetWidth || 90;
    const btnH = noBtn.offsetHeight || 40;
    const maxLeftPx = Math.max(zoneRect.width - btnW - 6, 6);
    const maxTopPx = Math.max(zoneRect.height - btnH - 6, 6);
    let leftPx = 6 + Math.random()*maxLeftPx;
    let topPx = 6 + Math.random()*maxTopPx;
    const yesCenterX = zoneRect.width/2, yesCenterY = zoneRect.height*0.4;
    if(Math.abs(leftPx-yesCenterX) < 90 && Math.abs(topPx-yesCenterY) < 60){
      leftPx = (leftPx + zoneRect.width/2) % maxLeftPx;
      topPx = maxTopPx - topPx;
    }
    noBtn.style.left = leftPx + 'px';
    noBtn.style.top = topPx + 'px';
    noBtn.style.transform = 'translate(0,0)';
  }

  function startNoDodge(){
    moveNoButton();
    clearInterval(noMoveTimer);
    noMoveTimer = setInterval(moveNoButton, 1100);
  }

  proposeZone.addEventListener('pointermove', (e)=>{
    const r = noBtn.getBoundingClientRect();
    const cx = r.left + r.width/2, cy = r.top + r.height/2;
    const dist = Math.hypot(e.clientX-cx, e.clientY-cy);
    if(dist < 70) moveNoButton();
  });
  noBtn.addEventListener('pointerenter', moveNoButton);
  noBtn.addEventListener('touchstart', (e)=>{ e.preventDefault(); moveNoButton(); }, {passive:false});
  noBtn.addEventListener('click', (e)=>{ e.preventDefault(); moveNoButton(); });
  window.addEventListener('resize', ()=>{ if(document.getElementById('page-propose').classList.contains('active')) moveNoButton(); });

  yesBtn.addEventListener('click', ()=>{
    state.proposeAnswer = 'yes';
    document.getElementById('proposeSub').textContent = "Great, let's pick a time.";
    clearInterval(noMoveTimer);
    setTimeout(()=> navigate('schedule'), 400);
  });

  /* ---------------- PAGE: schedule (calendar + time) ---------------- */
  let calViewDate = new Date(); calViewDate.setDate(1);
  const today = new Date(); today.setHours(0,0,0,0);
  const calGrid = document.getElementById('calGrid');
  const calMonthLbl = document.getElementById('calMonthLbl');
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dows = ['Su','Mo','Tu','We','Th','Fr','Sa'];

  function renderCalendar(){
    calGrid.innerHTML = '';
    dows.forEach(d=>{
      const el = document.createElement('div');
      el.className='dow'; el.textContent = d;
      calGrid.appendChild(el);
    });
    const year = calViewDate.getFullYear(), month = calViewDate.getMonth();
    calMonthLbl.textContent = monthNames[month] + ' ' + year;
    const firstDow = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month+1, 0).getDate();
    for(let i=0;i<firstDow;i++){
      const el = document.createElement('div');
      el.className='day empty';
      calGrid.appendChild(el);
    }
    for(let d=1; d<=daysInMonth; d++){
      const cellDate = new Date(year, month, d); cellDate.setHours(0,0,0,0);
      const el = document.createElement('div');
      el.className = 'day';
      el.textContent = d;
      el.tabIndex = 0;
      if(cellDate < today){
        el.classList.add('disabled');
      } else {
        el.classList.add('selectable');
        el.addEventListener('click', ()=> selectDate(cellDate, el));
        el.addEventListener('keydown', e=>{ if(e.key==='Enter') selectDate(cellDate, el); });
      }
      if(cellDate.getTime() === today.getTime()) el.classList.add('today');
      if(state.date && cellDate.getTime() === state.date.getTime()) el.classList.add('selected');
      calGrid.appendChild(el);
    }
    document.getElementById('calPrev').disabled = (year===today.getFullYear() && month===today.getMonth());
  }

  function selectDate(d, el){
    state.date = d;
    document.querySelectorAll('.day.selected').forEach(x=>x.classList.remove('selected'));
    el.classList.add('selected');
    checkScheduleReady();
  }

  document.getElementById('calPrev').addEventListener('click', ()=>{
    calViewDate.setMonth(calViewDate.getMonth()-1);
    renderCalendar();
  });
  document.getElementById('calNext').addEventListener('click', ()=>{
    calViewDate.setMonth(calViewDate.getMonth()+1);
    renderCalendar();
  });

  const slotsWrap = document.getElementById('slotsWrap');
  MOCK_DATA.timeSlots.forEach(slot=>{
    const b = document.createElement('button');
    b.className = 'slot';
    const visual = slot.image
      ? `<img class="se" src="${slot.image}" alt="" style="object-fit:contain;">`
      : `<span class="se">${getIcon(slot.icon)}</span>`;
    b.innerHTML = `${visual}<span>${slot.label}</span>`;
    b.addEventListener('click', ()=>{
      document.querySelectorAll('.slot.selected').forEach(s=>s.classList.remove('selected'));
      b.classList.add('selected');
      state.timeSlot = slot;
      state.manualTime = null;
      manualHour.value = '';
      manualMinute.value = '';
      checkScheduleReady();
    });
    slotsWrap.appendChild(b);
  });

  // manual exact-time picker
  const manualHour = document.getElementById('manualHour');
  const manualMinute = document.getElementById('manualMinute');
  const hourOpt = document.createElement('option');
  hourOpt.value = ''; hourOpt.textContent = 'Hour';
  manualHour.appendChild(hourOpt);
  for(let h=0; h<24; h++){
    const o = document.createElement('option');
    o.value = h; o.textContent = String(h).padStart(2,'0') + ':00';
    manualHour.appendChild(o);
  }
  const minOpt = document.createElement('option');
  minOpt.value=''; minOpt.textContent='Min';
  manualMinute.appendChild(minOpt);
  [0,15,30,45].forEach(m=>{
    const o = document.createElement('option');
    o.value = m; o.textContent = String(m).padStart(2,'0');
    manualMinute.appendChild(o);
  });

  function onManualTimeChange(){
    if(manualHour.value !== '' && manualMinute.value !== ''){
      document.querySelectorAll('.slot.selected').forEach(s=>s.classList.remove('selected'));
      state.timeSlot = null;
      state.manualTime = { hour: parseInt(manualHour.value,10), minute: parseInt(manualMinute.value,10) };
      checkScheduleReady();
    }
  }
  manualHour.addEventListener('change', onManualTimeChange);
  manualMinute.addEventListener('change', onManualTimeChange);

  function checkScheduleReady(){
    const btn = document.getElementById('btnSchedule');
    const hasTime = state.timeSlot || state.manualTime;
    if(state.date && hasTime) btn.classList.remove('hidden');
    else btn.classList.add('hidden');
  }
  document.getElementById('btnSchedule').addEventListener('click', ()=> navigate('drinks'));
  renderCalendar();

  /* ---------------- generic helper for 2x2 selectable icon/image grids ---------------- */
  function buildGrid(gridId, options, btnId, stateKey, nextRoute){
    const grid = document.getElementById(gridId);
    options.forEach(opt=>{
      const card = document.createElement('button');
      card.className = 'choiceCard';
      card.dataset.pick = opt.key;
      const visual = opt.image
        ? `<img class="cardImg" src="${opt.image}" alt="${opt.label}">`
        : `<span class="cardIcon">${getIcon(opt.icon)}</span>`;
      card.innerHTML = `
        <span class="check icon">${getIcon('check')}</span>
        ${visual}
        <span class="lbl">${opt.label}</span>
      `;
      card.addEventListener('click', ()=>{
        grid.querySelectorAll('.choiceCard').forEach(c=>c.classList.remove('selected'));
        card.classList.add('selected');
        state[stateKey] = opt.key;
        document.getElementById(btnId).classList.remove('hidden');
      });
      grid.appendChild(card);
    });
    document.getElementById(btnId).addEventListener('click', ()=> navigate(nextRoute));
  }
  buildGrid('drinksGrid', MOCK_DATA.drinkOptions, 'btnDrinks', 'drink', 'food');
  buildGrid('foodGrid', MOCK_DATA.foodOptions, 'btnFood', 'food', 'flower');
  buildGrid('flowerGrid', MOCK_DATA.flowerOptions, 'btnFlower', 'flower', 'final');

  /* ---------------- helpers for time display ---------------- */
  function getEffectiveHourMinute(){
    if(state.manualTime) return { hour: state.manualTime.hour, minute: state.manualTime.minute };
    if(state.timeSlot) return { hour: state.timeSlot.hour, minute: 0 };
    return null;
  }
  function getTimeLabel(){
    if(state.timeSlot) return state.timeSlot.label;
    if(state.manualTime){
      const h = String(state.manualTime.hour).padStart(2,'0');
      const m = String(state.manualTime.minute).padStart(2,'0');
      return `${h}:${m}`;
    }
    return '';
  }

  /* ---------------- PAGE: final ---------------- */
  let countdownTimer = null;
  function enterFinal(){
    const name = state.name || 'there';
    document.getElementById('finalTitle').textContent = MOCK_DATA.final.titleDefault.replace('{name}', name);

    const tm = getEffectiveHourMinute();
    if(state.date && tm){
      const dateStr = state.date.toLocaleDateString(undefined,{weekday:'long', month:'long', day:'numeric'});
      document.getElementById('finalSub').textContent = MOCK_DATA.final.subTemplate
        .replace('{slot}', getTimeLabel().toLowerCase())
        .replace('{date}', dateStr);
    } else {
      document.getElementById('finalSub').textContent = MOCK_DATA.final.subFallback;
    }

    const recap = document.getElementById('recapWrap');
    recap.innerHTML = '';
    const items = [
      visualFor('drink', state.drink),
      visualFor('food', state.food),
      visualFor('flower', state.flower)
    ];
    items.forEach(it=>{
      const d = document.createElement('div');
      const visual = it.image
        ? `<img class="e" src="${it.image}" alt="${it.label}" style="object-fit:contain;">`
        : `<span class="e">${getIcon(it.icon)}</span>`;
      d.innerHTML = `${visual}${it.label}`;
      recap.appendChild(d);
    });

    // optional GIF/image on the final page
    const gifWrap = document.getElementById('finalGifWrap');
    if(MOCK_DATA.final.gif){
      gifWrap.innerHTML = `
        <img src="${MOCK_DATA.final.gif}" alt="" class="finalGif">
        <img src="gif/gog-the-alien-gog.gif" alt="" class="finalGif">
      `;
      gifWrap.style.display = 'flex';
    } else {
      gifWrap.style.display = 'none';
    }

    document.getElementById('finalMsg').textContent = MOCK_DATA.final.messageTemplate
      .replace('{name}', name)
      .replace('{slot}', getTimeLabel().toLowerCase() || 'the date');

    document.getElementById('closingMsg').textContent = MOCK_DATA.final.closingMessage;

    startCountdown();
    submitToSheet();
  }

  function startRainEffect(){
    const imageList = Array.from(document.querySelectorAll('#app img'));
    imageList.forEach(img => {
      if(img.closest('.rainWrapper')) return;
      const wrapper = document.createElement('span');
      wrapper.className = 'rainWrapper';
      img.parentNode.insertBefore(wrapper, img);
      wrapper.appendChild(img);

      for(let i=0;i<10;i++){
        const drop = document.createElement('span');
        drop.className = 'rainDrop';
        const index = Math.floor(Math.random() * 10) + 1;
        drop.style.setProperty('--img', `url("imgs/rain/${index}.png")`);
        drop.style.setProperty('--x', `${Math.random() * 100}%`);
        drop.style.setProperty('--duration', `${2 + Math.random() * 2}s`);
        drop.style.setProperty('--delay', `${Math.random() * 1.5}s`);
        drop.style.setProperty('--size', `${16 + Math.random() * 22}px`);
        wrapper.appendChild(drop);
      }
    });
    const btn = document.getElementById('btnSurprise');
    if(btn){
      btn.querySelector('span').textContent = 'Surprise is on';
      btn.disabled = true;
      btn.classList.add('disabled');
    }
  }

  function visualFor(type, val){
    const lookup = {
      drink: MOCK_DATA.drinkOptions,
      food: MOCK_DATA.foodOptions,
      flower: MOCK_DATA.flowerOptions
    };
    const list = lookup[type] || [];
    const found = list.find(o=>o.key===val);
    if(!found) return { icon: 'heart', image: '', label: val || '-' };
    return { icon: found.icon, image: found.image || '', label: val || '-' };
  }

  function startCountdown(){
    clearInterval(countdownTimer);
    const tm = getEffectiveHourMinute();
    if(!state.date || !tm){
      document.getElementById('countWrap').style.display = 'none';
      return;
    }
    const target = new Date(state.date);
    target.setHours(tm.hour, tm.minute, 0, 0);

    function tick(){
      const now = new Date();
      let diff = target - now;
      if(diff <= 0){
        document.getElementById('cD').textContent='00';
        document.getElementById('cH').textContent='00';
        document.getElementById('cM').textContent='00';
        document.getElementById('cS').textContent='00';
        document.getElementById('finalSub').textContent = MOCK_DATA.final.countdownDone;
        clearInterval(countdownTimer);
        return;
      }
      const d = Math.floor(diff/86400000); diff -= d*86400000;
      const h = Math.floor(diff/3600000); diff -= h*3600000;
      const m = Math.floor(diff/60000); diff -= m*60000;
      const s = Math.floor(diff/1000);
      document.getElementById('cD').textContent = String(d).padStart(2,'0');
      document.getElementById('cH').textContent = String(h).padStart(2,'0');
      document.getElementById('cM').textContent = String(m).padStart(2,'0');
      document.getElementById('cS').textContent = String(s).padStart(2,'0');
    }
    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  /* ---------------- submit collected data to Google Sheet ---------------- */
  let alreadySubmitted = false;

  function buildEmailBody(payload){
    return [
      'Name: ' + payload.name,
      'Age: ' + payload.age,
      'Height: ' + payload.height,
      'Cutest pick: ' + payload.cutestPick,
      'Proposal answer: ' + payload.proposeAnswer,
      'Date: ' + payload.date,
      'Time: ' + payload.time,
      'Time label: ' + payload.timeLabel,
      'Drink: ' + payload.drink,
      'Food: ' + payload.food,
      'Flower: ' + payload.flower,
      'Submitted at: ' + payload.submittedAt
    ].join('\n');
  }

  function redirectToEmail(payload){
    const recipient = MOCK_DATA.submitEmail;
    if(!recipient) return;
    const subject = encodeURIComponent('Submission details from Vision Challenge 2026');
    const body = encodeURIComponent(buildEmailBody(payload));
    window.location.href = 'mailto:' + recipient + '?subject=' + subject + '&body=' + body;
  }

  function submitToSheet(){
    if(alreadySubmitted) return;
    alreadySubmitted = true;

    const statusEl = document.getElementById('submitStatus');
    const endpoint = MOCK_DATA.submitEndpoint;

    if(!endpoint || endpoint.indexOf('PASTE_YOUR') === 0){
      statusEl.textContent = '';
      return; // not configured yet, skip silently
    }

    const tm = getEffectiveHourMinute();
    const payload = {
      name: state.name,
      age: state.age,
      height: state.height,
      cutestPick: state.cutestPick,
      proposeAnswer: state.proposeAnswer,
      date: state.date ? state.date.toISOString().slice(0,10) : '',
      time: tm ? `${String(tm.hour).padStart(2,'0')}:${String(tm.minute).padStart(2,'0')}` : '',
      timeLabel: getTimeLabel(),
      drink: state.drink,
      food: state.food,
      flower: state.flower,
      submittedAt: new Date().toISOString()
    };

    statusEl.textContent = 'Saving your answers...';
    statusEl.className = 'submitStatus';

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    })
      .then(()=>{
        statusEl.textContent = 'Saved.';
        statusEl.className = 'submitStatus success';
        setTimeout(()=> redirectToEmail(payload), 600);
      })
      .catch(()=>{
        statusEl.textContent = 'Could not save automatically, but your answers are above.';
        statusEl.className = 'submitStatus error';
      });
  }

  /* ---------------- init ---------------- */
  injectIcons();
  const surpriseBtn = document.getElementById('btnSurprise');
  if(surpriseBtn){
    surpriseBtn.addEventListener('click', startRainEffect);
  }
  navigate('name');
})();
