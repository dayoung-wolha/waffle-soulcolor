/* 1분 소울컬러 테스트 — 월하
   7문항 4지선다 → 8가지 소울컬러 + 지금 필요한 색 + 심층 풀이(와플 광고) + 공유 카드 */
(function () {
  "use strict";

  /* ── 8가지 소울컬러 ─────────────────────────────────── */
  var DATA = [
    {
      no: "01", name: "딥 인디고", family: "밤의 사색가형", hex: "#2B2E6B", hex2: "#7C81D6",
      kw: ["사색", "몰입", "직관"],
      tag: "말하기 전에 한 번 더 생각해요. 그 한 번이 나를 깊게 만들어요.",
      energy: "혼자 있는 시간에 에너지가 차오르는 사람이에요. 겉으로는 조용한데, 하루에 있었던 일을 밤에 몇 번씩 되감아 보죠. 그래서 남들이 지나친 걸 먼저 알아채지만, 막상 설명하려면 시간이 걸려요. 인디고의 힘은 깊이이고, 그 깊이는 서두르지 않을 때 자라요.",
      need: { i: 4,
        b: "요즘 생각이 몸보다 앞서 달려요. 머릿속에서만 돌던 일을 손으로 옮겨 줄 색이 필요해요. 테라코타는 생각을 현실로 내려놓는 색이에요.",
        a: "오늘 하나 — 미뤄 둔 집안일 하나를 10분만 해 보세요. 생각은 손을 움직일 때 정리돼요." },
      match: { i: 1, line: "내 생각을 밖으로 꺼내 주고, 말이 늦어도 기다려 주는 사람이에요." },
      signs: ["생각이 세 번 이상 반복되면 잠들기 전으로 미뤄요.", "사람을 피하고 싶은 날이 사흘 넘게 이어져요."],
      routine: {
        clothes: { t: "네이비 셔츠 위에 크림 니트", d: "색을 한 겹 겹치면 생각도 정리돼요." },
        item: { t: "무광 검정 펜 한 자루", d: "밤에만 켜는 작은 스탠드와 함께 두세요." },
        drink: { t: "캐모마일 티에 꿀 한 스푼", d: "자기 전 30분, 천천히." }
      },
      y2027: { k: "적어 두는 해", when: "3월과 10월에 미뤄 둔 결정이 풀려요", tip: "노트에 결정을 한 줄씩 적어 두면 생각이 일이 돼요." }
    },
    {
      no: "02", name: "선셋 코랄", family: "노을의 실행가형", hex: "#EE6C4D", hex2: "#FFB59C",
      kw: ["온기", "표현", "추진"],
      tag: "마음이 움직이면 몸이 먼저 움직여요. 그게 내 방식이에요.",
      energy: "분위기를 데우는 사람이에요. 웃음이 먼저 나오고, 하겠다고 말한 건 대개 지켜요. 다만 속도가 빨라서 지친 티를 늦게 내죠. 코랄의 힘은 시작하는 힘이고, 그 힘은 쉬는 법을 배울 때 오래가요.",
      need: { i: 5,
        b: "요즘 말이 몸보다 앞서요. 한 박자 쉬어 가게 해 주는 색이 필요해요. 라벤더는 속도를 낮추고 상상을 다시 켜는 색이에요.",
        a: "오늘 하나 — 답장을 보내기 전에 한 번만 더 읽어 보세요. 그 한 번이 오해를 줄여요." },
      match: { i: 2, line: "내 속도를 받아 주고, 멈춰도 괜찮다고 말해 주는 사람이에요." },
      signs: ["약속을 연달아 잡고 하루를 비우지 못해요.", "웃으면서 '피곤하다'는 말은 하지 않아요."],
      routine: {
        clothes: { t: "코랄 니트에 데님", d: "얼굴 가까이 따뜻한 색을 두면 기분이 먼저 올라와요." },
        item: { t: "오렌지 립밤이나 손수건", d: "가방 앞주머니에 하나." },
        drink: { t: "자몽 에이드, 얼음은 적게", d: "너무 차가우면 몸이 먼저 움츠러들어요." }
      },
      y2027: { k: "말이 사람을 데려오는 해", when: "5월과 11월에 제안이 들어와요", tip: "먼저 연락한 사람이 그해의 인연이 돼요." }
    },
    {
      no: "03", name: "포레스트 에메랄드", family: "숲의 회복가형", hex: "#2E7D5B", hex2: "#86D3AE",
      kw: ["안정", "회복", "균형"],
      tag: "흔들려도 결국 다시 중심으로 돌아와요.",
      energy: "누군가의 기댈 곳이 되어 주는 사람이에요. 감정 기복이 적고, 한 번 시작한 일은 오래 갑니다. 다만 '괜찮다'는 말로 자기 감정을 맨 마지막에 꺼내죠. 에메랄드의 힘은 회복력이고, 그 힘은 남보다 나에게 먼저 쓸 때 남아요.",
      need: { i: 7,
        b: "요즘 참는 게 많아요. 하고 싶은 것과 싫은 것을 말하게 해 주는 색이 필요해요. 크림슨은 목소리를 되찾는 색이에요.",
        a: "오늘 하나 — '나는 이게 좋아'를 한 번 말해 보세요. 설명은 붙이지 말고요." },
      match: { i: 4, line: "말보다 손으로 같이 해 주고, 내가 지칠 때 조용히 옆에 있어 주는 사람이에요." },
      signs: ["도와주다 내 일을 밤으로 미뤄요.", "'괜찮아'가 대답의 첫마디예요."],
      routine: {
        clothes: { t: "에메랄드 셔츠에 크림 팬츠", d: "초록은 눈이 쉬는 색이에요." },
        item: { t: "손바닥만 한 화분", d: "물 주는 일 하나가 하루의 중심을 만들어요." },
        drink: { t: "루이보스 티, 우유 없이", d: "따뜻하게 두 잔." }
      },
      y2027: { k: "심는 해", when: "4월과 9월에 오래 해 온 일이 모습을 드러내요", tip: "지금 하는 일을 3개월만 더 이어 가면 결과가 보여요." }
    },
    {
      no: "04", name: "문라이트 실버", family: "달빛의 관찰자형", hex: "#8E9BAE", hex2: "#E2E9F2",
      kw: ["거리", "섬세", "정확"],
      tag: "한 발 뒤에서 볼 때 내가 제일 정확해요.",
      energy: "분위기를 읽는 감각이 좋아요. 앞에 나서기보다 흐름을 보다가, 맞는 순간에 한마디를 던지죠. 그래서 존재감이 늦게 알려지지만 한 번 알려지면 오래 남아요. 실버의 힘은 판단이고, 그 판단은 마음을 말할 때 완성돼요.",
      need: { i: 4,
        b: "요즘 보기만 하고 손대지 않아요. 판단을 결과로 바꿔 줄 색이 필요해요. 테라코타는 확인하게 만드는 색이에요.",
        a: "오늘 하나 — 마음에 두고만 있던 일 하나를 오늘 안에 신청하거나 예약해 보세요." },
      match: { i: 7, line: "내 침묵을 답답해하지 않고 먼저 결정해 주는 사람이에요." },
      signs: ["속으로만 판단하고 확인은 하지 않아요.", "완벽하지 않으면 시작을 미뤄요."],
      routine: {
        clothes: { t: "실버 그레이 니트에 화이트 셔츠", d: "차분한 색은 판단을 맑게 해요." },
        item: { t: "메탈 시계나 은색 이어링", d: "하나만, 크게." },
        drink: { t: "탄산수에 레몬 한 조각", d: "식사 뒤에 시원하게." }
      },
      y2027: { k: "말이 되는 해", when: "1월과 8월에 오해가 풀려요", tip: "생각을 세 문장으로 적어 보내면 관계가 움직여요." }
    },
    {
      no: "05", name: "테라코타", family: "흙의 손맛형", hex: "#B65B33", hex2: "#E8A481",
      kw: ["접지", "손맛", "꾸준"],
      tag: "말보다 결과로 보여 주는 쪽이에요.",
      energy: "실제로 만들어 내는 사람이에요. 계획이 화려하진 않아도 끝까지 갑니다. 몸으로 익힌 감각이 좋아서 손대면 뭔가 남아요. 테라코타의 힘은 현실감이고, 그 힘은 가끔 '왜 하는지'를 물을 때 방향을 얻어요.",
      need: { i: 5,
        b: "요즘 일만 하고 있어요. 해 보지 않은 걸 상상할 자리가 필요해요. 라벤더는 손을 멈추고 하늘을 보게 하는 색이에요.",
        a: "오늘 하나 — 안 가 본 동네 카페나 전시 하나를 검색만 해 보세요." },
      match: { i: 6, line: "같은 속도로 오래 가 주는 사람이에요. 조급하게 재촉하지 않아요." },
      signs: ["쉬는 날에도 일 생각이 남아 있어요.", "'해야지'로 문장을 시작해요."],
      routine: {
        clothes: { t: "테라코타 니트에 면 바지", d: "손이 편한 옷이 일을 편하게 해요." },
        item: { t: "도자기 머그와 작은 화분", d: "매일 만지는 물건일수록 색이 남아요." },
        drink: { t: "보리차나 고구마 라테", d: "따뜻하게, 천천히." }
      },
      y2027: { k: "손에 잡히는 해", when: "6월과 12월에 시작한 일이 값을 가져요", tip: "만든 것 하나만 보여 주면 다음 일이 붙어요." }
    },
    {
      no: "06", name: "스카이 라벤더", family: "하늘의 상상가형", hex: "#9A97E0", hex2: "#CBC7FA",
      kw: ["상상", "확장", "다정"],
      tag: "머릿속에 늘 다른 세계가 하나 더 있어요.",
      energy: "아이디어가 많고 사람에게 다정해요. 아직 오지 않은 일을 미리 그려 보는 힘이 있죠. 다만 시작이 많아지면 끝이 적어져요. 라벤더의 힘은 연결이고, 그 연결은 하나를 끝낼 때 사람들에게 보여요.",
      need: { i: 4,
        b: "요즘 상상이 길어지기만 해요. 손끝으로 옮기게 해 줄 색이 필요해요. 테라코타는 '일단 만들어 보자'를 붙여 주는 색이에요.",
        a: "오늘 하나 — 아이디어 하나를 메모장이 아니라 종이에 세 줄로 적어 보세요." },
      match: { i: 7, line: "내 아이디어에 불을 붙여 주고, '해 보자'고 먼저 밀어 주는 사람이에요." },
      signs: ["새 프로젝트를 서너 개 동시에 열어 둬요.", "밤에 계획만 세우고 아침엔 흐려져 있어요."],
      routine: {
        clothes: { t: "라벤더 셔츠에 크림 니트", d: "연한 색은 생각을 넓혀요." },
        item: { t: "파스텔 노트와 작은 꽃", d: "책상 한쪽에 두면 눈이 자주 갑니다." },
        drink: { t: "라벤더 소다나 우유 거품 라테", d: "오후 세 시에 한 잔." }
      },
      y2027: { k: "하나를 고르는 해", when: "2월과 9월에 선택이 길을 열어요", tip: "적어 둔 아이디어 중 하나만 30일 해 보세요." }
    },
    {
      no: "07", name: "올리브 골드", family: "올리브의 지킴이형", hex: "#A3A24B", hex2: "#D5D48C",
      kw: ["절제", "지속", "신뢰"],
      tag: "천천히 가지만 방향은 잃지 않아요.",
      energy: "한 번 믿으면 오래 가는 사람이에요. 소비도 관계도 함부로 하지 않죠. 그래서 주변에서 '든든하다'는 말을 자주 들어요. 올리브의 힘은 지속이고, 그 지속은 가끔 새로 시작할 때 더 빛나요.",
      need: { i: 7,
        b: "요즘 참고만 있어요. 하고 싶은 걸 말하게 해 주는 색이 필요해요. 크림슨은 결단을 밀어 주는 색이에요.",
        a: "오늘 하나 — 미뤄 둔 '해 보고 싶은 것' 하나를 이번 주 날짜로 정해 보세요." },
      match: { i: 4, line: "같은 속도로 오래 가 주는 사람이에요. 내 계획을 재촉하지 않아요." },
      signs: ["참다가 한 번에 크게 지쳐요.", "'아직은'이라며 새 일을 계속 미뤄요."],
      routine: {
        clothes: { t: "올리브 셔츠에 베이지 팬츠", d: "차분한 색은 판단을 맑게 해요." },
        item: { t: "가죽 카드지갑과 황동 팔찌", d: "오래 쓸수록 색이 깊어지는 것들." },
        drink: { t: "녹차, 또는 올리브 오일 토스트", d: "아침에 하나면 충분해요." }
      },
      y2027: { k: "쌓인 것이 드러나는 해", when: "5월과 11월에 오래 한 일이 인정받아요", tip: "올해는 아낀 돈 하나를 '나를 위한 것'에 써 보세요." }
    },
    {
      no: "08", name: "크림슨 벨벳", family: "벨벳의 열정가형", hex: "#A11D3C", hex2: "#E9738F",
      kw: ["열정", "추진", "존재감"],
      tag: "하고 싶으면 하고, 아니면 안 해요. 그래서 내 말에는 무게가 있어요.",
      energy: "분위기를 바꾸는 사람이에요. 마음에 불이 붙으면 주변까지 데웁니다. 결단이 빠르고, 한 번 정하면 뒤를 잘 안 보죠. 크림슨의 힘은 밀어붙이는 힘이고, 그 힘은 쉼표를 찍을 때 사라지지 않아요.",
      need: { i: 6,
        b: "요즘 앞만 보고 달려요. 스스로 속도를 조절하게 해 주는 색이 필요해요. 올리브는 쉬어도 괜찮다고 알려 주는 색이에요.",
        a: "오늘 하나 — 결정 하나를 미뤄 두고 하루 뒤에 다시 보세요." },
      match: { i: 3, line: "내 열기에 물을 붓지 않고, 균형을 잡아 주는 사람이에요." },
      signs: ["화가 나면 말이 먼저 나가요.", "쉬면 뒤처진다는 느낌이 들어요."],
      routine: {
        clothes: { t: "블랙 니트에 크림슨 립", d: "색은 얼굴에 하나만 두세요." },
        item: { t: "벨벳 파우치와 버건디 향", d: "가방에서 꺼낼 때 기분이 바뀌어요." },
        drink: { t: "히비스커스 티, 차갑게", d: "점심 뒤에 한 잔." }
      },
      y2027: { k: "불을 지피는 해", when: "3월과 10월에 큰 결정이 와요", tip: "결정을 하루 미루면 후회가 줄고 결단은 남아요." }
    }
  ];

  /* ── 7문항 (보기: 주 색 +2, 보조 색 +1) ─────────────── */
  var QS = [
    {
      text: "아침에 눈을 떴을 때, 오늘 하루로 가장 끌리는 모습은?",
      opts: [
        { t: "아무도 없는 시간에 조용히 커피 한 잔", w: [[0, 2], [4, 1]] },
        { t: "밀린 집안일 하나는 꼭 끝내 두기", w: [[6, 2], [4, 1]] },
        { t: "먼저 연락해서 약속 하나 잡아 두기", w: [[1, 2], [5, 1]] },
        { t: "좋아하는 공간에서 다음 계획 그려 보기", w: [[5, 2], [0, 1]] }
      ]
    },
    {
      text: "옷장 앞에 섰을 때, 손이 먼저 가는 색은?",
      opts: [
        { t: "깊은 남색, 먹색", w: [[0, 2], [3, 1]] },
        { t: "따뜻한 오렌지, 코랄", w: [[1, 2], [7, 1]] },
        { t: "초록, 카키", w: [[2, 2], [4, 1]] },
        { t: "연보라, 하늘", w: [[5, 2], [3, 1]] }
      ]
    },
    {
      text: "기운이 바닥났을 때, 나를 다시 채우는 방법은?",
      opts: [
        { t: "혼자 산책하며 생각을 정리한다", w: [[3, 2], [2, 1]] },
        { t: "좋아하는 사람과 수다를 떤다", w: [[1, 2], [5, 1]] },
        { t: "방을 치우고 뭐 하나를 완성한다", w: [[4, 2], [6, 1]] },
        { t: "새로운 걸 하나 시작해 버린다", w: [[7, 2], [5, 1]] }
      ]
    },
    {
      text: "사람들이 나에 대해 자주 하는 말은?",
      opts: [
        { t: "\"생각이 깊다\"", w: [[3, 2], [0, 1]] },
        { t: "\"같이 있으면 편하다\"", w: [[6, 2], [2, 1]] },
        { t: "\"에너지가 좋다\"", w: [[1, 2], [7, 1]] },
        { t: "\"손이 빠르다, 야무지다\"", w: [[4, 2], [6, 1]] }
      ]
    },
    {
      text: "중요한 결정을 앞두고 내가 하는 일은?",
      opts: [
        { t: "장단점을 다 적어 보고 고른다", w: [[3, 2], [6, 1]] },
        { t: "일단 해 보고 나중에 고친다", w: [[7, 2], [1, 1]] },
        { t: "마음이 편한 쪽을 고른다", w: [[2, 2], [0, 1]] },
        { t: "가장 설레는 쪽을 고른다", w: [[5, 2], [7, 1]] }
      ]
    },
    {
      text: "하루 중 '아, 이게 나다' 싶은 순간은?",
      opts: [
        { t: "밤 열한 시, 불 끄고 혼자 있는 시간", w: [[0, 2], [2, 1]] },
        { t: "누군가에게 \"고마워\"를 들었을 때", w: [[2, 2], [1, 1]] },
        { t: "손으로 뭔가를 완성했을 때", w: [[4, 2], [6, 1]] },
        { t: "모두의 시선이 나에게 모였을 때", w: [[7, 2], [1, 1]] }
      ]
    },
    {
      text: "요즘 나를 가장 힘들게 하는 건?",
      opts: [
        { t: "의미 없는 반복", w: [[5, 2], [7, 1]] },
        { t: "갑자기 바뀌는 계획", w: [[6, 2], [4, 1]] },
        { t: "쉬어도 쉰 것 같지 않은 날", w: [[7, 2], [3, 1]] },
        { t: "너무 많은 사람과 부대끼는 것", w: [[0, 2], [3, 1]] }
      ]
    }
  ];

  var $id = function (s) { return document.getElementById(s); };
  var state = { step: 0, answers: [], soul: 0, score: 0 };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ── 질문 ───────────────────────────────────────────── */
  function renderQuestion() {
    var q = QS[state.step];
    $id("q-now").textContent = String(state.step + 1);
    $id("q-label").textContent = "문항 " + String(state.step + 1).padStart(2, "0");
    $id("q-text").textContent = q.text;
    $id("q-fill").style.width = Math.round(((state.step + 1) / QS.length) * 100) + "%";
    var bar = document.querySelector(".progress");
    if (bar) bar.setAttribute("aria-valuenow", String(state.step + 1));

    var box = $id("options");
    box.innerHTML = "";
    var keys = ["A", "B", "C", "D"];
    q.opts.forEach(function (o, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt";
      b.setAttribute("data-i", String(i));
      b.innerHTML = '<span class="opt-key">' + keys[i] + "</span><span>" + esc(o.t) + "</span>";
      b.addEventListener("click", function () { pick(i, b); });
      box.appendChild(b);
    });
    window.scrollTo(0, 0);
  }

  function pick(i, btn) {
    state.answers[state.step] = i;
    btn.classList.add("is-picked");
    var btns = $id("options").children;
    for (var k = 0; k < btns.length; k++) btns[k].disabled = true;
    setTimeout(function () {
      if (state.step < QS.length - 1) {
        state.step += 1;
        renderQuestion();
      } else {
        showResult();
      }
    }, 170);
  }

  function bindQuiz() {
    $id("btn-start").addEventListener("click", function () {
      state.step = 0;
      state.answers = [];
      $id("view-start").hidden = true;
      $id("view-result").hidden = true;
      $id("view-quiz").hidden = false;
      renderQuestion();
    });
    $id("btn-back").addEventListener("click", function () {
      if (state.step === 0) {
        $id("view-quiz").hidden = true;
        $id("view-start").hidden = false;
        window.scrollTo(0, 0);
        return;
      }
      state.step -= 1;
      renderQuestion();
    });
  }

  /* ── 채점 ───────────────────────────────────────────── */
  function tally() {
    var t = [0, 0, 0, 0, 0, 0, 0, 0];
    var prim = [0, 0, 0, 0, 0, 0, 0, 0];
    state.answers.forEach(function (ai, qi) {
      var o = QS[qi].opts[ai];
      if (!o) return;
      o.w.forEach(function (pair) {
        t[pair[0]] += pair[1];
        if (pair[1] === 2) prim[pair[0]] += 1;
      });
    });
    return { pts: t, prim: prim };
  }

  /* 동점일 때: 주 색으로 더 많이 뽑힌 쪽 → 마지막 문항의 주 색 (점수 순서 편향 방지) */
  function topOf(t, prim) {
    var lastPrimary = 0;
    var lastO = QS[QS.length - 1].opts[state.answers[QS.length - 1]];
    if (lastO) lastO.w.forEach(function (p) { if (p[1] === 2) lastPrimary = p[0]; });

    var best = 0;
    var keyBest = [-1, -1, -1];
    for (var i = 0; i < t.length; i++) {
      var key = [t[i], prim[i], i === lastPrimary ? 1 : 0];
      if (key[0] > keyBest[0] ||
          (key[0] === keyBest[0] && key[1] > keyBest[1]) ||
          (key[0] === keyBest[0] && key[1] === keyBest[1] && key[2] > keyBest[2])) {
        best = i; keyBest = key;
      }
    }
    return best;
  }

  function scoreOf(pts) {
    return Math.min(96, 58 + Math.round((38 * pts) / 10));
  }

  function gradeOf(score) {
    if (score >= 92) return "S";
    if (score >= 85) return "A";
    if (score >= 78) return "B";
    return "C";
  }

  function hexToRgb(hex) {
    var h = hex.replace("#", "");
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  /* ── 결과 ───────────────────────────────────────────── */
  function showResult() {
    var res = tally();
    var idx = topOf(res.pts, res.prim);
    var d = DATA[idx];
    var score = scoreOf(res.pts[idx]);
    state.soul = idx;
    state.score = score;

    var rgb = hexToRgb(d.hex);
    var card = $id("soul-card");
    card.style.setProperty("--c", d.hex);
    card.style.setProperty("--c2", d.hex2);
    card.style.setProperty("--cglow", "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ",.45)");

    $id("res-no").textContent = "SOUL COLOR " + d.no;
    $id("res-name").textContent = d.name;
    $id("res-family").textContent = d.family;
    $id("res-hex").textContent = d.hex.toUpperCase();
    $id("res-tag").textContent = d.tag;

    $id("res-score").textContent = "0";
    $id("res-grade").textContent = gradeOf(score);
    $id("res-score-fill").style.width = "8%";
    var m = 0;
    var timer = setInterval(function () {
      m += 3;
      if (m >= score) { m = score; clearInterval(timer); }
      $id("res-score").textContent = String(m);
      $id("res-score-fill").style.width = m + "%";
    }, 20);

    $id("res-kw").innerHTML = d.kw.map(function (k) { return '<span class="kw">#' + esc(k) + "</span>"; }).join("");
    $id("res-energy").textContent = d.energy;

    var nd = DATA[d.need.i];
    $id("need-dot").style.background = nd.hex;
    $id("need-name").textContent = nd.name;
    $id("need-body").textContent = d.need.b;
    $id("need-action").textContent = d.need.a;

    var md = DATA[d.match.i];
    $id("match-dot").style.background = md.hex;
    $id("res-match").textContent = md.name;
    $id("res-matchline").textContent = d.match.line;

    $id("res-signs").innerHTML = d.signs.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");

    /* 심층 초기화 */
    $id("deep-lock").hidden = false;
    $id("deep-body").hidden = true;
    $id("deep-body").innerHTML = "";
    $id("deep-note").hidden = true;
    $id("deep-open").disabled = false;
    $id("deep-open").textContent = "광고 보고 심층 풀이 열기";

    var saved = false;
    try { saved = localStorage.getItem("soul.deep." + idx) === "1"; } catch (e) {}
    if (saved) paintDeep();

    $id("view-quiz").hidden = true;
    $id("view-start").hidden = true;
    $id("view-result").hidden = false;
    window.scrollTo(0, 0);

    try {
      if (window.waffle && window.waffle.preloadInterstitial) window.waffle.preloadInterstitial();
    } catch (e) {}
  }

  function paintDeep() {
    var d = DATA[state.soul];
    var html = [
      block("오늘의 컬러 루틴 · 옷", d.routine.clothes.t, d.routine.clothes.d),
      block("오늘의 컬러 루틴 · 소품", d.routine.item.t, d.routine.item.d),
      block("오늘의 컬러 루틴 · 음료", d.routine.drink.t, d.routine.drink.d),
      '<div class="deep-block"><p class="deep-k">2027 소울컬러 운세</p><p class="deep-v">' + esc(d.y2027.k) +
        '</p><p class="deep-d">' + esc(d.y2027.when + " · " + d.y2027.tip) + "</p></div>",
      '<p class="deep-foot">재미로 보는 테스트예요. 정답은 없어요.</p>'
    ];
    $id("deep-body").innerHTML = html.join("");
    $id("deep-body").hidden = false;
    $id("deep-lock").hidden = true;
  }

  function block(k, v, dsc) {
    return '<div class="deep-block"><p class="deep-k">' + esc(k) + '</p><p class="deep-v">' + esc(v) +
      '</p><p class="deep-d">' + esc(dsc) + "</p></div>";
  }

  function bindDeep() {
    var btn = $id("deep-open"), note = $id("deep-note");
    btn.addEventListener("click", function () {
      btn.disabled = true;
      note.hidden = true;
      var done = function (msg) {
        try { localStorage.setItem("soul.deep." + state.soul, "1"); } catch (e) {}
        paintDeep();
        if (msg) { note.textContent = msg; note.hidden = false; }
      };
      var W = window.waffle;
      if (W && typeof W.interstitial === "function") {
        Promise.resolve(W.interstitial()).then(function (r) {
          if (r && r.shown) done("");
          else done("지금은 광고 없이 열었어요.");
        }).catch(function () { done("지금은 광고 없이 열었어요."); });
      } else {
        setTimeout(function () { done("지금은 광고 없이 열었어요."); }, 260);
      }
    });
  }

  /* ── 복사·공유 ──────────────────────────────────────── */
  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function flash(btn, msg, keep) {
    var old = btn.getAttribute("data-old") || btn.textContent;
    btn.setAttribute("data-old", old);
    btn.textContent = msg;
    clearTimeout(btn._t);
    btn._t = setTimeout(function () { btn.textContent = old; }, keep || 1700);
  }

  function shareText() {
    var d = DATA[state.soul];
    return "1분 소울컬러 테스트\n" +
      "나의 소울컬러: " + d.name + " (" + d.family + ")\n" +
      "키워드 " + d.kw.map(function (k) { return "#" + k; }).join(" ") + "\n" +
      "지금 필요한 색: " + DATA[d.need.i].name + " · 찰떡 궁합: " + DATA[d.match.i].name + "\n" +
      "1분 소울컬러 테스트 · 월하";
  }

  function bindShare() {
    var btn = $id("btn-share");
    btn.addEventListener("click", function () {
      var text = shareText();
      if (navigator.share) {
        navigator.share({ text: text }).then(function () {
          flash(btn, "공유 창을 열었어요");
        }).catch(function () {
          copyToClipboard(text).then(function (ok) { flash(btn, ok ? "복사했어요" : "잠시 뒤 다시"); });
        });
        return;
      }
      copyToClipboard(text).then(function (ok) { flash(btn, ok ? "복사했어요" : "잠시 뒤 다시"); });
    });
  }

  /* ── 결과 카드 (1080×1350) ──────────────────────────── */
  function roundRect(x, rx, ry, w, h, r) {
    x.beginPath();
    x.moveTo(rx + r, ry);
    x.arcTo(rx + w, ry, rx + w, ry + h, r);
    x.arcTo(rx + w, ry + h, rx, ry + h, r);
    x.arcTo(rx, ry + h, rx, ry, r);
    x.arcTo(rx, ry, rx + w, ry, r);
    x.closePath();
  }

  function wrap(x, text, maxW) {
    var out = [], line = "";
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (x.measureText(line + ch).width > maxW && line) {
        out.push(line);
        line = ch;
      } else line += ch;
    }
    if (line) out.push(line);
    return out;
  }

  function drawCard() {
    var W = 1080, H = 1350;
    var c = document.createElement("canvas");
    c.width = W; c.height = H;
    var x = c.getContext("2d");
    var d = DATA[state.soul];
    var nd = DATA[d.need.i];
    var md = DATA[d.match.i];
    var serif = '"Noto Serif KR", "Nanum Myeongjo", "Apple SD Gothic Neo", serif';
    var sans = '"Noto Sans KR", "Apple SD Gothic Neo", sans-serif';

    /* 배경 */
    var bg = x.createLinearGradient(0, 0, W * 0.4, H);
    bg.addColorStop(0, "#0B1225");
    bg.addColorStop(0.55, "#121D38");
    bg.addColorStop(1, "#090F1E");
    x.fillStyle = bg;
    x.fillRect(0, 0, W, H);

    var halo = x.createRadialGradient(W * 0.5, 372, 40, W * 0.5, 372, 640);
    halo.addColorStop(0, "rgba(" + hexToRgb(d.hex).join(",") + ",.5)");
    halo.addColorStop(1, "rgba(9,15,30,0)");
    x.fillStyle = halo;
    x.fillRect(0, 0, W, H);

    var glow = x.createRadialGradient(W - 40, 30, 20, W - 40, 30, 420);
    glow.addColorStop(0, "rgba(217,182,92,.22)");
    glow.addColorStop(1, "rgba(217,182,92,0)");
    x.fillStyle = glow;
    x.fillRect(0, 0, W, H);

    /* 금색 테두리 */
    roundRect(x, 40, 40, W - 80, H - 80, 34);
    x.strokeStyle = "rgba(217,182,92,.34)";
    x.lineWidth = 2;
    x.stroke();

    /* 상단 */
    x.fillStyle = "#D9B65C";
    x.font = "700 26px " + sans;
    x.fillText("1분 소울컬러 테스트", 92, 112);
    x.fillStyle = "#8E836C";
    x.textAlign = "right";
    x.fillText("월하", W - 92, 112);
    x.textAlign = "left";

    x.fillStyle = "rgba(217,182,92,.28)";
    x.fillRect(92, 138, W - 184, 1);

    /* 컬러 오브 */
    var cx = W / 2, cy = 372, r = 148;
    var og = x.createRadialGradient(cx - 46, cy - 54, 12, cx, cy, r);
    og.addColorStop(0, "rgba(255,255,255,.62)");
    og.addColorStop(0.32, d.hex2);
    og.addColorStop(0.78, d.hex);
    og.addColorStop(1, "#05080F");
    x.beginPath();
    x.arc(cx, cy, r, 0, Math.PI * 2);
    x.fillStyle = og;
    x.fill();
    x.strokeStyle = "rgba(255,255,255,.18)";
    x.lineWidth = 2;
    x.stroke();

    /* 이름 */
    x.textAlign = "center";
    x.fillStyle = "#9C8F73";
    x.font = "700 22px " + sans;
    x.fillText("SOUL COLOR " + d.no, cx, 596);

    x.fillStyle = "#F7EFDD";
    x.font = "800 80px " + serif;
    x.fillText(d.name, cx, 686);

    /* 유형 pill */
    x.font = "800 26px " + sans;
    var famW = x.measureText(d.family).width + 52;
    roundRect(x, cx - famW / 2, 716, famW, 54, 27);
    x.fillStyle = "rgba(217,182,92,.14)";
    x.fill();
    x.strokeStyle = "rgba(217,182,92,.42)";
    x.lineWidth = 1.5;
    x.stroke();
    x.fillStyle = "#F1DDA9";
    x.fillText(d.family, cx, 752);

    /* 키워드 */
    x.fillStyle = "#EBD9AB";
    x.font = "700 32px " + sans;
    x.fillText(d.kw.map(function (k) { return "#" + k; }).join("   "), cx, 838);

    /* 한 줄 */
    x.fillStyle = "#E4D9C0";
    x.font = "500 31px " + sans;
    var lines = wrap(x, d.tag, W - 240);
    var ty = 906;
    lines.slice(0, 2).forEach(function (l) {
      x.fillText(l, cx, ty);
      ty += 46;
    });

    /* 아래 카드 2개 */
    var cw = (W - 184 - 24) / 2;
    roundRect(x, 92, 1004, cw, 168, 24);
    x.fillStyle = "rgba(255,255,255,.045)";
    x.fill();
    x.strokeStyle = "rgba(217,182,92,.26)";
    x.lineWidth = 1.5;
    x.stroke();

    roundRect(x, 92 + cw + 24, 1004, cw, 168, 24);
    x.fillStyle = "rgba(255,255,255,.045)";
    x.fill();
    x.stroke();

    x.textAlign = "left";
    x.fillStyle = "#9C8F73";
    x.font = "700 22px " + sans;
    x.fillText("지금 필요한 색", 122, 1048);
    x.fillText("찰떡 컬러 궁합", 122 + cw + 24, 1048);

    x.beginPath();
    x.arc(131, 1096, 10, 0, Math.PI * 2);
    x.fillStyle = nd.hex;
    x.fill();
    x.beginPath();
    x.arc(131 + cw + 24, 1096, 10, 0, Math.PI * 2);
    x.fillStyle = md.hex;
    x.fill();

    x.fillStyle = "#F7EFDD";
    x.font = "800 32px " + serif;
    x.fillText(nd.name, 154, 1107);
    x.fillText(md.name, 154 + cw + 24, 1107);

    x.fillStyle = "#B9AE97";
    x.font = "500 21px " + sans;
    x.fillText("하루 10분 보충", 122, 1148);
    x.fillText("함께할 때 편한 색", 122 + cw + 24, 1148);

    /* 푸터 */
    x.textAlign = "center";
    x.fillStyle = "#C0A45F";
    x.font = "700 24px " + sans;
    x.fillText("1분 소울컬러 테스트  ·  월하", cx, 1242);
    x.fillStyle = "#7E7461";
    x.font = "500 21px " + sans;
    x.fillText("재미로 보는 테스트예요 · 정답은 없어요", cx, 1278);
    x.textAlign = "left";

    return c.toDataURL("image/png");
  }

  function dataUrlToBlob(url) {
    var bin = atob(url.split(",")[1]);
    var len = bin.length;
    var buf = new Uint8Array(len);
    for (var i = 0; i < len; i++) buf[i] = bin.charCodeAt(i);
    return new Blob([buf], { type: "image/png" });
  }

  function bindCard() {
    var sheet = $id("sheet");
    var img = $id("share-img");
    var dl = $id("btn-download");
    var native = $id("btn-native");

    function openSheet() {
      var url = drawCard();
      img.src = url;
      dl.href = url;
      sheet.hidden = false;
      if (navigator.canShare && navigator.share) {
        try {
          var f = new File([dataUrlToBlob(url)], "소울컬러_결과.png", { type: "image/png" });
          if (navigator.canShare({ files: [f] })) {
            native.hidden = false;
            native.onclick = function () {
              navigator.share({ files: [f], text: shareText() }).catch(function () {});
            };
          }
        } catch (e) {}
      }
    }
    $id("btn-card").addEventListener("click", openSheet);
    $id("sheet-close").addEventListener("click", function () { sheet.hidden = true; });
    sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.hidden = true; });
  }

  function bindAgain() {
    $id("btn-again").addEventListener("click", function () {
      state.step = 0;
      state.answers = [];
      $id("view-result").hidden = true;
      $id("view-start").hidden = true;
      $id("view-quiz").hidden = false;
      renderQuestion();
    });
  }

  bindQuiz();
  bindDeep();
  bindShare();
  bindCard();
  bindAgain();

  /* 검증용 */
  window.__soul = {
    answer: function (list) {
      state.answers = list.slice(0, QS.length);
      state.step = QS.length - 1;
      showResult();
    },
    state: function () { return { soul: state.soul, score: state.score, answers: state.answers.slice() }; },
    data: function () { return DATA.map(function (d) { return d.name; }); }
  };
})();
