/* DREAMY ATELIER v4 — gate / char pages / secret room */
const CHARS = {
  shiro: {
    name: "シロ", en: "SHIRO", img: "assets/shiro.jpg", alt: "assets/shiro-alt.jpg",
    poem: "誰にも葬られなかったから、誰かを葬る役目をもらった少女。<br>自分の葬式が始まるのを、もう89年待っている。",
    profile: [["種族", "未葬人＜まだ葬られていない者＞"], ["年齢", "外見16歳／死んでから89年"], ["性別", "女"], ["身長", "148cm"],
      ["好きなもの", "静かな葬儀場、白い百合、冷めたミルク、誰にも踏まれていない雪"],
      ["嫌いなもの", "鏡、自分の名前が呼ばれること、終わらないお別れ"]],
    note: "胸のカメオの肖像は、次に死ぬ人の顔にゆっくり変わっていく。顔が完成したら、シロが迎えに来る。",
    quote: "「大丈夫。痛くないようにするから。……わたしの時は、誰も来なかっただけ」"
  },
  mero: {
    name: "メロ", en: "MERO", img: "assets/mero.jpg", alt: "",
    poem: "「かわいい」って言われない日は、鏡の中で1歳ずつ腐っていく。<br>だから今日も世界で一番かわいく死にかけている。",
    profile: [["種族", "人間"], ["年齢", "18歳"], ["性別", "女"], ["身長", "158cm"],
      ["好きなもの", "頭のケーキ、激甘スイーツ、ピンク、褒め言葉、鏡"],
      ["嫌いなもの", "苦いもの、無視、すっぴんを見られること、誕生日"]],
    note: "頭のケーキは飾りじゃなく、自分の命のロウソク代わり。褒められると甘いものが食べたくなり、食べると若くいられる。",
    quote: "「ねえ、今日のあたし、ちゃんと死ぬほどかわいい？」"
  },
  neru: {
    name: "ネル", en: "NERU", img: "assets/neru.jpg", alt: "",
    poem: "眠れない人の枕元に座って、最後の夢だけは優しくしてあげる。<br>代わりに、その人の「明日」をもらっていく。",
    profile: [["種族", "使者＜眠りの天使＞"], ["年齢", "不明（本人は「起きた回数で数えてる」）"], ["性別", "女（自称）"], ["身長", "155cm"],
      ["好きなもの", "昼寝、温かい布団、うさぎ、静かな病室、泡みたいに消える夢"],
      ["嫌いなもの", "目覚まし時計、朝、コーヒー、起こされること"]],
    note: "うさ耳フードは耳ではなく、眠れない人の声を拾うアンテナ。膝枕で眠らせた人の夢を食べて生きている。",
    quote: "「もうちょっとだけ、起きてていいよ。夢の準備、まだ終わってないから」"
  }
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function show(id) {
  ["#home-view", "#char-view", "#secret-view"].forEach(v => $(v).classList.add("hidden"));
  $(id).classList.remove("hidden");
  window.scrollTo({ top: 0 });
}

function openChar(key) {
  const c = CHARS[key];
  if (!c) return;
  $("#char-content").innerHTML = `
    <div class="char-hero">
      <img class="main" src="${c.img}" alt="${c.name}">
      <h2 class="char-name">${c.name}<small>${c.en}</small></h2>
      <p class="char-poem">${c.poem}</p>
      <dl class="char-profile">${c.profile.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      <p class="char-poem">${c.note}</p>
      <p class="char-quote">${c.quote}</p>
      ${c.alt ? `<img class="char-alt photo" src="${c.alt}" alt="${c.name} もう1枚">` : ""}
    </div>`;
  show("#char-view");
}

$("#gate-cameo").addEventListener("click", () => {
  $("#gate").classList.add("hidden");
  $("#room").classList.remove("hidden");
  window.scrollTo({ top: 0 });
});
$$(".char-icon").forEach(b => b.addEventListener("click", () => openChar(b.dataset.char)));
$("#back-home").addEventListener("click", () => show("#home-view"));
$("#back-from-secret").addEventListener("click", () => { document.body.classList.remove("nightmare"); show("#home-view"); });

$("#ura-toggle").addEventListener("click", () => {
  const on = document.body.classList.toggle("nightmare");
  $("#ura-toggle").textContent = on ? "おもてモード" : "うらモード";
});

let starClicks = 0;
$("#foot-star").addEventListener("click", () => {
  starClicks++;
  if (starClicks >= 5) {
    starClicks = 0;
    document.body.classList.add("nightmare");
    show("#secret-view");
  }
});
