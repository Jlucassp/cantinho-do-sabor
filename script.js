const menuData = {
  lanches: {
    label: "Lanches",
    icon: "sandwich",
    desc: "Hambúrgueres artesanais preparados na hora, com pão macio e ingredientes frescos.",
    items: [
      {
        name: "X-Burguer",
        desc: "Pão, hambúrguer, queijo e alface",
        price: "R$ 12",
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "X-Salada",
        desc: "Hambúrguer, queijo, tomate e alface",
        price: "R$ 14",
        img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "X-Frango",
        desc: "Filé de frango grelhado com queijo",
        price: "R$ 13",
        img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "X-Tudo",
        desc: "Completo com bacon e ovo frito",
        price: "R$ 18",
        img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "X-Bacon",
        desc: "Bacon crocante, queijo e molho especial",
        price: "R$ 16",
        img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "X-Vegetariano",
        desc: "Legumes grelhados e queijo minas",
        price: "R$ 15",
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=75&auto=format&fit=crop",
      },
    ],
  },
  pasteis: {
    label: "Pastéis",
    icon: "package",
    desc: "Massa fina e crocante, recheada com sabores que vão te conquistar.",
    items: [
      {
        name: "Pastel de Carne",
        desc: "Recheio generoso de carne moída",
        price: "R$ 7",
        img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Pastel de Queijo",
        desc: "Queijo derretido na medida",
        price: "R$ 6",
        img: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Pastel de Frango",
        desc: "Frango desfiado temperado",
        price: "R$ 7",
        img: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Pastel Misto",
        desc: "Carne e queijo juntos",
        price: "R$ 8",
        img: "https://images.unsplash.com/photo-1585703900468-13c7a978ad86?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Pastel de Camarão",
        desc: "Camarão ao alho e azeite",
        price: "R$ 10",
        img: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Pastel Pizza",
        desc: "Molho, mozzarella e pepperoni",
        price: "R$ 9",
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=75&auto=format&fit=crop",
      },
    ],
  },
  salgados: {
    label: "Salgados",
    icon: "cookie",
    desc: "Crocantes por fora, macios por dentro. Perfeitos para qualquer hora do dia.",
    items: [
      {
        name: "Coxinha",
        desc: "Frango cremoso com requeijão",
        price: "R$ 5",
        img: "https://images.unsplash.com/photo-1575426132736-1de8bf792183?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Risoles",
        desc: "Camarão ou frango ao molho",
        price: "R$ 5",
        img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Quibe Frito",
        desc: "Carne temperada com hortelã",
        price: "R$ 5",
        img: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Enroladinho",
        desc: "Salsicha envolta em massa crocante",
        price: "R$ 4",
        img: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Pão de Queijo",
        desc: "Artesanal, fresquinho e gostoso",
        price: "R$ 4",
        img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Empada",
        desc: "Frango, palmito ou carne seca",
        price: "R$ 6",
        img: "https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400&q=75&auto=format&fit=crop",
      },
    ],
  },
  caldos: {
    label: "Caldos",
    icon: "soup",
    desc: "Caldos encorpados e bem temperados para aquecer sua alma.",
    items: [
      {
        name: "Caldo de Feijão",
        desc: "Temperado com bacon e linguiça",
        price: "R$ 10",
        img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Caldo Verde",
        desc: "Couve, batata e linguiça",
        price: "R$ 10",
        img: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Caldo de Mocotó",
        desc: "Tradicional e bem temperado",
        price: "R$ 12",
        img: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Caldo de Mandioca",
        desc: "Suave, cremoso e reconfortante",
        price: "R$ 9",
        img: "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=400&q=75&auto=format&fit=crop",
      },
    ],
  },
  bolos: {
    label: "Bolos",
    icon: "cake",
    desc: "Receitas caseiras, macias e irresistíveis. Sabor de vó em cada fatia.",
    items: [
      {
        name: "Bolo de Cenoura",
        desc: "Com cobertura de chocolate",
        price: "R$ 8",
        img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Bolo de Milho",
        desc: "Fofinho e artesanal",
        price: "R$ 8",
        img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Bolo de Fubá",
        desc: "Receita de vó, sabor de casa",
        price: "R$ 8",
        img: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Bolo de Laranja",
        desc: "Perfumado com calda cítrica",
        price: "R$ 9",
        img: "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=400&q=75&auto=format&fit=crop",
      },
    ],
  },
  doces: {
    label: "Doces",
    icon: "candy",
    desc: "O final perfeito para a sua refeição. Doces caseiros feitos com amor.",
    items: [
      {
        name: "Brigadeiro",
        desc: "Caseiro e bem cremoso",
        price: "R$ 3",
        img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Beijinho",
        desc: "Coco fresco ralado",
        price: "R$ 3",
        img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Pudim",
        desc: "Com calda de caramelo",
        price: "R$ 7",
        img: "https://images.unsplash.com/photo-1488477181228-c84dea10a7f2?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Mousse de Maracujá",
        desc: "Cremoso e azedinho",
        price: "R$ 6",
        img: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&q=75&auto=format&fit=crop",
      },
      {
        name: "Quindim",
        desc: "Tradicional e bem docinho",
        price: "R$ 4",
        img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=75&auto=format&fit=crop",
      },
    ],
  },
};

function renderMenu(cat) {
  const d = menuData[cat];
  document.getElementById("menu-heading").textContent = d.label;
  document.getElementById("menu-desc").textContent = d.desc;
  document.getElementById("menuGrid").innerHTML = d.items
    .map(
      (item, i) => `
      <div class="menu-card" style="animation-delay:${i * 0.06}s">
        <img class="menu-card-img" src="${item.img}" alt="${item.name}" loading="lazy" />
        <div class="menu-card-body">
          <div class="menu-card-icon"><i data-lucide="${d.icon}" style="width:20px;height:20px"></i></div>
          <div style="flex:1;min-width:0">
            <div class="menu-card-name">${item.name}</div>
            <div class="menu-card-desc">${item.desc}</div>
          </div>
          <div class="menu-card-price">${item.price}</div>
        </div>
      </div>`,
    )
    .join("");
  lucide.createIcons();
}

function selectCat(el, cat) {
  document
    .querySelectorAll(".cat-pill")
    .forEach((p) => p.classList.remove("active"));
  el.classList.add("active");
  renderMenu(cat);
  setTimeout(
    () =>
      document
        .getElementById("menuGrid")
        .scrollIntoView({ behavior: "smooth", block: "nearest" }),
    80,
  );
}

function toggleMenu() {
  document.getElementById("mobileMenu").classList.toggle("open");
}

/* Progress bar */
const pb = document.getElementById("progressBar");
window.addEventListener(
  "scroll",
  () => {
    const s = document.documentElement;
    pb.style.width =
      (s.scrollTop / (s.scrollHeight - s.clientHeight)) * 100 + "%";
  },
  { passive: true },
);

/* IntersectionObserver */
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 },
);
document
  .querySelectorAll(".reveal, .reveal-left, .reveal-right")
  .forEach((el) => obs.observe(el));

/* Navegação ativa */
const navAs = document.querySelectorAll('.nav-links a[href^="#"]');
document.querySelectorAll("section[id]").forEach((sec) => {
  new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          navAs.forEach((a) => {
            const active = a.getAttribute("href") === "#" + e.target.id;
            a.style.color = active ? "var(--red)" : "";
            a.style.borderColor = active ? "var(--red)" : "transparent";
          });
        }
      });
    },
    { threshold: 0.4 },
  ).observe(sec);
});

/* Init */
renderMenu("lanches");
lucide.createIcons();
