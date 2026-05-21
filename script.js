const destinations = [
  { id:'tokyo', name:'도쿄', country:'일본', emoji:'🗼', style:['food_shopping','culture','activity'], companion:['solo','couple','friends'], budget:['80to150','150to300','over300'], months:[3,4,10,11,12,1,2], duration:['2n3d','4n7d','long'], desc:'세계 최고의 미식 도시이자 트렌드의 중심. 신주쿠, 시부야, 아사쿠사까지 다양한 매력이 공존해요.' },
  { id:'osaka', name:'오사카', country:'일본', emoji:'🏯', style:['food_shopping','culture','activity'], companion:['solo','couple','friends','family_kids'], budget:['80to150','150to300'], months:[3,4,5,10,11,12,1], duration:['2n3d','4n7d'], desc:'먹고 즐기는 데 최적화된 도시. 도톤보리의 활기와 유니버설 스튜디오, 길거리 음식이 압도적이에요.' },
  { id:'kyoto', name:'교토', country:'일본', emoji:'⛩️', style:['culture','healing','nature'], companion:['solo','couple','family_senior'], budget:['80to150','150to300'], months:[3,4,10,11], duration:['2n3d','4n7d'], desc:'일본 전통 문화의 정수. 아라시야마의 대나무 숲, 후시미이나리 신사, 기온 거리가 기다려요.' },
  { id:'sapporo', name:'삿포로', country:'일본', emoji:'❄️', style:['nature','healing','food_shopping'], companion:['couple','friends','family_kids'], budget:['80to150','150to300'], months:[1,2,3,6,7,8], duration:['2n3d','4n7d'], desc:'겨울엔 눈 축제와 스키, 여름엔 라벤더 꽃밭. 삿포로 라멘과 신선한 해산물도 빼놓을 수 없어요.' },
  { id:'fukuoka', name:'후쿠오카', country:'일본', emoji:'🍜', style:['food_shopping','culture'], companion:['solo','couple','friends'], budget:['30to80','80to150'], months:[3,4,5,9,10,11], duration:['1n2d','2n3d'], desc:'한국에서 가장 가까운 일본. 하카타 라멘, 야타이 포장마차, 합리적인 물가로 부담 없는 여행.' },
  { id:'okinawa', name:'오키나와', country:'일본', emoji:'🏝️', style:['healing','activity','nature'], companion:['couple','friends','family_kids'], budget:['80to150','150to300'], months:[5,6,7,8,9,10], duration:['2n3d','4n7d'], desc:'에메랄드빛 바다와 산호초. 스노클링, 다이빙, 류큐 왕국의 독특한 문화를 만나보세요.' },
  { id:'hongkong', name:'홍콩', country:'홍콩', emoji:'🌃', style:['food_shopping','culture','activity'], companion:['solo','couple','friends','family_senior'], budget:['80to150','150to300'], months:[10,11,12,1,2,3], duration:['2n3d','4n7d'], desc:'동서양이 교차하는 미식의 도시. 빅토리아 피크 야경, 딤섬 투어, 쇼핑이 압권이에요.' },
  { id:'taipei', name:'타이베이', country:'대만', emoji:'🧋', style:['food_shopping','culture','healing'], companion:['solo','couple','friends'], budget:['30to80','80to150'], months:[3,4,10,11,12,1], duration:['2n3d','4n7d'], desc:'야시장 문화와 버블티의 고향. 지우펀, 스린 야시장, 101 타워까지 알차게 즐길 수 있어요.' },
  { id:'beijing', name:'베이징', country:'중국', emoji:'🏮', style:['culture','food_shopping'], companion:['solo','couple','family_senior'], budget:['80to150','150to300'], months:[4,5,9,10], duration:['4n7d','long'], desc:'만리장성, 자금성, 천단공원. 수천 년 역사를 품은 도시에서 중국 문명의 웅장함을 느껴보세요.' },
  { id:'shanghai', name:'상하이', country:'중국', emoji:'🌆', style:['food_shopping','culture','activity'], companion:['solo','couple','friends'], budget:['80to150','150to300'], months:[4,5,9,10,11], duration:['2n3d','4n7d'], desc:'동양의 파리라 불리는 현대 도시. 와이탄 야경, 예원, 세계 최고 수준의 레스토랑이 있어요.' },
  { id:'chengdu', name:'청두', country:'중국', emoji:'🐼', style:['culture','food_shopping','nature'], companion:['couple','friends','family_kids'], budget:['30to80','80to150'], months:[3,4,5,9,10], duration:['4n7d'], desc:'판다의 고향, 사천 요리의 발상지. 판다 기지에서 귀여운 판다를 만나고 마라탕을 즐기세요.' },
  { id:'zhangjiajie', name:'장가계', country:'중국', emoji:'🏔️', style:['nature','activity'], companion:['couple','friends','family_senior'], budget:['80to150','150to300'], months:[4,5,9,10], duration:['4n7d'], desc:'아바타의 배경이 된 신비로운 협곡. 세계 최장 유리 다리와 절경의 트레킹 코스가 있어요.' },
  { id:'bangkok', name:'방콕', country:'태국', emoji:'🛺', style:['food_shopping','culture','activity'], companion:['solo','couple','friends'], budget:['30to80','80to150'], months:[11,12,1,2,3], duration:['2n3d','4n7d'], desc:'사원과 나이트 라이프가 공존하는 활기찬 도시. 저렴한 물가에 맛있는 음식이 넘쳐나요.' },
  { id:'chiangmai', name:'치앙마이', country:'태국', emoji:'🌺', style:['healing','culture','nature'], companion:['solo','couple','family_senior'], budget:['under30','30to80'], months:[11,12,1,2,3], duration:['4n7d','long'], desc:'북부 태국의 고요한 도시. 사원 투어, 코끼리 생태 공원, 치앙마이 나이트 바자르가 유명해요.' },
  { id:'pattaya', name:'파타야', country:'태국', emoji:'🏖️', style:['activity','healing','food_shopping'], companion:['friends','couple'], budget:['30to80','80to150'], months:[11,12,1,2,3], duration:['2n3d','4n7d'], desc:'태국의 대표 해양 리조트 도시. 수상 스포츠, 섬 투어, 짜릿한 나이트라이프를 즐기세요.' },
  { id:'bali', name:'발리', country:'인도네시아', emoji:'🌴', style:['healing','nature','culture'], companion:['couple','solo','friends'], budget:['30to80','80to150'], months:[7,8,4,5,9,10], duration:['4n7d','long'], desc:'신들의 섬, 발리. 우붓의 논밭, 스미냑 해변, 힌두 사원이 조화롭게 어우러진 힐링 성지.' },
  { id:'singapore', name:'싱가포르', country:'싱가포르', emoji:'🦁', style:['food_shopping','culture','activity'], companion:['family_kids','couple','friends'], budget:['150to300','over300'], months:[1,2,3,4,5,6,7,8,9,10,11,12], duration:['2n3d','4n7d'], desc:'아시아의 허브 도시. 마리나베이샌즈, 유니버설 스튜디오, 다양한 인종의 음식 문화가 인상적.' },
  { id:'kualalumpur', name:'쿠알라룸푸르', country:'말레이시아', emoji:'🏙️', style:['food_shopping','culture'], companion:['solo','couple','family_senior'], budget:['30to80','80to150'], months:[5,6,7,1,2], duration:['2n3d','4n7d'], desc:'페트로나스 트윈 타워가 상징. 다양한 민족 음식, 저렴한 물가, 차이나타운이 매력적이에요.' },
  { id:'kotakinabalu', name:'코타키나발루', country:'말레이시아', emoji:'🌅', style:['nature','healing','activity'], companion:['couple','family_kids','friends'], budget:['80to150','150to300'], months:[3,4,5,6,7,8], duration:['4n7d'], desc:'세계 3대 석양의 도시. 키나발루산 트레킹, 스노클링, 반딧불이 투어가 황홀한 자연 여행지.' },
  { id:'hanoi', name:'하노이', country:'베트남', emoji:'🏺', style:['culture','food_shopping','healing'], companion:['solo','couple','family_senior'], budget:['under30','30to80'], months:[10,11,12,1,2,3,4], duration:['2n3d','4n7d'], desc:'베트남 북부의 수도, 프랑스 식민지 건축이 매력적. 쌀국수, 분짜, 에그 커피가 일품이에요.' },
  { id:'hochimin', name:'호치민', country:'베트남', emoji:'🛵', style:['food_shopping','culture','activity'], companion:['solo','couple','friends'], budget:['under30','30to80'], months:[12,1,2,3,4], duration:['2n3d','4n7d'], desc:'역동적인 남부 도시. 전쟁 박물관, 메콩강 투어, 벤탄 시장에서 베트남의 생생한 일상을 만나요.' },
  { id:'danang', name:'다낭', country:'베트남', emoji:'🌊', style:['healing','activity','nature'], companion:['couple','friends','family_kids'], budget:['30to80','80to150'], months:[5,6,7,8,9], duration:['2n3d','4n7d'], desc:'베트남의 새로운 핫플. 미케 비치, 바나힐, 골든 브리지, 호이안 올드타운이 모두 가까워요.' },
  { id:'cebu', name:'세부', country:'필리핀', emoji:'🐠', style:['activity','healing','nature'], companion:['friends','couple','family_kids'], budget:['30to80','80to150'], months:[12,1,2,3,4,5], duration:['4n7d'], desc:'세계 최고의 다이빙 포인트. 고래상어 스노클링, 오션 파크, 산고 폭포 트레킹을 즐기세요.' },
  { id:'boracay', name:'보라카이', country:'필리핀', emoji:'🏄', style:['activity','healing'], companion:['couple','friends'], budget:['80to150','150to300'], months:[11,12,1,2,3,4], duration:['4n7d'], desc:'세계 최고의 해변 중 하나. 화이트비치의 새하얀 모래와 깨끗한 바다, 수상 스포츠 천국.' },
  { id:'mumbai', name:'뭄바이', country:'인도', emoji:'🎬', style:['culture','food_shopping'], companion:['solo','couple'], budget:['30to80','80to150'], months:[11,12,1,2,3], duration:['4n7d','long'], desc:'볼리우드의 도시, 인도 최대 경제 중심지. 타지마할 호텔, 다라비 슬럼, 인도 요리 투어.' },
  { id:'delhi', name:'델리', country:'인도', emoji:'🕌', style:['culture','food_shopping'], companion:['solo','couple','family_senior'], budget:['30to80','80to150'], months:[10,11,12,1,2,3], duration:['4n7d','long'], desc:'인도 역사의 보고. 레드 포트, 꾸뜹 미나르, 인디아 게이트 등 유네스코 유산이 즐비해요.' },
  { id:'colombo', name:'콜롬보', country:'스리랑카', emoji:'🌿', style:['culture','healing','nature'], companion:['solo','couple','family_senior'], budget:['80to150','150to300'], months:[12,1,2,3,4,5], duration:['4n7d','long'], desc:'인도양의 눈물, 스리랑카의 수도. 시기리야 바위 요새, 차 농장, 야생 코끼리를 만나보세요.' },
  { id:'dubai', name:'두바이', country:'UAE', emoji:'🏗️', style:['food_shopping','activity','culture'], companion:['couple','friends','family_kids','family_senior'], budget:['150to300','over300'], months:[10,11,12,1,2,3], duration:['4n7d','long'], desc:'미래 도시의 압도적인 스케일. 버즈 칼리파, 사막 사파리, 세계 최대 쇼핑몰, 럭셔리 리조트.' },
  { id:'istanbul', name:'이스탄불', country:'튀르키예', emoji:'🕍', style:['culture','food_shopping'], companion:['solo','couple','family_senior'], budget:['80to150','150to300'], months:[4,5,9,10,11], duration:['4n7d','long'], desc:'동서양 문명이 교차하는 도시. 아야소피아, 그랜드 바자르, 보스포루스 크루즈가 압도적이에요.' },
  { id:'tashkent', name:'타슈켄트', country:'우즈베키스탄', emoji:'🕋', style:['culture'], companion:['solo','couple'], budget:['30to80','80to150'], months:[4,5,9,10], duration:['4n7d','long'], desc:'중앙아시아 실크로드의 중심. 사마르칸트 레기스탄, 부하라 고대 도시, 이색적인 이슬람 문화.' }
];

const answers = {};

function startQuiz() { showScreen('screen-q1'); }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function selectOption(btn, key, value) {
  btn.closest('.options').querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  answers[key] = value;
  const nextBtn = btn.closest('.screen').querySelector('.btn-primary');
  if (nextBtn) nextBtn.disabled = false;
}

function selectMonth(btn, month) {
  document.querySelectorAll('.month-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  answers.month = month;
  document.getElementById('btn-q4').disabled = false;
}

function goTo(screenId) { showScreen(screenId); }

function scoreDestination(dest) {
  let score = 0;
  if (answers.style     && dest.style.includes(answers.style))         score += 3;
  if (answers.companion && dest.companion.includes(answers.companion)) score += 3;
  if (answers.budget    && dest.budget.includes(answers.budget))       score += 2;
  if (answers.duration  && dest.duration.includes(answers.duration))   score += 2;
  if (answers.month     && dest.months.includes(answers.month))        score += 2;
  return score;
}

function styleLabel(key) {
  return { healing:'힐링', activity:'액티비티', culture:'문화/역사', food_shopping:'맛집/쇼핑', nature:'자연경관' }[key] || key;
}

function showResult() {
  const scored = destinations.map(d => ({ ...d, score: scoreDestination(d) }));
  scored.sort((a, b) => b.score - a.score);

  const main = scored[0];
  const subs = scored.slice(1, 3);

  document.getElementById('main-emoji').textContent   = main.emoji;
  document.getElementById('main-name').textContent    = main.name;
  document.getElementById('main-country').textContent = main.country;
  document.getElementById('main-desc').textContent    = main.desc;

  const tagRow = document.getElementById('main-tags');
  tagRow.innerHTML = '';
  main.style.forEach((s, i) => {
    const tag = document.createElement('span');
    tag.className = 'tag' + (i === 0 ? ' highlight' : '');
    tag.textContent = styleLabel(s);
    tagRow.appendChild(tag);
  });

  const subContainer = document.getElementById('sub-cards');
  subContainer.innerHTML = '';
  subs.forEach(dest => {
    const card = document.createElement('div');
    card.className = 'sub-card';
    card.innerHTML = `
      <span class="sub-card-emoji">${dest.emoji}</span>
      <div class="sub-card-info">
        <div class="sub-card-name">${dest.name}</div>
        <div class="sub-card-country">${dest.country}</div>
        <div class="sub-card-desc">${dest.desc}</div>
        <div class="sub-tag-row">${dest.style.map(s => `<span class="sub-tag">${styleLabel(s)}</span>`).join('')}</div>
      </div>`;
    subContainer.appendChild(card);
  });

  showScreen('screen-result');
}

function restartQuiz() {
  Object.keys(answers).forEach(k => delete answers[k]);
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  document.querySelectorAll('.month-btn').forEach(b => b.classList.remove('selected'));
  ['btn-q1','btn-q2','btn-q3','btn-q4','btn-q5'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.disabled = true;
  });
  showScreen('screen-intro');
}
