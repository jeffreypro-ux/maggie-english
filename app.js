const words = [
  {term:'digital marketing',pron:'工作领域',meaning:'数字营销；线上推广',example:'I work in digital marketing for a cosmetics brand.',translation:'我在一个美妆品牌做数字营销。',category:'工作与求职'},
  {term:'I’m still working at the same company',pron:'完整句型',meaning:'我还在同一家公司工作',example:'I’m still working at the same company, but I’m exploring new opportunities.',translation:'我还在同一家公司工作，不过也在了解新的机会。',category:'工作与求职'},
  {term:'work with KOLs',pron:'常用搭配',meaning:'和 KOL 合作',example:'I work with KOLs to promote new products.',translation:'我和 KOL 合作推广新品。',category:'工作与求职'},
  {term:'promote',pron:'动词',meaning:'推广；宣传',example:'We use social media to promote the new product.',translation:'我们用社交媒体推广这款新品。',category:'工作与求职'},
  {term:'promotion',pron:'名词',meaning:'推广；促销活动',example:'We planned a promotion for the product launch.',translation:'我们为新品上市策划了一次推广活动。',category:'工作与求职'},
  {term:'review content',pron:'工作表达',meaning:'审核 / 查看内容',example:'I review their content before it goes online.',translation:'内容上线前，我会先检查一下。',category:'工作与求职'},
  {term:'analyze campaign data',pron:'工作表达',meaning:'分析推广数据',example:'I analyze campaign data to see what worked.',translation:'我会分析推广数据，看看哪些做法有效。',category:'工作与求职'},
  {term:'domestic market',pron:'名词短语',meaning:'国内市场',example:'Most of my work is focused on the domestic market.',translation:'我的大部分工作都面向国内市场。',category:'工作与求职'},
  {term:'overseas opportunities',pron:'名词短语',meaning:'海外机会',example:'I’m exploring overseas opportunities in marketing.',translation:'我在了解海外的市场营销机会。',category:'工作与求职'},
  {term:'the cosmetics industry',pron:'名词短语',meaning:'美妆行业',example:'The cosmetics industry is changing quickly.',translation:'美妆行业变化很快。',category:'工作与求职'},
  {term:'the job market',pron:'名词短语',meaning:'就业市场',example:'The job market is quite challenging right now.',translation:'现在的就业市场挺有挑战。',category:'工作与求职'},
  {term:'the salary is getting lower',pron:'表达现状',meaning:'薪水正在变低',example:'The salary is getting lower, so I’m considering a change.',translation:'薪水越来越低，所以我在考虑做些改变。',category:'工作与求职'},
  {term:'a repetitive routine',pron:'名词短语',meaning:'重复的日常 / 工作流程',example:'The work can feel repetitive when every day is the same.',translation:'每天都一样时，工作会让人觉得重复。',category:'工作与求职'},
  {term:'business development',pron:'名词短语',meaning:'商务拓展；业务发展',example:'Business development often involves building new partnerships.',translation:'商务拓展通常包括建立新的合作关系。',category:'工作与求职'},
  {term:'an emotional person',pron:'形容词 + 名词',meaning:'一个情绪化的人',example:'She can be quite emotional when she is under pressure.',translation:'有压力时，她可能会比较情绪化。',category:'人物与感受'},
  {term:'a serious expression',pron:'名词短语',meaning:'严肃的表情',example:'The first thing I noticed was her serious expression.',translation:'我最先注意到的是她严肃的表情。',category:'人物与感受'},
  {term:'sound professional',pron:'系动词 + 形容词',meaning:'听起来很专业',example:'Her voice sounded calm and professional.',translation:'她的声音听起来沉着又专业。',category:'人物与感受'},
  {term:'feel nervous',pron:'动词搭配',meaning:'感到紧张',example:'I felt nervous because I wasn’t sure I would get the job.',translation:'我有些紧张，因为不确定自己能不能得到这份工作。',category:'人物与感受'},
  {term:'a low-energy person',pron:'名词短语',meaning:'精力不太充沛的人',example:'I’m a low-energy person, so I like a comfortable work environment.',translation:'我精力不太充沛，所以喜欢舒适的工作环境。',category:'人物与感受'},
  {term:'emotional support',pron:'名词短语',meaning:'情绪支持；情感支持',example:'My friends and I give each other emotional support.',translation:'我和朋友会互相给予情绪支持。',category:'人物与感受'},
  {term:'feel stressful',pron:'描述事情',meaning:'让人感到有压力',example:'The interview process can feel stressful.',translation:'面试过程可能会让人觉得有压力。',category:'人物与感受'},
  {term:'judge someone’s appearance',pron:'动词搭配',meaning:'评价某人的外表',example:'I don’t think it’s fair to judge someone by their appearance.',translation:'我觉得只凭外表评价一个人不太公平。',category:'人物与感受'},
  {term:'the first thing I noticed',pron:'叙事开头',meaning:'我最先注意到的事情',example:'The first thing I noticed about her was her voice.',translation:'我最先注意到的是她的声音。',category:'描述与叙事'},
  {term:'what struck me most',pron:'叙事句型',meaning:'最让我印象深刻的是……',example:'What struck me most was how calm she sounded.',translation:'最让我印象深刻的是她听起来很沉着。',category:'描述与叙事'},
  {term:'dim and quiet',pron:'形容词组合',meaning:'昏暗而安静的',example:'The interview room was dim and quiet.',translation:'面试的房间昏暗而安静。',category:'描述与叙事'},
  {term:'a strong smell of coffee',pron:'感官表达',meaning:'浓浓的咖啡香',example:'The room had a strong smell of coffee.',translation:'房间里有一股浓浓的咖啡香。',category:'描述与叙事'},
  {term:'fresh air',pron:'名词短语',meaning:'清新的空气',example:'After the rain, the air felt fresh.',translation:'雨后空气很清新。',category:'描述与叙事'},
  {term:'a flower-shaped design',pron:'复合形容词',meaning:'花朵形状的图案',example:'The barista made a flower-shaped design in the foam.',translation:'咖啡师在奶泡上做了一个花形图案。',category:'描述与叙事'},
  {term:'give me a calm vibe',pron:'口语表达',meaning:'给我一种平静的感觉',example:'The rainy street gives me a calm vibe.',translation:'雨中的街道给我一种平静的感觉。',category:'描述与叙事'},
  {term:'eventually',pron:'副词',meaning:'最后；最终',example:'Eventually, I got the job offer.',translation:'最后，我拿到了这份工作的 offer。',category:'描述与叙事'},
  {term:'although',pron:'连词',meaning:'尽管；虽然（后面不再加 but）',example:'Although I don’t drink coffee, this one looks delicious.',translation:'虽然我不喝咖啡，但这杯看起来很好喝。',category:'描述与叙事'},
  {term:'constellation',pron:'名词',meaning:'星座',example:'She asked me which constellation I was born under.',translation:'她问我出生时对应的星座是什么。',category:'人物与感受'},
  {term:'emotion',pron:'名词',meaning:'情绪；情感',example:'The story brought up a lot of emotions.',translation:'这个故事勾起了很多情绪。',category:'人物与感受'}
];

const readStore = (key, fallback) => {
  try { const value = localStorage.getItem(`maggie-studio-${key}`); return value === null ? fallback : JSON.parse(value); }
  catch { return fallback; }
};
const writeStore = (key, value) => { try { localStorage.setItem(`maggie-studio-${key}`, JSON.stringify(value)); } catch {} };
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (ch) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

let mastered = new Set(readStore('mastered', []));
let activeFilter = '全部';
let lessonFilter = 'all';
let searchTerm = '';
let selectedMode = 60;
let timerRemaining = selectedMode;
let timerInterval = null;

function showPage(name) {
  const valid = ['home','notes','words','practice'].includes(name) ? name : 'home';
  document.querySelectorAll('.page').forEach((page) => {
    const visible = page.id === `page-${valid}`;
    page.classList.toggle('is-visible', visible);
    page.hidden = !visible;
  });
  document.querySelectorAll('.nav-link').forEach((button) => button.classList.toggle('is-active', button.dataset.page === valid));
  document.getElementById('mainNav').classList.remove('open');
  document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
  window.scrollTo({top:0,behavior:'smooth'});
  if (valid === 'words') renderWords();
}

document.querySelectorAll('.nav-link[data-page]').forEach((button) => button.addEventListener('click', () => showPage(button.dataset.page)));
document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => showPage(button.dataset.go)));
document.querySelectorAll('.brand').forEach((link) => link.addEventListener('click', (event) => { event.preventDefault(); showPage('home'); }));
const nav = document.getElementById('mainNav');
document.getElementById('menuToggle').addEventListener('click', (event) => {
  const open = nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
});

const wordDeck = document.getElementById('wordDeck');
function renderWords() {
  const filtered = words.filter((item) => {
    const matchesFilter = activeFilter === '全部' || item.category === activeFilter;
    const matchesLesson = lessonFilter === 'all' || (item.lesson || 1) === Number(lessonFilter);
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch = !query || [item.term,item.pron,item.meaning,item.example,item.translation,item.category].join(' ').toLowerCase().includes(query);
    return matchesFilter && matchesLesson && matchesSearch;
  });
  document.getElementById('masteredCount').textContent = mastered.size;
  document.getElementById('totalCount').textContent = words.length;
  document.getElementById('visibleCount').textContent = `${filtered.length} 张卡片`;
  document.getElementById('emptyWords').hidden = filtered.length > 0;
  wordDeck.innerHTML = filtered.map((item) => {
    const index = words.indexOf(item);
    const done = mastered.has(index);
    return `<article class="word-card ${done ? 'mastered' : ''}" data-card="${index}" tabindex="0" aria-label="翻开 ${escapeHTML(item.term)}">
      <div class="word-front">
        <div class="word-category"><span>${escapeHTML(item.category.toUpperCase())}</span><span>点开卡片 ↗</span></div>
        <div class="word-topline"><span class="word-term">${escapeHTML(item.term)}</span><button class="speak-word" data-speak="${escapeHTML(item.term)}" title="听发音" aria-label="听 ${escapeHTML(item.term)} 的发音">◖))</button></div>
        <div class="word-pron">${escapeHTML(item.pron)}</div>
        <div class="word-meaning">想一想：这个表达怎么用？</div>
        <div class="word-bottom"><small>CLICK TO REVEAL</small><button class="know-button" data-mark="${index}"><b>${done?'✓':'○'}</b>${done?'已掌握':'标记掌握'}</button></div>
      </div>
      <div class="word-back" hidden>
        <div class="word-category"><span>${escapeHTML(item.category.toUpperCase())}</span><span>释义与例句</span></div>
        <div class="word-meaning"><b>${escapeHTML(item.meaning)}</b></div>
        <div class="word-example"><b>${escapeHTML(item.example)}</b><br>${escapeHTML(item.translation)}</div>
        <div class="word-bottom"><small>放进你自己的句子里</small><button class="know-button" data-mark="${index}"><b>${done?'✓':'○'}</b>${done?'已掌握':'标记掌握'}</button></div>
      </div>
    </article>`;
  }).join('');
}
renderWords();

document.getElementById('wordSearch').addEventListener('input', (event) => { searchTerm = event.target.value; renderWords(); });
document.getElementById('wordFilters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter-chip').forEach((chip) => chip.classList.toggle('selected', chip === button));
  renderWords();
});
document.getElementById('lessonFilters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-lesson-filter]');
  if (!button) return;
  lessonFilter = button.dataset.lessonFilter;
  document.querySelectorAll('#lessonFilters .filter-chip').forEach((chip) => chip.classList.toggle('selected', chip === button));
  renderWords();
});
wordDeck.addEventListener('click', (event) => {
  const mark = event.target.closest('[data-mark]');
  if (mark) {
    const index = Number(mark.dataset.mark);
    mastered.has(index) ? mastered.delete(index) : mastered.add(index);
    writeStore('mastered', [...mastered]);
    renderWords();
    return;
  }
  const speak = event.target.closest('[data-speak]');
  if (speak) {
    event.stopPropagation();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(speak.dataset.speak);
      utterance.lang = 'en-US'; utterance.rate = .88; window.speechSynthesis.speak(utterance);
    }
    return;
  }
  const card = event.target.closest('[data-card]');
  if (card) flipCard(card);
});
wordDeck.addEventListener('keydown', (event) => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-card]')) { event.preventDefault(); flipCard(event.target); }
});
function flipCard(card) {
  const front = card.querySelector('.word-front');
  const back = card.querySelector('.word-back');
  const flipped = !back.hidden;
  front.hidden = !flipped;
  back.hidden = flipped;
  card.classList.toggle('flipped', !flipped);
}

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault(); showPage('words'); document.getElementById('wordSearch').focus();
  }
  if (event.key === 'Escape') { nav.classList.remove('open'); document.getElementById('menuToggle').setAttribute('aria-expanded', 'false'); }
});

const homework = readStore('homework', []);
document.querySelectorAll('[data-homework]').forEach((check) => {
  check.checked = homework.includes(Number(check.dataset.homework));
  check.addEventListener('change', () => {
    const updated = [...document.querySelectorAll('[data-homework]:checked')].map((input) => Number(input.dataset.homework));
    writeStore('homework', updated);
  });
});

const choiceOptions = [
  {text:'I work with KOLs to promote new products.',correct:true},
  {text:'I work KOLs for promotion new products.',correct:false},
  {text:'I collaborate to KOLs and check promotion.',correct:false}
];
function setupChoice() {
  const container = document.getElementById('choiceQuestion');
  const feedback = document.getElementById('choiceFeedback');
  feedback.textContent = ''; feedback.className = 'feedback';
  container.innerHTML = choiceOptions.map((option,i) => `<button class="choice-option" data-choice="${i}">${escapeHTML(option.text)}</button>`).join('');
}
setupChoice();
document.getElementById('choiceQuestion').addEventListener('click', (event) => {
  const optionButton = event.target.closest('[data-choice]'); if (!optionButton) return;
  const answer = choiceOptions[Number(optionButton.dataset.choice)];
  document.querySelectorAll('.choice-option').forEach((button) => {
    button.disabled = true;
    if (choiceOptions[Number(button.dataset.choice)].correct) button.classList.add('correct');
  });
  const feedback = document.getElementById('choiceFeedback');
  if (answer.correct) { feedback.textContent = '答对了！work with / collaborate with + 人；promote + 产品。'; feedback.classList.add('good'); }
  else { optionButton.classList.add('wrong'); feedback.textContent = '再留意动词搭配：work with KOLs，promote new products。'; feedback.classList.add('bad'); }
});
document.getElementById('resetChoice').addEventListener('click', setupChoice);

let roadmapMessageTimer;
document.querySelectorAll('[data-coming]').forEach((button) => button.addEventListener('click', () => {
  const message = document.getElementById('roadmapMessage');
  const lessonNumber = button.dataset.coming;
  message.textContent = `第 ${lessonNumber} 课还没上；课堂笔记、词汇和练习会在课后补进这份课程手册。`;
  message.classList.add('message-active');
  clearTimeout(roadmapMessageTimer);
  roadmapMessageTimer = setTimeout(() => {
    message.textContent = '课程路线依据第一节课的教学规划；未上课程保留为更新位置。';
    message.classList.remove('message-active');
  }, 4200);
}));

document.getElementById('checkGaps').addEventListener('click', () => {
  const answers = ['digital marketing','collaborate with','promote'];
  const selects = [document.getElementById('gap1'),document.getElementById('gap2'),document.getElementById('gap3')];
  let right = 0;
  selects.forEach((select,index) => {
    const correct = select.value === answers[index];
    select.classList.toggle('correct', correct); select.classList.toggle('wrong', !correct);
    if (correct) right++;
  });
  const feedback = document.getElementById('gapFeedback');
  feedback.className = `feedback ${right === 3 ? 'good' : 'bad'}`;
  feedback.textContent = right === 3 ? '完整正确：digital marketing · collaborate with · promote。' : `答对 ${right}/3。试试：digital marketing / collaborate with / promote。`;
});

function updateTimerDisplay() {
  const mins = Math.floor(timerRemaining / 60).toString().padStart(2,'0');
  const secs = (timerRemaining % 60).toString().padStart(2,'0');
  document.getElementById('timerDisplay').textContent = `${mins}:${secs}`;
}
function stopTimer(message) {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
  document.getElementById('timerStart').innerHTML = '开始计时 <span>▶</span>';
  if (message) document.getElementById('timerStatus').textContent = message;
}
document.querySelectorAll('.timer-mode').forEach((button) => button.addEventListener('click', () => {
  stopTimer();
  document.querySelectorAll('.timer-mode').forEach((mode) => mode.classList.toggle('active', mode === button));
  selectedMode = Number(button.dataset.seconds); timerRemaining = selectedMode; updateTimerDisplay();
  document.getElementById('timerStatus').textContent = selectedMode === 60 ? '准备一分钟，记关键词，不写完整答案。' : '开始说吧：背景、两个细节、你的感受和原因。';
}));
document.getElementById('timerStart').addEventListener('click', () => {
  if (timerInterval) { stopTimer('计时暂停了。准备好后可以继续。'); return; }
  if (timerRemaining <= 0) timerRemaining = selectedMode;
  document.getElementById('timerStart').innerHTML = '暂停计时 <span>Ⅱ</span>';
  document.getElementById('timerStatus').textContent = selectedMode === 60 ? '准备中：只写关键词，别急着写句子。' : '计时进行中：自然地说完一个小故事。';
  timerInterval = setInterval(() => {
    timerRemaining--; updateTimerDisplay();
    if (timerRemaining <= 0) { stopTimer(selectedMode === 60 ? '准备时间结束。现在切换到“回答 2 分钟”，开始说。' : '练习结束。回想一下：你有没有解释为什么还记得这个人？'); }
  },1000);
});
document.getElementById('timerReset').addEventListener('click', () => { stopTimer('计时已重置。'); timerRemaining = selectedMode; updateTimerDisplay(); });
updateTimerDisplay();

const sensoryAnswer = document.getElementById('sensoryAnswer');
sensoryAnswer.value = readStore('sensoryAnswer', '');
sensoryAnswer.addEventListener('input', () => {
  writeStore('sensoryAnswer', sensoryAnswer.value);
  document.getElementById('sensorySaved').textContent = '已保存在此浏览器';
});

document.querySelectorAll('[data-page]').forEach((button) => button.setAttribute('aria-label', button.textContent.trim()));
