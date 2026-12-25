// ===== 동작 (JavaScript) =====
// 웹 수업 12 + 장비 (사기, 바꿔 끼우기)
//
//  ★ 수업 13 에서 새로 나오는 것
//    ① 목록에 있나?       파이썬  "철검" in 가방        →  JavaScript  hero.가방.includes("철검")
//    ② 대괄호로 꺼내기     hero["공격력"]  은  hero.공격력  과 같은 뜻  (파이썬 딕셔너리처럼!)
//       좋은 점: 이름을 변수에 담아 쓸 수 있음
//         const 능력 = "공격력";   hero[능력] += 2;     → hero.공격력 이 2 늘어남
//         const 능력 = "방어력";   hero[능력] += 2;     → hero.방어력 이 2 늘어남
//       → 그래서 무기와 갑옷을 '함수 하나' 로 장착할 수 있습니다 (연습 3)
//    ③ 바꿔 끼우기 = 헌 것 벗기(능력치 빼기) + 새 것 입기(능력치 더하기)
//
//  수업 12 에서 나온 것: '화면 바꾸기' 와 '배율'
//    화면 바꾸기:  #title 상자와 #game 상자 중 하나만 보이게  (hidden = true / false)
//      → 진짜 게임의 '타이틀 화면 → 게임 화면' 도 이렇게 상자를 숨겼다 보였다 하는 것
//    배율(difficulty):  쉬움 0.7, 보통 1, 어려움 1.4
//      몬스터 체력 × 배율,  공격력 × 배율  →  Math.round(...) 로 반올림
//      예) 드래곤 체력 70:  쉬움 49,  보통 70,  어려움 98
//
//  수업 11 에서 나온 것: 소리
//    소리 = 공기의 떨림.  1 초에 몇 번 떨리는지(Hz, 헤르츠)가 높으면 높은 소리, 낮으면 낮은 소리
//    beep(높이, 길이)  로 '삐-' 소리를 냅니다.  (beep 은 다 만들어 둠. 소리 파일 필요 없음)
//      beep(440, 100)   ← 라(440Hz) 를 0.1 초
//    음 높이표:  도 262  레 294  미 330  파 349  솔 392  라 440  시 494
//               (한 옥타브 위는 2 배)  높은도 523  높은미 659  높은솔 784  아주높은도 1047
//    melody([523, 659, 784])  ← 여러 음을 차례로 (도-미-솔).  이것도 다 만들어 둠
//
//  수업 10 에서 나온 것: '깃발(flag)' 변수
//    guarding = true / false  하나로 "지금 방어 중인가?" 를 기억합니다.
//      방어 버튼 누름        → guarding = true   (깃발 올리기)
//      몬스터가 때릴 때      → guarding 이 true 면 데미지 절반
//      몬스터 차례가 끝나면  → guarding = false  (깃발 내리기)  ← 안 내리면 어떻게 될까요?
//    (주식 trader.py 의 STOP 파일, DRY_RUN = True 도 같은 '깃발' 생각입니다)
//
//  수업 9 에서 나온 것
//    리스트 끝에 넣기     파이썬 result.append(m)     →  JavaScript result.push(m);
//    리스트 길이          파이썬 len(list)            →  JavaScript list.length
//    같지 않다            파이썬 !=                   →  JavaScript !=   (똑같음)
//    무작위 고르기        파이썬 random.choice(list)  →  JavaScript 에는 없어서 직접 만듦 (연습 1)
//
//  수업 8 에서 나온 것:  %  (나머지)
//    7 % 3 = 1   ← 7 을 3 으로 나누면 몫 2, 나머지 1      (파이썬도 똑같이 % )
//    턴:      1  2  3  4  5  6  7  8  9
//    턴 % 3:  1  2  0  1  2  0  1  2  0     ← 3 턴마다 0 이 됨!
//    → "turn % 3 == 0 이면 브레스" 라고 쓰면 3, 6, 9 턴에 브레스
//    (주식에서 "5 일마다 한 번" 같은 걸 만들 때도 이렇게 씁니다)
//
//  수업 7 에서 생각한 것: 게임을 고치면 '예전 저장'은 어떻게 될까?
//    수업 6 에서 저장한 주인공에는 '마나' 가 없습니다. (그때는 마나가 없었으니까!)
//    그걸 그대로 불러오면  hero.마나 → undefined  →  마나 계산이 다 망가짐 (NaN = 숫자 아님)
//    → 불러올 때 '없는 값은 채워 주기' 가 필요합니다. 실제 게임 업데이트도 이렇게 합니다.
//
//  수업 6 에서 나온 것: 브라우저에 저장하기
//    localStorage = 브라우저 안의 작은 저장 공간. '이름 → 글자' 로 저장하고, 껐다 켜도 남아 있음
//      저장     localStorage.setItem("이름", 글자);
//      꺼내기   localStorage.getItem("이름")         ← 저장한 게 없으면 null (파이썬의 None)
//      지우기   localStorage.removeItem("이름");
//    그런데 '글자'만 저장할 수 있어서, hero 같은 묶음은 글자로 바꿔야 합니다:
//      묶음 → 글자   JSON.stringify(hero)     예) '{"이름":"주인공","레벨":2,...}'
//      글자 → 묶음   JSON.parse(글자)
//    (주식 수업에서 positions.json 파일에 장부를 저장한 것과 같은 생각!)
//
// ----- 아래는 수업 5 의 설명 -----
//  새로 나오는 것: JavaScript 로 '모양' 바꾸기
//    글자 바꾸기 (지금까지)    document.getElementById("heroHp").textContent = "30 / 30";
//    너비 바꾸기               document.getElementById("heroBar").style.width = "50%";
//    색 바꾸기                 document.getElementById("heroBar").style.background = "red";
//    → style.속성 = "값"  :  CSS 의  속성: 값;  을 JavaScript 에서 바꾸는 것
//
// ----- 아래는 수업 4 의 설명 -----
//
//  새로 나오는 것              파이썬                              JavaScript
//  목록을 하나씩 꺼내기         for item in SHOP:                   for (const item of SHOP) {  ...  }
//  아무것도 안 돌려주고 끝내기   return                              return;
//  True / False                True / False                        true / false   ← 소문자!
//  같은 글자인가?               if item["이름"] == "물약":           if (item.이름 == "물약") {

function makeHero() {
  return {이름: "주인공", 레벨: 1, 체력: 30, 최대체력: 30, 공격력: 6, 방어력: 0,
          경험치: 0, 필요경험치: 10, 골드: 0, 물약: 1, 마나: 20, 최대마나: 20,
          무기: "맨손", 갑옷: "천옷", 가방: ["맨손", "천옷"]};     // 수업 13: 장비 (가방 = 가진 장비 이름들)
}

// ----- 수업 9: 랜덤 몬스터 -----
// 몇 번째 싸움인지(단계)마다 '후보' 가 있고, 그중 하나를 무작위로 고릅니다.
// (완전히 아무거나 고르면 Lv.1 에 오크가 나올 수 있어서, 단계별로 비슷한 세기끼리 묶음)
function makeMonsters() {
  const tiers = [
    [ {이름: "슬라임", 체력: 15, 최대체력: 15, 공격력: 3, 보상경험치: 6,  보상골드: 8},
      {이름: "박쥐",   체력: 12, 최대체력: 12, 공격력: 4, 보상경험치: 6,  보상골드: 8} ],
    [ {이름: "고블린", 체력: 22, 최대체력: 22, 공격력: 5, 보상경험치: 9,  보상골드: 12},
      {이름: "뱀",     체력: 18, 최대체력: 18, 공격력: 6, 보상경험치: 9,  보상골드: 12} ],
    [ {이름: "늑대",   체력: 28, 최대체력: 28, 공격력: 7, 보상경험치: 12, 보상골드: 15},
      {이름: "해골",   체력: 32, 최대체력: 32, 공격력: 6, 보상경험치: 12, 보상골드: 15} ],
    [ {이름: "오크",   체력: 40, 최대체력: 40, 공격력: 9, 보상경험치: 20, 보상골드: 25},
      {이름: "트롤",   체력: 48, 최대체력: 48, 공격력: 8, 보상경험치: 20, 보상골드: 25} ],
    [ {이름: "🐉 드래곤", 체력: 70, 최대체력: 70, 공격력: 13, 보상경험치: 0, 보상골드: 0, 브레스: true} ],
  ];

  const result = [];                 // 고른 몬스터를 담을 빈 리스트
  for (const tier of tiers) {        // 단계를 하나씩 꺼내서
    let m = pickRandom(tier);        //   그 단계 후보 중 하나를 고르고

    // (수업 9 연습 3) 희귀 몬스터
    //   드래곤이 아니고  그리고  10% 확률이면  →  m 을 makeGoldenSlime() 으로 바꾸기
    //   힌트: 10% 확률은 게임 수업 1 의 치명타와 똑같이  Math.random() < 0.1
    //         드래곤이 아닌가?  →  m.이름 != "🐉 드래곤"      (!= 는 '같지 않다')
    if(m.이름!="🐉 드래곤" && Math.random()<0.1){m=makeGoldenSlime();}

    // (수업 9 연습 2) 고른 몬스터 m 을 result 리스트 끝에 넣기  (한 줄)
    //   파이썬:  result.append(m)       JavaScript:  result.push(m);
       result.push(m);
  }
  applyDifficulty(result, difficulty);   // 수업 12: 난이도만큼 몬스터 세기 조절
  return result;
}

function applyDifficulty(list, rate) {
  // (수업 12 연습 1) list 의 몬스터를 하나씩 꺼내서 (for ... of),  각 몬스터의
  //   ① 체력 = Math.round(체력 × rate)
  //   ② 최대체력 = 체력           (체력바가 꽉 찬 상태로 시작하게)
  //   ③ 공격력 = Math.round(공격력 × rate)
  //   힌트: for 모양은 위의 makeMonsters 의  for (const tier of tiers) { ... }  를 보세요
     for (const l of list){
          
          l.체력=Math.round(l.체력*rate);
          l.최대체력=l.체력;
          l.공격력=Math.round(l.공격력*rate);     
      }
    }
function difficultyName() {          // 배율 → 이름  (제목 옆에 보여주기용, 다 만들어 둠)
  if (difficulty < 1) { return "쉬움"; }
  else if (difficulty > 1) { return "어려움"; }
  else { return "보통"; }
}

function pickRandom(list) {
  // (수업 9 연습 1) list 에서 아무거나 하나를 골라 돌려주기  (한 줄)
  //   리스트 번호는 0 부터 시작 → 후보가 2 개면 번호는 0 또는 1
  //   → randint(0, ???) 로 번호를 뽑아서  return list[번호];
  //   ??? 에 들어갈 것:  list.length 를 쓰면 몇 개짜리 리스트든 됩니다.  (그대로 쓰면 될까요? 왜?)
  return list[randint(0,list.length-1)];                    // ← 지금은 항상 첫 번째. 이 줄을 바꾸세요
}

function makeGoldenSlime() {         // 희귀 몬스터 (다 만들어 둠): 약하지만 골드를 많이 줌
  return {이름: "✨ 황금 슬라임", 체력: 12, 최대체력: 12, 공격력: 2,
          보상경험치: 5, 보상골드: 60, 희귀: true};
}

function announceMonster() {         // 몬스터 등장 메시지 (희귀면 특별 메시지)
  if (monster.희귀 == true) {
    say(`\n✨✨ 희귀 몬스터 ${monster.이름}이(가) 나타났다!! ✨✨`);
  } else {
    say(`\n⚔️ ${monster.이름}이(가) 나타났다!`);
  }
}

// 상점 물건 목록 (파이썬에서는 "1": {...} 딕셔너리였지만, 여기서는 그냥 리스트)
const SHOP = [
  {이름: "물약", 가격: 10},
  // 수업 13: 검/갑옷은 아래 장비 목록(EQUIPS)으로 옮겼습니다
];

// ----- 수업 13: 장비 목록 -----
//   부위: 어디에 끼는지 (hero.무기 / hero.갑옷 에 이름이 들어감)
//   능력: 무엇이 올라가는지 (hero.공격력 / hero.방어력),   값: 얼마나
const EQUIPS = [
  {이름: "맨손",      부위: "무기", 능력: "공격력", 값: 0,  가격: 0},
  {이름: "나무검",    부위: "무기", 능력: "공격력", 값: 2,  가격: 15},
  {이름: "철검",      부위: "무기", 능력: "공격력", 값: 5,  가격: 40},
  {이름: "전설의 검", 부위: "무기", 능력: "공격력", 값: 10, 가격: 100},
  {이름: "천옷",      부위: "갑옷", 능력: "방어력", 값: 0,  가격: 0},
  {이름: "가죽갑옷",  부위: "갑옷", 능력: "방어력", 값: 2,  가격: 20},
  {이름: "강철갑옷",  부위: "갑옷", 능력: "방어력", 값: 4,  가격: 50},
];

let difficulty = 1;                  // 난이도 배율 (수업 12).  makeMonsters 가 쓰니까 그보다 위에!
let hero = makeHero();
let monsters = makeMonsters();
let stage = 0;
let monster = monsters[stage];
let turn = 0;                        // 이번 전투에서 몇 번째 턴인지 (수업 8)
let guarding = false;                // 지금 방어 중인가? (수업 10 의 깃발)
let soundOn = true;                  // 소리 켜짐/꺼짐 (수업 11 의 깃발)

// ----- 수업 11: 소리 내는 함수 (다 만들어 둠. 읽어만 보세요) -----
let audio = null;                    // 브라우저의 '소리 장치'. 처음 소리 낼 때 만듦
                                     // (브라우저는 사용자가 버튼을 누르기 전에는 소리를 못 내게 막아 둠)
function beep(freq, ms, type = "square") {
  if (soundOn == false) { return; }               // 소리 꺼짐이면 아무것도 안 함
  if (audio == null) { audio = new AudioContext(); }
  const osc = audio.createOscillator();           // 떨림 만드는 장치 (oscillator = 발진기)
  const vol = audio.createGain();                 // 소리 크기 조절 장치
  osc.type = type;                                // 소리 모양: "square"(뿅뿅 게임 소리), "sine"(부드러움), "sawtooth"(거침)
  osc.frequency.value = freq;                     // 높이 (Hz)
  vol.gain.setValueAtTime(0.08, audio.currentTime);   // 크기 (0 ~ 1.  너무 크면 시끄러움)
  vol.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + ms / 1000);  // 점점 작아지게
  osc.connect(vol);  vol.connect(audio.destination);   // 발진기 → 크기 → 스피커
  osc.start();
  osc.stop(audio.currentTime + ms / 1000);        // ms 밀리초 뒤에 멈춤
}

function melody(notes) {             // 여러 음을 0.12 초 간격으로 차례로
  for (let i = 0; i < notes.length; i++) {
    setTimeout(function () { beep(notes[i], 150); }, i * 120);   // setTimeout(할 일, 몇 ms 뒤에)
  }
}

// ----- 수업 1~3 에서 만든 것 -----
function randint(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

function say(text) {
  const log = document.getElementById("log");
  log.textContent += text + "\n";
  log.scrollTop = log.scrollHeight;
}

function attack(attacker, defender) {
  let damage = randint(attacker.공격력 - 2, attacker.공격력 + 2);
  if (Math.random() < 0.1) {
    damage *= 2;
    say("💥 치명타!");
    // (수업 11 연습 2) 치명타 소리 — 높고 짧게.  예) beep(1047, 80)  (숫자는 마음대로 바꿔도 됨)
     beep(1047,80);
  }
  const def = defender.방어력 || 0;                // 방어력이 없으면(몬스터) 0  ← 파이썬 .get("방어력", 0)
  damage = Math.max(damage - def, 1);              // 방어력만큼 덜 아프게, 최소 1

  // (수업 10 연습 2) 맞는 쪽이 주인공이고  그리고  방어 중이면 → 데미지 절반 (소수점 버리기)
  //   damage = Math.floor(damage / 2);   그리고   say("🛡️ 방어로 데미지를 절반 막았다!");
  //   힌트: 조건은 수업 5 의 흔들기 (defender == hero) 와 수업 8 의 && 를 합치면 됩니다
  //   생각: 이 코드가 '체력 빼기' 아래에 있으면 어떻게 될까요?
  if(defender==hero&& guarding==true){damage=Math.floor(damage/2);}
  defender.체력 = Math.max(defender.체력 - damage, 0);
  say(`${attacker.이름}의 공격! ${defender.이름}에게 ${damage} 데미지`);

  // (수업 5 연습 3) 맞은 쪽 카드 흔들기
  //   맞은 쪽(defender)이 주인공이면  shake("heroCard"),  아니면  shake("monCard")
  //   힌트: '주인공인가?' 는  defender == hero   (if / else)
     if (defender==hero) {shake("heroCard")}
     else {shake("monCard")};

  // (수업 11 연습 1) 맞는 소리 — 주인공이 맞으면 낮은 소리, 몬스터가 맞으면 높은 소리
  //   예) 주인공:        몬스터:  beep(440, 80)
  //   힌트: 바로 위 흔들기와 똑같은 if / else.  (흔들기 if 안에 같이 넣어도 됩니다)
     if (defender==hero) {beep(150, 150, "sawtooth")}
     else {beep(440, 80)};
}

function heal(character) {
  const amount = randint(10, 15);
  character.체력 = Math.min(character.체력 + amount, character.최대체력);
  say(`${character.이름}이(가) 체력을 ${amount} 회복했다!`);
}

function levelUp(hero) {
  hero.레벨 += 1;
  hero.최대체력 += 8;
  hero.공격력 += 2;
  hero.체력 = hero.최대체력;
  hero.필요경험치 = Math.floor(1.5 * hero.필요경험치);
  // (수업 7 연습 3) 레벨업하면 최대마나 +5, 마나 가득 채우기  (두 줄. 위의 체력 두 줄과 같은 모양)
  hero.최대마나+=5;
  hero.마나=hero.최대마나;

  say(`🆙 레벨업! Lv.${hero.레벨} 최대체력 ${hero.최대체력} 공격력 ${hero.공격력}`);
  // (수업 11 연습 3-①) 레벨업 멜로디 — 올라가는 음.  예) melody([523, 659, 784, 1047])   (도미솔도)
      melody([523, 659, 784, 1047]);
}

function gainExp(hero, amount) {
  hero.경험치 += amount;
  say(`✨ 경험치 +${amount}  (${hero.경험치}/${hero.필요경험치})`);
  while (hero.경험치 >= hero.필요경험치) {
    hero.경험치 -= hero.필요경험치;
    levelUp(hero);
  }
}

function draw() {
  document.getElementById("stageText").textContent = `(${stage + 1} / ${monsters.length})  ${turn}턴  [${difficultyName()}]`;
  document.getElementById("heroName").textContent = hero.이름;
  document.getElementById("heroLv").textContent = `Lv.${hero.레벨}`;
  document.getElementById("heroHp").textContent = `${hero.체력} / ${hero.최대체력}`;
  document.getElementById("heroExp").textContent = `${hero.경험치} / ${hero.필요경험치}`;
  document.getElementById("heroAtk").textContent = hero.공격력;
  document.getElementById("heroDef").textContent = hero.방어력;
  document.getElementById("heroGold").textContent = hero.골드;
  document.getElementById("heroPotion").textContent = hero.물약;
  document.getElementById("btnPotion").textContent = `3) 물약 (${hero.물약})`;
  document.getElementById("monName").textContent = monster.이름;
  // 희귀 몬스터면 카드를 금색으로 (classList.toggle(이름, 참/거짓): 참이면 붙이고 거짓이면 뗌)
  document.getElementById("monCard").classList.toggle("golden", monster.희귀 == true);
  document.getElementById("monHp").textContent = `${monster.체력} / ${monster.최대체력}`;
  setBar("heroBar", hero.체력, hero.최대체력);
  setBar("monBar", monster.체력, monster.최대체력);
  // 마나바: 색은 CSS 에서 파란색으로 고정, 너비만 바꿈
  document.getElementById("heroMp").textContent = `${hero.마나} / ${hero.최대마나}`;
  document.getElementById("heroMpBar").style.width = (hero.마나 / hero.최대마나 * 100) + "%";
  document.getElementById("heroWeapon").textContent = hero.무기;
  document.getElementById("heroArmor").textContent = hero.갑옷;
  drawEquip();
}

// ----- 수업 13: 장비 -----
function findEquip(name) {
  // ★ 연습 1: EQUIPS 에서 이름이 name 인 장비를 찾아 돌려주기.  없으면 null
  //   EQUIPS 를 하나씩 꺼내서 (for ... of),  이름이 name 과 같으면  return 그 장비;
  //   반복이 다 끝날 때까지 못 찾으면  return null;     ← 이 줄은 반복 '밖', 맨 끝에
  //   (수업 12 의 for (const l of list) { ... } 와 같은 모양)
      for(const e of EQUIPS){ if (e.이름==name) {return e};}
          return  false; 
                }


function buyEquip(item) {
  // ★ 연습 2: 장비 사기  (수업 4 의 buy 와 비슷)
  //   ① 이미 가방에 있으면:  say("이미 가지고 있다!")  그리고  return;
  //        힌트: hero.가방.includes(item.이름)          (맨 위 설명 ①)
  //   ② 골드가 모자라면:     say("💸 골드가 부족하다!")  그리고  return;
  //   ③ 골드에서 가격 빼기
  //   ④ 가방에 이름 넣기:    hero.가방.push(item.이름);    (수업 9 의 push)
  //   ⑤ say(`${item.이름}을(를) 샀다!`)
        if (hero.가방.includes(item.이름)) {say("이미 가지고 있다!"); 
          return}
        else if (hero.골드<item.가격){say("💸 골드가 부족하다!");
          return}
        else {hero.골드-=item.가격;
              hero.가방.push(item.이름);
              say(`${item.이름}을(를) 샀다!`);
        }  

}

function equip(item) {
  const old = findEquip(hero[item.부위]);   // 지금 그 부위에 끼고 있는 장비  (예: 무기 → "맨손" 장비)

  // ★ 연습 3: 바꿔 끼우기  (세 줄)
  //   ① 헌 장비 벗기:  hero[item.능력] 에서 old.값 을 빼기
  //   ② 새 장비 입기:  hero[item.능력] 에 item.값 을 더하기
  //   ③ 부위에 새 이름 넣기:  hero[item.부위] = item.이름;
  //   예) 나무검(+2) → 철검(+5):  공격력 - 2 + 5  =  3 늘어남
  //   (hero[item.능력] 이 낯설면 맨 위 설명 ② 를 보세요)
      hero[item.능력]-=old.값;
      hero[item.능력]+=item.값;
      hero[item.부위]=item.이름;

  say(`${item.이름}을(를) 장착했다!`);
}

function drawEquip() {               // 장비 버튼 그리기 (다 만들어 둠)
  const box = document.getElementById("equipItems");
  box.textContent = "";              // 먼저 비우고 다시 그림
  for (const item of EQUIPS) {
    if (item.가격 == 0) { continue; }             // 맨손/천옷은 상점에 안 보이게
    const b = document.createElement("button");
    if (hero[item.부위] == item.이름) {          // 지금 끼고 있음
      b.textContent = `✅ ${item.이름} (+${item.값})`;
      b.className = "equipped";
    } else if (hero.가방.includes(item.이름)) {  // 가지고 있음 → 누르면 장착
      b.textContent = `${item.이름} (+${item.값}) 장착`;
      b.className = "owned";
      b.onclick = function () { equip(item); draw(); };
    } else {                                     // 없음 → 누르면 사기
      b.textContent = `${item.이름} (+${item.값} ${item.능력}) ${item.가격}G`;
      b.onclick = function () { buyEquip(item); draw(); };
    }
    box.appendChild(b);
  }
}

// ----- 수업 5: 새로 만들 것 -----
function setBar(barId, hp, maxHp) {
  const bar = document.getElementById(barId);
  const pct = hp/maxHp*100;
  bar.style.width=pct + "%";
  // (수업 5 연습 1) 막대 너비 = 남은 체력의 퍼센트
  //   ① 퍼센트 계산:  체력 ÷ 최대체력 × 100      예) 15 / 30 * 100 = 50
  //        const pct = ... ;
  //   ② 너비 바꾸기:  bar.style.width = pct + "%";      ← 숫자 뒤에 "%" 글자를 붙여야 함
    

  // (수업 5 연습 2) 퍼센트에 따라 색 바꾸기  (①에서 만든 pct 사용)
  //   50 보다 크면 "#3ba55d"(초록),  25 보다 크면 "#e5a50a"(노랑),  나머지는 "#e5484d"(빨강)
  //   bar.style.background = "..." ;
  //   힌트: if (...) { ... } else if (...) { ... } else { ... }    ← 순서가 중요! (왜일까요?)
   if (pct>50){bar.style.background="#3ba55d"} 
   else if (pct>25){bar.style.background="#e5a50a"}
   else {bar.style.background="#e5484"};
}

function shake(cardId) {             // 카드를 흔들기 (다 만들어 둠)
  const card = document.getElementById(cardId);
  card.classList.remove("shake");    // 흔드는 중이었으면 먼저 떼고
  void card.offsetWidth;             // (브라우저에게 "떼었다"를 알리는 요령. 몰라도 됨)
  card.classList.add("shake");       // 다시 붙이면 → 처음부터 흔들림
}

// ----- 수업 4 에서 직접 쓴 것 -----
function drinkPotion(hero) {
  // (수업 4 연습 1) 물약 마시기.  마셨으면 true, 못 마셨으면 false 를 돌려주기
  //   - 물약이 0 개면:  say("물약이 없다!")  그리고  return false;
  //       (파이썬 때는 이 메시지를 빼먹었었죠! 이번엔 꼭 넣기)
  //   - 있으면:  물약 1 개 줄이기 → 체력 20 회복 (최대체력 넘지 않게, Math.min)
  //             say(`🧪 물약을 마셨다! ...`)  그리고  return true;
  //   ※ JavaScript 는 true / false 가 소문자입니다.
      if (hero.물약==0) { say("물약이 없다!");
                          return false; 
      }
      else { hero.물약-=1;
             hero.체력=Math.min(hero.체력+20,hero.최대체력); 
             say(`🧪 물약을 마셨다! 체력${hero.체력}`);
             return true;
            }
}

function buy(hero, item) {
  // (수업 4 연습 2) 물건 사기  (파이썬 buy 와 같은 순서)
  //   ① 돈 확인 먼저!  골드 < 가격 이면  say("💸 골드가 부족하다!")  그리고  return;
  //   ② 골드에서 가격만큼 빼기
  //   ③ 이름이 "물약" 이면 물약 +1,  "검" 이면 공격력 +3,  "갑옷" 이면 방어력 +2
  //   ④ say(`${item.이름}을(를) 샀다! (남은 골드 ${hero.골드})`)
  //   힌트: if (...) { ... } else if (...) { ... }   ← } 와 else 사이에 ; 없음 (수업 1 기억!)
      if (hero.골드<item.가격){ say("💸 골드가 부족하다!");
                                return;
          }
       else { if(item.이름=="물약"){hero.물약+=1;}
              else if(item.이름=="검"){hero.공격력+=3;}
              else if(item.이름=="갑옷"){hero.방어력+=2;};
              hero.골드-=item.가격;
         say(`${item.이름}을(를) 샀다! (남은 골드 ${hero.골드})`);
        }
      }
// ----- 버튼과 전투 흐름 (다 만들어 둠) -----
function onAttack() { attack(hero, monster); afterHeroTurn(); }
function onHeal()   { heal(hero);            afterHeroTurn(); }
// ----- 수업 7: 새로 만들 것 -----
const FIREBALL_MP = 8;               // 파이어볼에 드는 마나

function fireball(hero, target) {
  // (수업 7 연습 1) 파이어볼.  썼으면 true, 못 썼으면 false  (drinkPotion 과 같은 모양!)
  //   - 마나가 FIREBALL_MP 보다 적으면:  say("🔷 마나가 부족하다!")  그리고  return false;
  //   - 있으면:
  //       마나에서 FIREBALL_MP 만큼 빼기
  //       데미지 = randint(hero.공격력 * 2, hero.공격력 * 2 + 4)      ← 일반 공격의 약 2배
  //       target 의 체력에서 데미지 빼기 (0 아래로 안 내려가게, Math.max)
  //       say(`🔥 파이어볼! ${target.이름}에게 ${데미지} 데미지`)
  //       shake("monCard");   그리고  return true;
    if (hero.마나<FIREBALL_MP){say("🔷 마나가 부족하다!");
      return false;}
    else {hero.마나-=FIREBALL_MP;
        let damage=randint(hero.공격력*2,hero.공격력*2+4);
          target.체력=Math.max(target.체력-damage,0);
          say(`🔥 파이어볼! ${target.이름}에게 ${damage} 데미지`);
          shake("monCard");
          return true;

    }  
    }


function onSkill() {
  if (fireball(hero, monster)) {   // 썼을 때만 턴이 넘어감
    afterHeroTurn();
  } else {
    draw();
  }
}

function onPotion() {
  if (drinkPotion(hero)) {       // 마셨을 때만 턴이 넘어감 (몬스터 반격)
    afterHeroTurn();
  } else {
    draw();                      // 못 마셨으면 턴을 쓰지 않음
  }
}

function afterHeroTurn() {
  // (수업 8 연습 1-①) 턴 수를 1 늘리기
  turn+=1;
  if (monster.체력 > 0) { monsterTurn(); }        // 수업 8: 몬스터 차례를 함수로 분리

  // (수업 7 연습 2) 턴이 끝날 때마다 마나 2 회복  (최대마나를 넘지 않게. heal 함수의 Math.min 참고)
   hero.마나=Math.min(hero.마나+2,hero.최대마나);

  if (hero.체력 == 0) {
    say(`💀 ${monster.이름}에게 패배했다... GAME OVER  (Lv.${hero.레벨})`);
    melody([700,500,300]);
    // ★ 랭킹 R2 연습 2-①: 졌을 때 점수 보내기  (한 줄)   →   sendScore(false);
    //    ( false = "드래곤은 못 잡았음" 이라는 뜻 )
    sendScore(false);

    setBattleButtons(false);
    document.getElementById("btnRestart").hidden = false;
  } else if (monster.체력 == 0) {
    hero.골드 += monster.보상골드;
    say(`🎉 ${monster.이름}을(를) 물리쳤다!  💰 +${monster.보상골드}G`);
    melody([300,500,700]);

    gainExp(hero, monster.보상경험치);
    setBattleButtons(false);
    if (stage == monsters.length - 1) {
      say(`👑 드래곤을 물리치고 세상을 구했다!  최종 Lv.${hero.레벨}`);
      document.getElementById("btnRestart").hidden = false;
      // ★ 랭킹 R2 연습 2-②: 드래곤을 잡았을 때 점수 보내기  (한 줄)   →   sendScore(true);
      //    ( true = "드래곤 잡았음!" → 보너스 1000 점 )
       sendScore(true);

    } else {
      document.getElementById("shop").hidden = false;      // 상점 열기
      document.getElementById("btnNext").hidden = false;
      say("🏪 상점이 열렸다!");
    }
  }
  draw();
}

// ----- 수업 8: 새로 만들 것 -----
function monsterTurn() {
  // (수업 8 연습 2) 브레스 조건
  //   몬스터에게 브레스가 있고 (monster.브레스 == true)  그리고  3 턴마다 (맨 위 % 설명)  이면 → 브레스
  //   힌트: '그리고' 는 &&      예)  if (a == 1 && b == 2) { ... }
  if (monster.브레스==true && turn%3==0) {                                   // ← false 를 지우고 조건을 쓰세요
    // 브레스: 방어력 무시, 공격력의 2 배  (다 만들어 둠)
    let damage = monster.공격력 * 2;             // (수업 10) 바꿀 수 있게 const → let

    // (수업 10 연습 3) 방어 중이면 브레스도 절반  (연습 2 와 같은 모양. 여기선 맞는 쪽이 항상 주인공)
      if(guarding==true){damage=Math.floor(damage/2);};

    hero.체력 = Math.max(hero.체력 - damage, 0);
    say(`🔥🐉 ${monster.이름}의 브레스!!  ${hero.이름}에게 ${damage} 데미지 (방어력 무시)`);
    shake("heroCard");
  } else {
    attack(monster, hero);                       // 평소에는 보통 공격
  }

  // (수업 8 연습 3) 경고 메시지  (보스 게임의 '예고'. 플레이어가 미리 회복할 수 있게)
  //   다음 턴이 브레스 턴이면:  say("⚠️ 드래곤이 숨을 크게 들이쉰다...")
  //   힌트: '다음 턴' 은 turn + 1.   괄호 조심!  (turn + 1) % 3
  //         브레스가 있는 몬스터만! (연습 2 처럼 && 사용)
  if (monster.브레스==true && (turn+1)%3==0){say("⚠️ 드래곤이 숨을 크게 들이쉰다...")} ;

  // (수업 10 연습 4) 몬스터 차례가 끝났으니 깃발 내리기  (한 줄.  ⚠️ let 없이!)
      guarding=false;
}

function onGuard() {
  // (수업 10 연습 1) 방어하기  (세 줄)
  //   ① 깃발 올리기:  guarding 을 true 로   (⚠️ let 없이!)
  //   ② say("🛡️ 방어 자세를 취했다!");
  //   ③ 턴 넘기기:  afterHeroTurn();      ← 위의 onAttack 이 어떻게 생겼는지 보세요
    guarding=true;
    say("🛡️ 방어 자세를 취했다!");
    afterHeroTurn();


}

function onToggleSound() {
  // (수업 11 연습 4) 소리 켜기/끄기 버튼
  //   ① 깃발 뒤집기:  soundOn = !soundOn;      ← ! 는 '반대로'  (true → false, false → true)
  //   ② 버튼 글자 바꾸기:  soundOn 이 true 면 "🔊 소리 켜짐", 아니면 "🔇 소리 꺼짐"
  //      document.getElementById("btnSound").textContent = "...";     (if / else)
        soundOn=!soundOn;
        if (soundOn){document.getElementById("btnSound").textContent = "🔊 소리 켜짐";}
        else {document.getElementById("btnSound").textContent="🔇 소리 꺼짐" ;}
}

function onNext() {
  // (수업 8 연습 1-②) 새 전투니까 턴 수를 0 으로  (⚠️ let 붙이면 안 됨! 수업 3)
  turn=0;
  stage += 1;
  monster = monsters[stage];
  document.getElementById("shop").hidden = true;           // 상점 닫기
  document.getElementById("btnNext").hidden = true;
  setBattleButtons(true);
  announceMonster();
  saveGame();                                              // 새 몬스터를 만날 때마다 저장
  draw();
}

// ----- 수업 6: 새로 만들 것 -----
const SAVE_NAME = "rpgSave";         // 저장 공간에서 쓸 이름

function saveGame() {
  // (수업 12 연습 3-①) 난이도도 같이 저장하기.  아래 묶음에  difficulty: difficulty  를 추가 (쉼표 주의!)
  const data = {hero: hero, stage: stage,difficulty: difficulty,};       // 저장할 것: 주인공 + 몇 번째 몬스터인지

  // (수업 6 연습 1) data 를 글자로 바꿔서 SAVE_NAME 이름으로 저장하기  (한 줄)
  //   힌트: localStorage.setItem(이름, JSON.stringify(...));
    localStorage.setItem(SAVE_NAME, JSON.stringify(data));

  say("💾 저장했다");
}

function loadGame() {
  // 저장된 게 있으면 불러와서 true, 없으면 false
  const text = localStorage.getItem(SAVE_NAME);
  if (text == null) { return false; }            // 저장한 적 없음
  const data = JSON.parse(text);                 // 글자 → 묶음  (data.hero, data.stage)

  // 안전장치: 저장된 내용이 이상하면(예전에 잘못 저장된 것) 지우고 처음부터
  //   (주식 trader.py 가 장부와 증권사 잔고가 다르면 건드리지 않던 것과 같은 생각)
  if (data.hero == undefined || data.stage == undefined) {
    localStorage.removeItem(SAVE_NAME);
    say("⚠️ 저장된 내용이 이상해서 지웠습니다. 처음부터 시작합니다.");
    return false;
  }

  // (수업 6 연습 2) 불러온 것으로 바꾸기
   hero=data.hero;
   stage=data.stage;
   monster=monsters[stage];

  // (수업 7 연습 4) 예전 저장(수업 6)에는 마나가 없음 → 채워 주기
  //   hero.마나 가 undefined 이면:  마나 20, 최대마나 20 넣기
  //   힌트: 위의 '안전장치' if 에서 undefined 를 어떻게 검사했는지 보세요
  //   (확인 방법: 수업 6 에서 저장해 둔 게 있으면, 이 파일을 열었을 때 마나가 NaN 으로 나옵니다)
    if (hero.마나==undefined){hero.마나=20,hero.최대마나=20}

  // 수업 13: 예전 저장에는 장비가 없음 → 기본 장비 채우기 (다 만들어 둠)
  if (hero.가방 == undefined) { hero.무기 = "맨손"; hero.갑옷 = "천옷"; hero.가방 = ["맨손", "천옷"]; }

  // (수업 12 연습 3-②) 난이도 불러오기
  //   difficulty 를 data.difficulty 로.   단, 예전 저장(수업 11 까지)에는 난이도가 없으니
  //   data.difficulty 가 undefined 이면 1 (보통) 로.     (⚠️ let 없이!  바로 위 마나 줄과 같은 생각)
       if(!data.difficulty){difficulty=1}
       else {difficulty=data.difficulty}


  return true;
}

// ----- 수업 12: 화면 바꾸기 -----
function showTitle() {               // 시작 화면 보이기 (다 만들어 둠)
  document.getElementById("game").hidden = true;
  document.getElementById("title").hidden = false;
  // 저장된 게 있을 때만 [이어하기] 버튼 보이기
  document.getElementById("btnContinue").hidden = (localStorage.getItem(SAVE_NAME) == null);

  // ★ 랭킹 R2 연습 1: 시작 화면이 보일 때마다 점수판 불러오기  (한 줄)
  //   맨 아래쪽에 만들어 둔 함수  loadRanking  을 부르세요.   힌트: 함수 이름 + () + ;

    loadRanking();
}

function startGame(rate) {           // 쉬움/보통/어려움 버튼을 누르면 rate 가 0.7 / 1 / 1.4
  // (수업 12 연습 2) 게임 시작하기  (세 줄)
  //   ① 난이도 배율 기억하기:  difficulty 를 rate 로        (⚠️ let 없이!)
  //   ② 시작 화면 숨기기:      document.getElementById("title").hidden = true;
  //   ③ 게임 화면 보이기:      ②와 같은 모양으로 "game" 을 ...
       difficulty=rate;
       document.getElementById("title").hidden = true;
       document.getElementById("game").hidden = false;
       

  newGame();                         // 새 주인공, 새 몬스터로 시작 (아래, 다 만들어 둠)
}

function onContinue() {              // [이어하기] (다 만들어 둠)
  if (loadGame()) {
    monsters = makeMonsters();       // 불러온 난이도로 몬스터를 다시 만들고
    monster = monsters[stage];
    turn = 0;
    document.getElementById("title").hidden = true;
    document.getElementById("game").hidden = false;
    document.getElementById("log").textContent = "";
    setBattleButtons(true);
    say(`💾 저장된 모험을 이어갑니다!  (Lv.${hero.레벨}, ${stage + 1}번째 몬스터, ${difficultyName()})`);
    announceMonster();
    draw();
  } else {
    showTitle();                     // 저장이 이상해서 지워졌으면 시작 화면 그대로
  }
}

function onRestart() {               // [다시 시작] → 이제는 시작 화면으로 돌아가서 난이도부터 다시
  localStorage.removeItem(SAVE_NAME);
  showTitle();
}

function newGame() {
  // (수업 6 연습 3) 다시 시작하면 저장한 것을 지우기  (한 줄)
  //   힌트: 맨 위 설명의 '지우기'
  localStorage.removeItem(SAVE_NAME);
  hero = makeHero();
  monsters = makeMonsters();
  stage = 0;
  monster = monsters[stage];
  // (수업 8 연습 1-③) 여기서도 턴 수를 0 으로
  turn=0; 
  document.getElementById("log").textContent = "";
  document.getElementById("shop").hidden = true;
  document.getElementById("btnRestart").hidden = true;
  document.getElementById("btnNext").hidden = true;
  setBattleButtons(true);
  say(`🗡️ 새로운 모험을 시작합니다!  (난이도: ${difficultyName()})`);
  announceMonster();
  draw();
}

function setBattleButtons(on) {          // 전투 버튼 켜기(true) / 끄기(false)
  document.getElementById("btnAttack").disabled = !on;
  document.getElementById("btnHeal").disabled = !on;
  document.getElementById("btnPotion").disabled = !on;
  document.getElementById("btnSkill").disabled = !on;
  document.getElementById("btnGuard").disabled = !on;
}

// 상점 버튼 만들기: SHOP 목록을 하나씩 꺼내서 버튼을 하나씩 만듦  (파이썬 shop() 의 for 와 같은 생각)
function makeShopButtons() {
  const box = document.getElementById("shopItems");
  for (const item of SHOP) {
    const b = document.createElement("button");              // 새 버튼 만들기
    b.textContent = `${item.이름} ${item.가격}G`;
    b.onclick = function () { buy(hero, item); draw(); };   // 누르면 buy 부르기
    box.appendChild(b);                                     // 상점 칸에 붙이기
  }
}

// ============================================================
// 랭킹 R2: 점수판(서버)과 대화하기  (다 만들어 둠.  천천히 읽어 보세요)
// ============================================================
// 점수판 주소.  지금은 내 컴퓨터의 서버 (start_server.bat 으로 켠 것)
//   R3 에서 인터넷 서버로 옮기면 이 한 줄만 바꾸면 됩니다.
// const RANKING_URL = "http://127.0.0.1:5000/scores";            // (R2) 내 컴퓨터 서버
const RANKING_URL = "https://satch84.pythonanywhere.com/scores";   // (R3) 인터넷 서버 (PythonAnywhere)

// [1단계] 점수판 받아와서 시작 화면에 보여주기
//
//   fetch(주소)  = 그 주소의 서버에게 '부탁 편지'를 보내는 것 (기본은 GET = "보여줘")
//   await       = 답장이 올 때까지 기다리기.  인터넷은 바로 대답이 안 오니까!
//                 (await 를 쓰는 함수는 앞에 async 를 붙여야 하는 약속이 있음)
//   try / catch = 파이썬의 try / except 와 같음.  서버가 꺼져 있어도 게임이 멈추지 않게
async function loadRanking() {
  const box = document.getElementById("rankList");
  try {
    const res = await fetch(RANKING_URL);        // ① 점수판에게 "보여줘" 부탁, 답장 기다리기
    const list = await res.json();               // ② 답장(JSON 글자)을 자바스크립트 리스트로 바꾸기
                                                 //    예) [{name: "드래곤킬러", score: 2500}, ...]
    box.textContent = "";                        // ③ "불러오는 중..." 지우기
    if (list.length == 0) {
      box.innerHTML = "<li>아직 기록이 없어요</li>";
    }
    for (const s of list) {                      // ④ 기록을 하나씩 꺼내서 한 줄(li)씩 붙이기
      const li = document.createElement("li");
      li.textContent = `${s.name}  —  ${s.score}점`;
      box.appendChild(li);
    }
  } catch (e) {
    box.innerHTML = "<li>점수판(서버)에 연결할 수 없어요</li>";   // 서버가 꺼져 있을 때
  }
}

// [2단계] 게임이 끝나면 점수 계산 → 이름 물어보기 → 점수판에 "적어줘" 부탁  (다 만들어 둠)

// 점수 계산법:  (레벨×100 + 이긴 몬스터 수×200 + 남은 골드 + 드래곤 보너스 1000) × 난이도
function calcScore(cleared) {
  let score = hero.레벨 * 100 + stage * 200 + hero.골드;
  if (cleared) { score += 1000; }
  return Math.round(score * difficulty);       // 어려움(1.4)이면 점수도 1.4 배!  (위험과 보상)
}

async function sendScore(cleared) {
  const score = calcScore(cleared);
  await new Promise(r => setTimeout(r, 500));  // 0.5 초 기다리기: 마지막 전투 화면이 먼저 그려지게

  // prompt = 글자를 입력받는 작은 창.  파이썬의 input() 과 같음.  [취소] 를 누르면 null
  const name = prompt(`🏆 점수: ${score}점!\n점수판에 올릴 이름을 입력하세요 (10글자까지)`);
  if (name == null || name.trim() == "") {
    say("점수판에 올리지 않았다.");
    return;                                    // 이름이 없으면 그냥 끝
  }

  try {
    // fetch 에 '옵션 묶음' 을 같이 주면 POST("적어줘") 부탁이 됨
    const res = await fetch(RANKING_URL, {
      method: "POST",                                    // 부탁 종류: 적어줘
      headers: { "Content-Type": "application/json" },   // "편지 내용은 JSON 이에요" 라는 표시
      body: JSON.stringify({ name: name, score: score }) // 편지 내용 (수업 6 저장 때 쓴 JSON.stringify!)
    });
    if (res.ok) {
      say(`📮 점수판에 올렸다!  ${name}  ${score}점`);
    } else {
      say("점수판이 거절했다... (이름이나 점수가 이상함)");    // 서버의 안전장치에 걸림 (400)
    }
  } catch (e) {
    say("점수판(서버)에 연결할 수 없어서 올리지 못했다.");   // 서버가 꺼져 있을 때
  }
}

// 처음 화면
makeShopButtons();
showTitle();                         // 수업 12: 처음엔 시작 화면부터