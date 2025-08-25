// Baratie Menü Verileri
const menu = [
  // 🍣 Sushi
  {
    id: 1,
    title: "Sea King Sushi",
    category: "Sushi",
    price: 250,
    img: "https://media-cdn.tripadvisor.com/media/photo-s/1d/b6/0b/97/sushi-set.jpg",
    desc: "Okyanusun en taze balıklarıyla hazırlanmış Baratie özel sushi tabağı.",
  },
  {
    id: 2,
    title: "Unagi Kabayaki",
    category: "Sushi",
    price: 250,
    img: "https://i5.walmartimages.com/asr/a0e13659-ff25-4c8e-9476-2ce40599108f.d0dfb0f9e79b088f360074eb4b95a4c8.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
    desc: "Izgara yılan balığı, tatlı soya sosu ile marine edilerek servis edilir.",
  },
  {
    id: 3,
    title: "Takoyaki Balls",
    category: "Sushi",
    price: 175,
    img: "https://i.shgcdn.com/dc6c8085-4c12-477a-998b-d47f737ea12e/-/format/auto/-/preview/3000x3000/-/quality/lighter/",
    desc: "Çıtır çıtır ahtapot topları, Japon sokak lezzetlerinden.",
  },

  // 🍜 Ramen
  {
    id: 4,
    title: "Captain’s Ramen",
    category: "Ramen",
    price: 175,
    img: "https://san-j.com/wp-content/uploads/2023/01/Shoyu-Ramen-crop2.jpg",
    desc: "Deniz tuzu ve baharatlarla harmanlanmış sıcak ramen.",
  },
  {
    id: 5,
    title: "Udon Noodles",
    category: "Ramen",
    price: 150,
    img: "https://images.services.kitchenstories.io/qPxoGYoc-J2c31yGX10UPjzc_IY=/3840x0/filters:quality(85)/images.kitchenstories.io/wagtailOriginalImages/R2788-photo-final-2.jpg",
    desc: "Kalın udon erişteleri, sebze ve hafif soslarla servis edilir.",
  },
  {
    id: 6,
    title: "Sea King Ramen",
    category: "Ramen",
    price: 175,
    img: "https://i.redd.it/c06vx9t0me1c1.jpg",
    desc: "Deniz mahsulleriyle zenginleştirilmiş özel ramen çorbası.",
  },

  // 🥟 Snack
  {
    id: 7,
    title: "Golden Tempura",
    category: "Snack",
    price: 125,
    img: "https://delizzious.com/wp-content/uploads/2021/03/vegetable-tempura-3-1.jpg",
    desc: "Karides ve sebzeler altın gibi kızartılmış çıtır tempura.",
  },
  {
    id: 8,
    title: "Gyoza",
    category: "Snack",
    price: 125,
    img: "https://i.lezzet.com.tr/images-xxlarge-recipe/dana-etli-gyoza-5279bed6-5d22-47ee-b2cf-351facd418e7.jpg",
    desc: "Sebzeli ve etli Japon mantıları, kızartılmış şekilde servis edilir.",
  },
  {
    id: 9,
    title: "Karaage",
    category: "Snack",
    price: 150,
    img: "https://www.supergoldenbakes.com/wordpress/wp-content/uploads/2019/05/Karaage_chicken-2-500x500.jpg",
    desc: "Japon usulü çıtır tavuk parçaları.",
  },
  {
    id: 10,
    title: "Onigiri Ship",
    category: "Snack",
    price: 90,
    img: "https://www.justonecookbook.com/wp-content/uploads/2024/11/Tuna-Mayo-Onigiri-1472-I-1.jpg",
    desc: "Yelken gemisi şeklinde servis edilen noriye sarılı onigiri.",
  },

  // 🍰 Dessert
  {
    id: 11,
    title: "Devil Fruit Cake",
    category: "Dessert",
    price: 120,
    img: "https://preview.redd.it/devil-fruit-cake-from-onepiece-anime-v0-gu0sem0eyxeb1.jpg?width=1080&crop=smart&auto=webp&s=8cb87d4c981d05292229324e1fd8b419b1dbf2c2",
    desc: "Şeytan meyvesinden esinlenen, mistik tatlı kek.",
  },
  {
    id: 12,
    title: "Mochi Trio",
    category: "Dessert",
    price: 100,
    img: "https://img.freepik.com/premium-photo/colorful-japanese-sweets-daifuku-mochi-sweets-close-up_195550-1780.jpg",
    desc: "Üç farklı renkte ve aromada pirinç tatlısı topları.",
  },
  {
    id: 13,
    title: "Dango Sticks",
    category: "Dessert",
    price: 90,
    img: "https://int.japanesetaste.com/cdn/shop/articles/how-to-make-hanami-dango-tri-colored-dango-from-scratch-japanese-taste.jpg?v=1737982244&width=5760",
    desc: "Anime’lerde sıkça görülen şişte tatlı toplar.",
  },

  // 🍶 Drinks
  {
    id: 14,
    title: "Ramune Soda",
    category: "Drinks",
    price: 60,
    img: "https://d20aeo683mqd6t.cloudfront.net/articles/title_images/000/041/211/medium/ramune-in-bucket-p81249007_M.jpeg?2024",
    desc: "Japonya’nın ünlü gazozu, renkli şişelerde servis edilir.",
  },
  {
    id: 15,
    title: "Matcha Latte",
    category: "Drinks",
    price: 90,
    img: "https://healthyjungle.rs/wp-content/uploads/2023/05/matcha-green-tea-latte-2021-08-26-17-52-19-utc-scaled.jpg",
    desc: "Yeşil çay aromalı, hafif sütlü içecek.",
  },
  {
    id: 16,
    title: "Sake",
    category: "Drinks",
    price: 120,
    img: "https://keyiflobisi.com/wp-content/uploads/2023/01/sake-japon-kulturu.jpg",
    desc: "Geleneksel Japon pirinç şarabı.",
  },
];

// DOM elementleri
const sectionCenter = document.querySelector(".section-center");
const btnContainer = document.querySelector(".btn-container");

// Sayfa yüklenince çalıştır
window.addEventListener("DOMContentLoaded", () => {
  displayMenuItems(menu);
  displayMenuButtons();
});

// Menü render fonksiyonu
function displayMenuItems(menuItems) {
  let displayMenu = menuItems
    .map((item) => {
      return `
        <article class="menu-items col-12 col-md-6">
          <img src=${item.img} alt=${item.title} class="photo" />
          <div class="menu-info">
            <header class="menu-title">
              <h4>${item.title}</h4>
              <h4 class="price">${item.price} ₺</h4>
            </header>
            <p class="menu-text">${item.desc}</p>
          </div>
        </article>
      `;
    })
    .join("");

  sectionCenter.innerHTML = displayMenu;
}

// Butonları oluşturma
function displayMenuButtons() {
  const categories = menu.reduce(
    (values, item) => {
      if (!values.includes(item.category)) {
        values.push(item.category);
      }
      return values;
    },
    ["All"]
  );

  const categoryBtns = categories
    .map((category) => {
      return `<button class="btn-item" data-id=${category}>${category}</button>`;
    })
    .join("");

  btnContainer.innerHTML = categoryBtns;

  const filterBtns = document.querySelectorAll(".btn-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const category = e.currentTarget.dataset.id;
      const menuCategory =
        category === "All"
          ? menu
          : menu.filter((menuItem) => menuItem.category === category);

      displayMenuItems(menuCategory);
    });
  });
}
