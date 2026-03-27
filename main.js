(function () {
  'use strict';

  // ============================================================
  // 靈魂星球測驗 — Soul Planet Quiz
  // 7 題 ABCD 計數，最多字母 → 對應結果
  // A: 雲端造夢者 / B: 深海觀測者 / C: 極光冒險家 / D: 水晶建築師
  // ============================================================

  // --- 題庫 ---
  var questions = [
    {
      text: '收拾行李時，除了必需品，你決定帶上一件充滿回憶的物品。你會選擇：',
      illustration: './assets/questions/question-01.png',
      options: [
        { text: '一台裝著底片的老相機，想記錄未知的風景', value: 'A' },
        { text: '一本你最愛的書或播放器，需要獨處時的陪伴', value: 'B' },
        { text: '一顆會發光的未知種子，想看看能在外星種出什麼', value: 'C' },
        { text: '一把多功能的瑞士刀，以備不時之需', value: 'D' }
      ]
    },
    {
      text: '太空船逐漸靠近你的專屬星球，從窗外看出去，這顆星球的外觀是：',
      illustration: './assets/questions/question-02.png',
      options: [
        { text: '被粉紫色、柔和的雲層包裹著，看起來很夢幻', value: 'A' },
        { text: '是一顆深藍色的水象星球，表面平靜地反射著星光', value: 'B' },
        { text: '閃爍著霓虹般的螢光綠色，看起來充滿生機與活力', value: 'C' },
        { text: '有著銳利幾何形狀的水晶山脈，結構井然有序', value: 'D' }
      ]
    },
    {
      text: '順利登陸後，你遇到這個星球上的第一位原住民，牠是：',
      illustration: './assets/questions/question-03.png',
      options: [
        { text: '一團毛茸茸的漂浮物，靠近時會發出好聽的風鈴聲', value: 'A' },
        { text: '一個長滿青苔的古老機器人，安靜地注視著你', value: 'B' },
        { text: '一個沒有固定形狀的史萊姆，會模仿你的動作', value: 'C' },
        { text: '一隻俐落的機械鳥，丟下一張地圖後就飛走了', value: 'D' }
      ]
    },
    {
      text: '你找到了這顆星球的「能量核心」，面對這股未知的能量，你的行動是：',
      illustration: './assets/questions/question-04.png',
      options: [
        { text: '坐在它旁邊，閉上眼睛單純感受它的溫暖', value: 'A' },
        { text: '仔細觀察它的結構，試圖理解它的運作原理', value: 'B' },
        { text: '將你帶來的物品放在旁邊，留下自己來過的記號', value: 'C' },
        { text: '在核心附近搭建一個小庇護所，把它當作自己的基地', value: 'D' }
      ]
    },
    {
      text: '在星球上探索時，你發現了一片神秘的「記憶花田」，每朵花都能映出一段回憶。你會：',
      illustration: './assets/questions/question-05.png',
      options: [
        { text: '在花田中蹲下，讓回憶的光芒包圍你，靜靜感受', value: 'A' },
        { text: '仔細觀察花瓣的紋路，研究記憶是如何被儲存的', value: 'B' },
        { text: '摘下幾朵花，嘗試將它們種在其他地方看會不會發芽', value: 'C' },
        { text: '用材料圍出一個保護區，確保花田不會被破壞', value: 'D' }
      ]
    },
    {
      text: '夜晚降臨，星球的夜空展現出從未見過的星座圖。你會：',
      illustration: './assets/questions/question-06.png',
      options: [
        { text: '躺在草地上，對著星空許一個願望', value: 'A' },
        { text: '試著描繪星座圖，記錄下每一個星點的位置', value: 'B' },
        { text: '跟原住民學習用星光足蹈，一起跳舞慶祝', value: 'C' },
        { text: '利用星座的位置製作一張導航地圖，規劃明天的探索路線', value: 'D' }
      ]
    },
    {
      text: '旅程即將結束，你可以從這顆星球帶走一樣東西作為紀念。你會選擇：',
      illustration: './assets/questions/question-07.png',
      options: [
        { text: '一瓶裝著星球降雨的小瓶子，雨滴會發出柔和的光芒', value: 'A' },
        { text: '一塊刻有古老文字的石板，裡面似乎藏著星球的歷史', value: 'B' },
        { text: '一隻會變色的小生物，它自願跟著你回去', value: 'C' },
        { text: '一組星球的稀有礦物樣本，具有研究價值', value: 'D' }
      ]
    }
  ];

  // --- 結果定義 ---
  var results = {
    A: {
      title: '雲端造夢者',
      subtitle: 'Cloud Dreamer',
      color: '#c8a0ff',
      gradient: 'linear-gradient(135deg, #c8a0ff, #ffa0d0)',
      image: './assets/results/result-cloud.png',
      desc: '你的內心世界柔軟且充滿想像力。在現實生活中，你往往是朋友們的傾聽者，具有很強的同理心。你嚮往沒有壓力的環境，討厭衝突。你的專屬星球是一個充滿愛與包容的避風港，當你感到疲憊時，請記得給自己留一點放空的「雲端時間」。',
      traits: ['溫柔共情', '追求和諧', '想像力豐富', '天生傾聽者'],
      traitColor: '#c8a0ff'
    },
    B: {
      title: '深海觀測者',
      subtitle: 'Deep Sea Observer',
      color: '#60c0ff',
      gradient: 'linear-gradient(135deg, #4080c0, #60c0ff)',
      image: './assets/results/result-ocean.png',
      desc: '你擁有一個深邃的老靈魂。你不需要過多的社交來證明自己的價值，獨處反而能為你充電。你看待事物往往比別人更深入、更透徹。你的星球安靜且神秘，蘊含著巨大的智慧。不要害怕自己與大眾不同，你的深刻正是你最迷人的地方。',
      traits: ['內斂深刻', '重視獨立', '洞察力強', '老靈魂'],
      traitColor: '#60c0ff'
    },
    C: {
      title: '極光冒險家',
      subtitle: 'Aurora Explorer',
      color: '#50ff80',
      gradient: 'linear-gradient(135deg, #50ff80, #a0ff60)',
      image: './assets/results/result-aurora.png',
      desc: '你是一個永遠對世界抱持著好奇心的探索者！你不喜歡一成不變的規矩，熱愛新鮮事物，適應力極強。你的專屬星球充滿了變數與驚喜，每一天都有新的奇蹟發生。請繼續保持你的熱情，你的創造力將會在未來為你打開意想不到的大門。',
      traits: ['充滿好奇', '彈性適應', '熱愛表達', '創意無限'],
      traitColor: '#50ff80'
    },
    D: {
      title: '水晶建築師',
      subtitle: 'Crystal Architect',
      color: '#c0d0f0',
      gradient: 'linear-gradient(135deg, #c0d0f0, #e0e8ff)',
      image: './assets/results/result-crystal.png',
      desc: '你是一個腳踏實地、極具解決問題能力的人。面對混亂，你總能冷靜地找出秩序。你重視安全感，喜歡把生活安排得井井有條。你的星球是一座堅不可摧的堡壘，由你的理性和堅持打造而成。在追求目標的同時，偶爾也可以試著放下防備，享受一下意外的美好。',
      traits: ['理性務實', '邏輯清晰', '解決問題', '追求秩序'],
      traitColor: '#c0d0f0'
    }
  };

  // --- 維度標籤 ---
  var dimensionLabels = {
    A: { label: '感性 Emotion', color: '#c8a0ff' },
    B: { label: '理性 Intellect', color: '#60c0ff' },
    C: { label: '冒險 Adventure', color: '#50ff80' },
    D: { label: '務實 Pragmatic', color: '#c0d0f0' }
  };

  // --- 遊戲狀態 ---
  var currentQuestion = 0;
  var scores = { A: 0, B: 0, C: 0, D: 0 };

  // --- 螢幕切換 ---
  function showScreen(id) {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) {
      screens[i].classList.remove('active');
    }
    document.getElementById(id).classList.add('active');
  }

  // --- 開始測驗 ---
  function startQuiz() {
    currentQuestion = 0;
    scores = { A: 0, B: 0, C: 0, D: 0 };
    document.getElementById('q-total').textContent = questions.length;
    showScreen('screen-quiz');
    renderQuestion();
  }

  // --- 渲染題目 ---
  function renderQuestion() {
    var q = questions[currentQuestion];
    document.getElementById('q-current').textContent = currentQuestion + 1;
    document.getElementById('progress-fill').style.width = ((currentQuestion / questions.length) * 100) + '%';
    document.getElementById('question-text').textContent = q.text;

    // 更新插圖（帶淡入效果）
    var img = document.getElementById('question-illustration');
    img.classList.add('fade-out');
    setTimeout(function () {
      img.src = q.illustration;
      img.onload = function () { img.classList.remove('fade-out'); };
    }, 200);

    var container = document.getElementById('options-container');
    container.innerHTML = '';
    for (var i = 0; i < q.options.length; i++) {
      var btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = q.options[i].text;
      btn.setAttribute('data-value', q.options[i].value);
      btn.addEventListener('click', handleAnswer);
      container.appendChild(btn);
    }
  }

  // --- 處理回答 ---
  function handleAnswer(e) {
    var value = e.target.getAttribute('data-value');
    scores[value] += 1;

    currentQuestion++;
    if (currentQuestion < questions.length) {
      showScreen('screen-quiz');
      renderQuestion();
    } else {
      showScreen('screen-loading');
      document.getElementById('progress-fill').style.width = '100%';
      setTimeout(function () {
        showResult();
      }, 2500);
    }
  }

  // --- 計算結果 ---
  function calculateResult() {
    var keys = ['A', 'B', 'C', 'D'];
    var maxKey = 'A';
    var maxVal = scores.A;

    for (var i = 1; i < keys.length; i++) {
      if (scores[keys[i]] > maxVal) {
        maxVal = scores[keys[i]];
        maxKey = keys[i];
      }
    }
    return maxKey;
  }

  // --- 顯示結果 ---
  function showResult() {
    var resultKey = calculateResult();
    var r = results[resultKey];

    document.getElementById('result-image').src = r.image;
    document.getElementById('result-image').alt = r.title;
    document.getElementById('result-title').textContent = r.title;
    document.getElementById('result-subtitle').textContent = r.subtitle;
    document.getElementById('result-title').style.background = r.gradient;
    document.getElementById('result-title').style.webkitBackgroundClip = 'text';
    document.getElementById('result-title').style.webkitTextFillColor = 'transparent';
    document.getElementById('result-title').style.backgroundClip = 'text';
    document.getElementById('result-desc').textContent = r.desc;

    // 結果卡片發光邊框
    var card = document.getElementById('result-card');
    card.style.borderColor = r.color;
    card.style.boxShadow = '0 8px 48px ' + r.color + '33';

    // 特質標籤
    var traitsContainer = document.getElementById('result-traits');
    traitsContainer.innerHTML = '';
    for (var i = 0; i < r.traits.length; i++) {
      var tag = document.createElement('span');
      tag.className = 'trait-tag';
      tag.textContent = r.traits[i];
      tag.style.color = r.traitColor;
      tag.style.borderColor = r.traitColor;
      traitsContainer.appendChild(tag);
    }

    // 維度條
    var maxScore = questions.length;
    var barsContainer = document.getElementById('dimension-bars');
    barsContainer.innerHTML = '';
    var dimKeys = ['A', 'B', 'C', 'D'];
    for (var j = 0; j < dimKeys.length; j++) {
      var key = dimKeys[j];
      var dim = dimensionLabels[key];
      var pct = Math.min(100, Math.round((scores[key] / maxScore) * 100));

      var row = document.createElement('div');
      row.className = 'dim-row';
      row.innerHTML =
        '<div class="dim-label"><span>' + dim.label + '</span><span>' + pct + '%</span></div>' +
        '<div class="dim-bar"><div class="dim-bar-fill" style="width:0%;background:' + dim.color + '"></div></div>';
      barsContainer.appendChild(row);

      (function (el, w) {
        setTimeout(function () {
          el.querySelector('.dim-bar-fill').style.width = w + '%';
        }, 300 + j * 150);
      })(row, pct);
    }

    showScreen('screen-result');
  }

  // --- 分享 ---
  function shareResult() {
    var title = document.getElementById('result-title').textContent;
    var text = '我的靈魂星球是「' + title + '」！你的專屬靈魂星球是什麼？快來測測看！';
    if (navigator.share) {
      navigator.share({ title: '靈魂星球測驗', text: text, url: window.location.href });
    } else {
      var fullText = text + ' ' + window.location.href;
      navigator.clipboard.writeText(fullText).then(function () {
        alert('已複製分享文字到剪貼簿！');
      });
    }
  }

  // --- 重新測驗 ---
  function restartQuiz() {
    startQuiz();
  }

  // --- 全域掛載（供 HTML onclick） ---
  window.startQuiz = startQuiz;
  window.shareResult = shareResult;
  window.restartQuiz = restartQuiz;

  // --- 初始化 ---
  function init() {
    showScreen('screen-start');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
