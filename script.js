const works = [
  {title:"島嶼的日常字典",author:"林予安、陳以樂",year:2025,category:"品牌設計",keywords:"島嶼 字體 文化 採集",image:"photo-1547891654-e66ed7ebb968"},
  {title:"市場裡的第二人生",author:"黃品蓁、周子晴",year:2024,category:"地方創生",keywords:"市場 地方 創生 老屋",image:"photo-1517248135467-4c7edcad34c4"},
  {title:"尚未抵達的房間",author:"張宇辰、李心瑜",year:2024,category:"策展企劃",keywords:"展覽 空間 策展 記憶",image:"photo-1577083552431-6e5fd01aa342"},
  {title:"海風寄來的聲音",author:"許庭瑄",year:2025,category:"數位敘事",keywords:"海洋 聲音 數位 故事",image:"photo-1518837695005-2083093ee35b"},
  {title:"山線慢慢走",author:"蔡孟庭、吳承翰",year:2023,category:"地方創生",keywords:"山線 旅行 地圖 地方",image:"photo-1470770841072-f978cf4d019e"},
  {title:"留白的日子",author:"王以柔",year:2022,category:"品牌設計",keywords:"生活 品牌 包裝 設計",image:"photo-1490312278390-ab64016e0aa9"},
  {title:"聽見老街的顏色",author:"陳柏安、林芷妤",year:2023,category:"策展企劃",keywords:"老街 色彩 展覽 地方",image:"photo-1531058020387-3be344556be6"},
  {title:"回家的路上",author:"李思穎",year:2025,category:"數位敘事",keywords:"家 影像 返鄉 故事",image:"photo-1519608487953-e999c86e7455"},
  {title:"一張紙的旅行",author:"吳沛珊、鄭凱文",year:2024,category:"品牌設計",keywords:"紙 張 手作 永續",image:"photo-1513364776144-60967b0f800f"}
];
const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=750&q=80`;
const grid = document.querySelector("#works-grid"), search = document.querySelector("#search"), year = document.querySelector("#year-filter"), category = document.querySelector("#category-filter");
function renderWorks(){
  const term=search.value.trim().toLowerCase();
  const filtered=works.filter(w=>(year.value==="all"||String(w.year)===year.value)&&(category.value==="all"||w.category===category.value)&&(!term||`${w.title} ${w.author} ${w.category} ${w.keywords}`.toLowerCase().includes(term)));
  grid.innerHTML=filtered.map(w=>`<article class="work-card"><div class="work-image"><img src="${imageUrl(w.image)}" alt="${w.title}作品視覺" loading="lazy"><span class="work-year">${w.year}</span><span class="work-arrow" aria-hidden="true">↗</span></div><div class="work-meta"><span>${w.category}</span><span>STUDENT WORK</span></div><h3>${w.title}</h3><div class="work-author">${w.author}</div></article>`).join("");
  document.querySelector("#result-count").textContent=`顯示 ${filtered.length} 件作品 / 共 ${works.length} 件`;
  document.querySelector("#empty-state").hidden=filtered.length>0;
}
[search,year,category].forEach(el=>el.addEventListener(el===search?"input":"change",renderWorks));
document.querySelector(".menu-toggle").addEventListener("click",e=>{const nav=document.querySelector(".nav"),open=nav.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",String(open));e.currentTarget.setAttribute("aria-label",open?"關閉選單":"開啟選單")});
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>{document.querySelector(".nav").classList.remove("open");document.querySelector(".menu-toggle").setAttribute("aria-expanded","false")}));
renderWorks();
