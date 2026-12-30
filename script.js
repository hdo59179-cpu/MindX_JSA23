// 1. DỮ LIỆU 15 MÓN ĂN ĐẶC SẢN HUẾ (6 DANH MỤC)
const hueFoods = new Array(
  {
    id: 1,
    name: "Nem Công Chả Phượng Cung Đình",
    category: "cung-dinh",
    categoryName: "Món ăn cung đình",
    featured: true,
    likes: 158,
    image: "https://picsum.photos",
    shortDesc: "Tuyệt tác ẩm thực tiến vua tạo hình chim công, chim phượng tinh xảo từ giò lụa và nem chua.",
    fullDesc: "Món ăn đứng đầu Bát Trân cung đình Huế xưa, kết hợp vị chua cay mặn ngọt tinh tế cùng nghệ thuật cắt tỉa rau củ công phu.",
    price: 180000,
    address: "Nhà hàng Cung Đình (3 Nguyễn Sinh Sắc, TP. Huế)"
  },
  {
    id: 2,
    name: "Cơm Sen Cung Đình Huế",
    category: "cung-dinh",
    categoryName: "Món ăn cung đình",
    featured: false,
    likes: 124,
    image: "https://picsum.photos",
    shortDesc: "Cơm dẻo gói trong lá sen hồ Tịnh Tâm, quyện hương sen thanh khiết cùng hạt sen, tôm, chả.",
    fullDesc: "Từng hạt cơm trắng ngần hấp cùng hạt sen bùi bở, tôm tươi, đậu Hà Lan và giò lụa thái hạt lựu ủ trong lá sen thơm ngát.",
    price: 95000,
    address: "Tịnh Gia Viên (20/3 Lê Thánh Tôn, TP. Huế)"
  },
  {
    id: 3,
    name: "Yến Sào Chưng Đường Phèn Hạt Sen",
    category: "cung-dinh",
    categoryName: "Món ăn cung đình",
    featured: false,
    likes: 110,
    image: "https://picsum.photos",
    shortDesc: "Món ngự thiện đại bổ dâng lên hoàng tộc triều Nguyễn, thanh mát và bổ dưỡng.",
    fullDesc: "Tổ yến Khánh Hòa chưng cách thủy cùng hạt sen hồ Tịnh Tâm và đường phèn, giữ trọn hương vị thanh khiết chốn hoàng cung.",
    price: 220000,
    address: "Nhà hàng Y Thảo Garden (3 Thạch Hãn, TP. Huế)"
  },
  {
    id: 4,
    name: "Cơm Hến Cồn Hến",
    category: "dan-gian",
    categoryName: "Món ăn dân gian",
    featured: true,
    likes: 185,
    image: "https://picsum.photos",
    shortDesc: "Cơm nguội trộn hến xào đậm vị, tóp mỡ giòn rụm, đậu phộng rang và nước luộc hến nóng.",
    fullDesc: "Món ăn dân dã mang đủ vị cay, mặn, ngọt, bùi kết hợp cùng hến cồn Hến, mắm ruốc, dọc mùng, khế chua và ớt tương.",
    price: 25000,
    address: "Cơm hến Hoa Đông (64 Kiệt 7 Ưng Bình, Cồn Hến)"
  },
  {
    id: 5,
    name: "Vả Trộn Tôm Thịt",
    category: "dan-gian",
    categoryName: "Món ăn dân gian",
    featured: false,
    likes: 96,
    image: "https://picsum.photos",
    shortDesc: "Trái vả xứ Huế luộc chín thái mỏng trộn tôm thịt, rau thơm, xúc bánh tráng nướng giòn.",
    fullDesc: "Vị bùi bùi, hơi chát nhẹ của trái vả hòa cùng vị ngọt của tôm đất, thịt ba chỉ và mè rang thơm lừng.",
    price: 45000,
    address: "Quán Hạnh (11 Phó Đức Chính, TP. Huế)"
  },
  {
    id: 6,
    name: "Mẹt Bánh Bèo - Nậm - Lọc",
    category: "banh-hue",
    categoryName: "Bánh Huế",
    featured: true,
    likes: 192,
    image: "https://picsum.photos",
    shortDesc: "Mẹt thập cẩm 3 loại bánh truyền thống nhân tôm thịt đậm đà chấm nước mắm ớt ngọt.",
    fullDesc: "Gồm bánh bèo chén mềm mịn phủ tôm chấy, bánh nậm gói lá dong thanh tao và bánh bột lọc dai trong nhân tôm đỏ.",
    price: 35000,
    address: "Quán Bà Đỏ (8 Nguyễn Bỉnh Khiêm, TP. Huế)"
  },
  {
    id: 7,
    name: "Bánh Khoái Thượng Tứ",
    category: "banh-hue",
    categoryName: "Bánh Huế",
    featured: false,
    likes: 134,
    image: "https://picsum.photos",
    shortDesc: "Bánh chiên giòn nhân tôm, thịt, trứng cút ăn kèm nước lèo đậu phộng gan heo béo ngậy.",
    fullDesc: "Vỏ bánh dày giòn rụm, ăn kèm rau sống, vả chát, khế chua và chén nước lèo sền sệt nấu từ gan heo, mè rang.",
    price: 40000,
    address: "Bánh khoái Hồng Mai (110 Đinh Tiên Hoàng, TP. Huế)"
  },
  {
    id: 8,
    name: "Bánh Ép Thuận An (Đĩa 5 cái)",
    category: "banh-hue",
    categoryName: "Bánh Huế",
    featured: false,
    likes: 118,
    image: "https://picsum.photos",
    shortDesc: "Bánh bột lọc ép mỏng trên khuôn gang nóng hổi cùng trứng, thịt, hành lá cuốn rau răm.",
    fullDesc: "Món ăn vặt trứ danh của giới trẻ Huế, cuốn cùng rau răm, dưa leo, đồ chua và chấm nước mắm tỏi ớt chua ngọt.",
    price: 25000,
    address: "Bánh ép Gia Di (52 Bà Triệu, TP. Huế)"
  },
  {
    id: 9,
    name: "Bún Bò Huế Đặc Biệt",
    category: "mon-nuoc",
    categoryName: "Món nước",
    featured: true,
    likes: 230,
    image: "https://picsum.photos",
    shortDesc: "Nước dùng đậm đà hương sả, mắm ruốc cùng thịt bắp bò, giò heo và chả cua.",
    fullDesc: "Linh hồn của ẩm thực Huế với nước dùng ninh từ xương ống bò, dậy mùi sả cây và mắm ruốc Huế kèm rau sống thái nhỏ.",
    price: 45000,
    address: "Bún bò Bà Tuyết (47 Nguyễn Công Trứ, TP. Huế)"
  },
  {
    id: 10,
    name: "Bánh Canh Cá Lóc Thủy Dương",
    category: "mon-nuoc",
    categoryName: "Món nước",
    featured: false,
    likes: 109,
    image: "https://picsum.photos",
    shortDesc: "Sợi bột gạo xắt tay mềm dai trong nước dùng cá lóc đồng ngọt thanh, dậy mùi hành nén.",
    fullDesc: "Cá lóc đồng rim thấm gia vị cùng củ nén thơm nồng, ăn kèm sợi bánh canh bột gạo và ớt bột chưng cay xé lưỡi.",
    price: 30000,
    address: "Bánh canh cá lóc O Thu (Thủy Dương, Hương Thủy)"
  },
  {
    id: 11,
    name: "Bánh Canh Nam Phổ",
    category: "mon-nuoc",
    categoryName: "Món nước",
    featured: false,
    likes: 115,
    image: "https://picsum.photos",
    shortDesc: "Nước dùng sánh mịn màu đỏ gạch của tôm cua giã nhuyễn hòa quyện cùng sợi bánh bột gạo.",
    fullDesc: "Món ăn truyền thống hơn trăm năm tuổi của làng Nam Phổ, vị ngọt thanh tự nhiên từ tôm đất và cua đồng.",
    price: 30000,
    address: "Bánh canh Nam Phổ Thúy (16 Phạm Hồng Thái, TP. Huế)"
  },
  {
    id: 12,
    name: "Chè Bột Lọc Heo Quay",
    category: "che-hue",
    categoryName: "Chè Huế",
    featured: true,
    likes: 175,
    image: "https://picsum.photos",
    shortDesc: "Món chè độc đáo kết hợp vị mặn béo của thịt quay và lớp vỏ bột lọc dai giòn.",
    fullDesc: "Viên bột lọc bọc nhân thịt heo quay rim mặn ngọt, chan nước đường gừng thanh mát giải nhiệt đặc trưng cố đô.",
    price: 20000,
    address: "Chè Hẻm (1 Kiệt 29 Hùng Vương, TP. Huế)"
  },
  {
    id: 13,
    name: "Chè Hạt Sen Long Nhãn",
    category: "che-hue",
    categoryName: "Chè Huế",
    featured: false,
    likes: 142,
    image: "https://picsum.photos",
    shortDesc: "Món chè tiến vua thanh tao với hạt sen bùi bở lồng trong cùi nhãn giòn ngọt.",
    fullDesc: "Hạt sen hồ Tịnh Tâm ninh mềm giữ nguyên hạt, lồng khéo léo vào trái nhãn lồng tươi trong nước đường phèn.",
    price: 25000,
    address: "Chè Mợ Tôn Đích (Công viên Thương Bạc, TP. Huế)"
  },
  {
    id: 14,
    name: "Mè Xửng Thiên Hương",
    category: "dac-san",
    categoryName: "Đặc sản Huế",
    featured: false,
    likes: 148,
    image: "https://picsum.photos",
    shortDesc: "Kẹo dẻo thơm lừng vị mè rang, đậu phộng bùi béo và mạch nha ngọt thanh làm quà.",
    fullDesc: "Đặc sản gói trọn tình đất Cố đô, dẻo thơm không dính răng, thưởng thức tuyệt vời nhất cùng tách trà sen nóng.",
    price: 40000,
    address: "Cơ sở Mè Xửng Thiên Hương (20 Chi Lăng, TP. Huế)"
  },
  {
    id: 15,
    name: "Tôm Chua Huế Cô Ri",
    category: "dac-san",
    categoryName: "Đặc sản Huế",
    featured: true,
    likes: 162,
    image: "https://picsum.photos",
    shortDesc: "Tôm đất đỏ au lên men tự nhiên cùng riềng, tỏi, ớt tạo vị chua cay mặn ngọt hài hòa.",
    fullDesc: "Hũ tôm chua đậm đà hương vị truyền thống, ăn kèm thịt ba chỉ luộc, vả chát, khế chua và bún tươi.",
    price: 65000,
    address: "Tôm chua Cô Ri (184 Tăng Bạt Hổ, TP. Huế)"
  }
);

// 2. DỮ LIỆU BÀI VIẾT LỊCH SỬ & CÂU CHUYỆN ẨM THỰC HUẾ
const hueStories = new Array(
  {
    id: 1,
    title: "Lịch sử Kinh đô Phú Xuân và sự ra đời của Ẩm thực Cung đình",
    date: "Lịch sử Cố đô • 6 phút đọc",
    image: "https://picsum.photos",
    summary: "Từ thủ phủ Đàng Trong của các chúa Nguyễn đến kinh đô triều Nguyễn, Phú Xuân – Huế đã trở thành nơi hội tụ tinh hoa ẩm thực cả nước.",
    content: "Năm 1687, chúa Nguyễn Phúc Thái chọn vùng đất Phú Xuân (Huế ngày nay) làm thủ phủ Đàng Trong. Đến năm 1802, vua Gia Long lên ngôi và chính thức định đô tại Huế, mở ra kỷ nguyên rực rỡ kéo dài 143 năm của triều đại nhà Nguyễn.\n\nTrong chốn hoàng cung uy nghi, đội ngũ ngự trù được tuyển chọn từ những đầu bếp giỏi nhất khắp ba miền Bắc – Trung – Nam. Từ đó hình thành nên nghệ thuật ẩm thực cung đình chuẩn mực với Bát Trân (8 món quý tiến vua), đòi hỏi sự tinh xảo từ khâu chọn nguyên liệu đến cách bày biện như một bức tranh nghệ thuật."
  },
  {
    id: 2,
    title: "Hành trình của Bún Bò Huế từ làng Vân Cù ra thế giới",
    date: "Văn hóa Ẩm thực • 5 phút đọc",
    image: "https://picsum.photos",
    summary: "Ít ai biết tô bún bò trứ danh bắt nguồn từ nghề làm bún truyền thống hơn 400 năm tuổi tại làng Vân Cù bên bờ sông Bồ.",
    content: "Làng Vân Cù (xã Hương Toàn, thị xã Hương Trà) từ lâu đã nổi tiếng là cái nôi của nghề làm bún truyền thống xứ Huế. Từ những sợi bún trắng ngần làm từ gạo tuyển chọn, người dân nơi đây đã kết hợp với nước dùng ninh từ xương bò, sả cây và mắm ruốc – gia vị linh hồn của miền Trung.\n\nĐiểm làm nên sự khác biệt của Bún Bò Huế chính là sự cân bằng tuyệt đối: vị ngọt thanh từ xương hầm, hương thơm nồng nàn của sả, chút mặn mà sâu lắng của mắm ruốc và màu đỏ cam quyến rũ từ dầu điều, ớt chưng."
  },
  {
    id: 3,
    title: "Cồn Hến và ký ức gánh hàng rong bên dòng Hương Giang",
    date: "Giai thoại Dân gian • 4 phút đọc",
    image: "https://picsum.photos",
    summary: "Từ món ăn tận dụng cơm nguội của người dân vạn đò nghèo khó, cơm hến đã trở thành biểu tượng văn hóa ẩm thực đường phố Huế.",
content: "Cồn Hến nằm giữa dòng sông Hương thơ mộng từ bao đời nay nổi tiếng với nghề cào hến. Tương truyền xưa kia, một gia đình nghèo ở Cồn Hến không có thức ăn nên đã lấy cơm nguội trộn với hến xào, thêm chút rau thơm, tóp mỡ và nước luộc hến nóng.\n\nKhông ngờ sự kết hợp ngẫu hứng ấy lại tạo ra một món ăn hội tụ đủ đầy ngũ vị chua, cay, mặn, ngọt, bùi, khiến từ người dân lao động đến bậc vua chúa đều say mê."
},
{
id: 4,
title: "Vì sao người Huế sáng tạo ra món Chè Bột Lọc Heo Quay?",
date: "Bí mật Món ngon • 4 phút đọc",
image: "picsum.photos",
summary: "Sự kết hợp tưởng chừng đối lập giữa thịt heo quay mặn béo và nước đường gừng ngọt thanh tạo nên biểu tượng sáng tạo của chè Huế.",
content: "Huế được mệnh danh là kinh đô của các loại chè với hơn 36 thứ chè cung đình và dân gian. Trong số đó, chè bột lọc heo quay luôn khiến du khách phương xa tò mò nhất.\n\nThịt heo quay giòn bì được cắt hạt lựu, rim với đường và gia vị cho đậm đà rồi bọc khéo léo trong lớp bột lọc trong veo. Khi luộc chín và chan nước đường gừng ấm nóng, vị mặn, béo, ngọt, cay hòa quyện tạo nên trải nghiệm vị giác độc nhất vô nhị."
}
);
const formatVND = (amount) => amount.toLocaleString("vi-VN") + "đ";
// 3. QUẢN LÝ LOCALSTORAGE
function readStorage(key, fallback) {
try {
const raw = localStorage.getItem(key);
return raw ? JSON.parse(raw) : fallback;
} catch (err) {
return fallback;
}
}
let users = readStorage("hue_users", new Array());
let currentUser = readStorage("hue_current_user", null);
let cart = readStorage("hue_cart", new Array());
let likedIds = readStorage("hue_liked_ids", new Array(1, 4, 6, 9, 12, 15));
function createFoodCard(food) {
const card = document.createElement("div");
card.className = "food-card";
const img = document.createElement("img");
img.src = food.image;
img.alt = food.name;
img.className = "food-img";
const isLiked = likedIds.includes(food.id);
const favBtn = document.createElement("button");
favBtn.type = "button";
favBtn.className = "fav-btn";
favBtn.textContent = (isLiked ? "❤️ " : "🤍 ") + food.likes;
favBtn.addEventListener("click", () => toggleFavorite(food.id));
const body = document.createElement("div");
body.className = "card-body";
const tagSpan = document.createElement("span");
tagSpan.className = "tag";
tagSpan.textContent = food.categoryName;
const titleH3 = document.createElement("h3");
titleH3.textContent = food.name;
const descP = document.createElement("p");
descP.textContent = food.shortDesc;
body.appendChild(tagSpan);
body.appendChild(titleH3);
body.appendChild(descP);
const footer = document.createElement("div");
footer.className = "card-footer";
const priceSpan = document.createElement("span");
priceSpan.className = "price";
priceSpan.textContent = formatVND(food.price);
const actionsDiv = document.createElement("div");
actionsDiv.className = "card-actions";
const btnDetail = document.createElement("button");
btnDetail.type = "button";
btnDetail.className = "btn-detail";
btnDetail.textContent = "Chi tiết";
btnDetail.addEventListener("click", () => openFoodModal(food.id));
const btnAdd = document.createElement("button");
btnAdd.type = "button";
btnAdd.className = "btn-add";
btnAdd.textContent = "+ Đặt món";
btnAdd.addEventListener("click", () => addToCart(food.id));
actionsDiv.appendChild(btnDetail);
actionsDiv.appendChild(btnAdd);
footer.appendChild(priceSpan);
footer.appendChild(actionsDiv);
card.appendChild(img);
card.appendChild(favBtn);
card.appendChild(body);
card.appendChild(footer);
return card;
}
// 4. HIỂN THỊ DỮ LIỆU TƯƠNG ỨNG VỚI TỪNG TRANG HTML
let currentCategory = "all";
let currentSearch = "";
function renderPageContent() {
// Trang chủ (index.html)
const featuredGrid = document.getElementById("featured-grid");
const favoriteGrid = document.getElementById("favorite-grid");
if (featuredGrid && favoriteGrid) {
featuredGrid.innerHTML = "";
hueFoods.filter(f => f.featured).slice(0, 3).forEach(food => {
featuredGrid.appendChild(createFoodCard(food));
});
favoriteGrid.innerHTML = "";
hueFoods.filter(f => likedIds.includes(f.id)).sort((a, b) => b.likes - a.likes).slice(0, 3).forEach(food => {
favoriteGrid.appendChild(createFoodCard(food));
});
}
// Trang Khám phá món ăn (kham-pha.html)
const exploreGrid = document.getElementById("explore-grid");
if (exploreGrid) {
exploreGrid.innerHTML = "";
const filtered = hueFoods.filter(food => {
const matchCat = currentCategory === "all" || food.category === currentCategory;
const matchText = food.name.toLowerCase().includes(currentSearch.toLowerCase());
return matchCat && matchText;
});
if (filtered.length === 0) {
const msg = document.createElement("p");
msg.style.textAlign = "center";
msg.style.gridColumn = "1 / -1";
msg.style.color = "#777";
msg.textContent = "Không tìm thấy món ăn phù hợp với từ khóa của bạn.";
exploreGrid.appendChild(msg);
} else {
filtered.forEach(food => exploreGrid.appendChild(createFoodCard(food)));
}
}
// Trang Lịch sử & Câu chuyện (cau-chuyen.html)
const storiesGrid = document.getElementById("stories-grid");
if (storiesGrid) {
storiesGrid.innerHTML = "";
hueStories.forEach(story => {
const card = document.createElement("div");
card.className = "story-card";
const img = document.createElement("img");
img.src = story.image;
img.alt = story.title;
img.className = "story-img";
const body = document.createElement("div");
body.className = "story-body";
const topDiv = document.createElement("div");
const dateSpan = document.createElement("span");
dateSpan.className = "tag";
dateSpan.textContent = story.date;
const titleH3 = document.createElement("h3");
titleH3.textContent = story.title;
const sumP = document.createElement("p");
sumP.textContent = story.summary;
topDiv.appendChild(dateSpan);
topDiv.appendChild(titleH3);
topDiv.appendChild(sumP);
const readBtn = document.createElement("button");
readBtn.type = "button";
readBtn.className = "btn-purple";
readBtn.textContent = "Đọc toàn bộ bài viết";
readBtn.addEventListener("click", () => openStoryModal(story.id));
body.appendChild(topDiv);
body.appendChild(readBtn);
card.appendChild(img);
card.appendChild(body);
storiesGrid.appendChild(card);
});
}
}
function toggleFavorite(foodId) {
const food = hueFoods.find(f => f.id === foodId);
if (!food) return;
if (likedIds.includes(foodId)) {
likedIds = likedIds.filter(id => id !== foodId);
food.likes -= 1;
} else {
likedIds.push(foodId);
food.likes += 1;
}
localStorage.setItem("hue_liked_ids", JSON.stringify(likedIds));
renderPageContent();
}
// Lọc danh mục & Tìm kiếm
document.querySelectorAll(".filter-btn").forEach(btn => {
btn.addEventListener("click", () => {
const activeBtn = document.querySelector(".filter-btn.active");
if (activeBtn) activeBtn.classList.remove("active");
btn.classList.add("active");
currentCategory = btn.dataset.category;
renderPageContent();
});
});
const searchInput = document.getElementById("search-input");
if (searchInput) {
searchInput.addEventListener("input", (e) => {
currentSearch = e.target.value.trim();
renderPageContent();
});
}
// 5. QUẢN LÝ MODAL
function openModal(id) {
const el = document.getElementById(id);
if (el) el.style.display = "flex";
}
function closeModal(id) {
const el = document.getElementById(id);
if (el) el.style.display = "none";
}
document.querySelectorAll(".close-modal").forEach(btn => {
btn.addEventListener("click", () => closeModal(btn.dataset.target));
});
window.addEventListener("click", (e) => {
if (e.target.classList.contains("modal")) {
e.target.style.display = "none";
}
});
let selectedFoodId = null;
function openFoodModal(id) {
const food = hueFoods.find(f => f.id === id);
if (!food) return;
selectedFoodId = id;
document.getElementById("modal-img").src = food.image;
document.getElementById("modal-title").textContent = food.name;
document.getElementById("modal-tag").textContent = food.categoryName;
document.getElementById("modal-desc").textContent = food.fullDesc;
document.getElementById("modal-price").textContent = formatVND(food.price);
document.getElementById("modal-address").textContent = food.address;
openModal("food-modal");
}
const modalAddBtn = document.getElementById("modal-add-cart");
if (modalAddBtn) {
modalAddBtn.addEventListener("click", () => {
if (selectedFoodId) {
addToCart(selectedFoodId);
closeModal("food-modal");
}
});
}
function openStoryModal(id) {
const story = hueStories.find(s => s.id === id);
if (!story) return;
document.getElementById("story-modal-img").src = story.image;
document.getElementById("story-modal-date").textContent = story.date;
document.getElementById("story-modal-title").textContent = story.title;
document.getElementById("story-modal-body").textContent = story.content;
openModal("story-modal");
}
// 6. ĐĂNG KÝ & ĐĂNG NHẬP BẰNG EMAIL
const authButtons = document.getElementById("auth-buttons");
const userPanel = document.getElementById("user-panel");
const userDisplayName = document.getElementById("user-display-name");
function updateAuthUI() {
if (currentUser) {
authButtons.classList.add("hidden");
userPanel.classList.remove("hidden");
userDisplayName.textContent = currentUser.fullname;
const orderNameInput = document.getElementById("order-name");
if (orderNameInput) orderNameInput.value = currentUser.fullname;
} else {
authButtons.classList.remove("hidden");
userPanel.classList.add("hidden");
const orderNameInput = document.getElementById("order-name");
if (orderNameInput) orderNameInput.value = "";
}
}
document.getElementById("open-login-btn").addEventListener("click", () => {
document.getElementById("login-error").textContent = "";
openModal("login-modal");
});
document.getElementById("open-register-btn").addEventListener("click", () => {
document.getElementById("reg-error").textContent = "";
openModal("register-modal");
});
document.getElementById("switch-to-register").addEventListener("click", (e) => {
e.preventDefault();
closeModal("login-modal");
openModal("register-modal");
});
document.getElementById("switch-to-login").addEventListener("click", (e) => {
e.preventDefault();
closeModal("register-modal");
openModal("login-modal");
});
document.getElementById("register-form").addEventListener("submit", (e) => {
e.preventDefault();
const fullname = document.getElementById("reg-fullname").value.trim();
const email = document.getElementById("reg-email").value.trim().toLowerCase();
const password = document.getElementById("reg-password").value;
const errorEl = document.getElementById("reg-error");
if (!fullname || !email) {
errorEl.textContent = "Vui lòng điền đầy đủ thông tin.";
return;
}
if (password.length < 4) {
errorEl.textContent = "Mật khẩu phải có ít nhất 4 ký tự.";
return;
}
users = readStorage("hue_users", new Array());
if (users.some(u => u.email === email)) {
errorEl.textContent = "Email này đã được đăng ký, vui lòng dùng email khác.";
return;
}
const newUser = { fullname: fullname, email: email, password: password };
users.push(newUser);
localStorage.setItem("hue_users", JSON.stringify(users));
currentUser = newUser;
localStorage.setItem("hue_current_user", JSON.stringify(currentUser));
errorEl.textContent = "";
e.target.reset();
updateAuthUI();
closeModal("register-modal");
alert("Đăng ký thành công! Xin chào " + fullname + ".");
});
document.getElementById("login-form").addEventListener("submit", (e) => {
e.preventDefault();
const email = document.getElementById("login-email").value.trim().toLowerCase();
const password = document.getElementById("login-password").value;
const errorEl = document.getElementById("login-error");
users = readStorage("hue_users", new Array());
const foundUser = users.find(u => u.email === email && u.password === password);
if (!foundUser) {
errorEl.textContent = "Email hoặc mật khẩu không chính xác.";
return;
}
currentUser = foundUser;
localStorage.setItem("hue_current_user", JSON.stringify(currentUser));
errorEl.textContent = "";
e.target.reset();
updateAuthUI();
closeModal("login-modal");
alert("Đăng nhập thành công! Chào mừng " + foundUser.fullname + " quay trở lại.");
});
document.getElementById("logout-btn").addEventListener("click", () => {
currentUser = null;
localStorage.removeItem("hue_current_user");
updateAuthUI();
});
// 7. GIỎ HÀNG & ĐẶT HÀNG XUYÊN SUỐT CÁC TRANG
function saveCart() {
localStorage.setItem("hue_cart", JSON.stringify(cart));
updateCartUI();
}
function addToCart(foodId) {
const food = hueFoods.find(f => f.id === foodId);
if (!food) return;
const existing = cart.find(item => item.id === foodId);
if (existing) {
existing.qty += 1;
} else {
cart.push({
id: food.id,
name: food.name,
price: food.price,
image: food.image,
qty: 1
});
}
saveCart();
}
function changeQty(foodId, delta) {
const item = cart.find(i => i.id === foodId);
if (!item) return;
item.qty += delta;
if (item.qty <= 0) {
cart = cart.filter(i => i.id !== foodId);
}
saveCart();
}
function updateCartUI() {
const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
document.getElementById("cart-count").textContent = totalCount;
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
cartItemsEl.innerHTML = "";
if (cart.length === 0) {
const emptyMsg = document.createElement("p");
emptyMsg.style.textAlign = "center";
emptyMsg.style.color = "#777";
emptyMsg.style.padding = "15px";
emptyMsg.textContent = "Giỏ hàng đang trống. Hãy chọn món ở thực đơn nhé!";
cartItemsEl.appendChild(emptyMsg);
cartTotalEl.textContent = "0đ";
return;
}
let totalAmount = 0;
cart.forEach(item => {
totalAmount += item.price * item.qty;
const row = document.createElement("div");
row.className = "cart-item";
const leftDiv = document.createElement("div");
leftDiv.className = "cart-item-left";
const thumb = document.createElement("img");
thumb.src = item.image;
thumb.alt = item.name;
thumb.className = "cart-item-img";
const infoDiv = document.createElement("div");
const nameStrong = document.createElement("strong");
nameStrong.textContent = item.name;
const br = document.createElement("br");
const priceSmall = document.createElement("small");
priceSmall.textContent = formatVND(item.price) + " x " + item.qty;
infoDiv.appendChild(nameStrong);
infoDiv.appendChild(br);
infoDiv.appendChild(priceSmall);
leftDiv.appendChild(thumb);
leftDiv.appendChild(infoDiv);
const controlsDiv = document.createElement("div");
controlsDiv.className = "qty-controls";
const btnMinus = document.createElement("button");
btnMinus.type = "button";
btnMinus.className = "qty-btn";
btnMinus.textContent = "-";
btnMinus.addEventListener("click", () => changeQty(item.id, -1));
const qtySpan = document.createElement("span");
qtySpan.textContent = item.qty;
const btnPlus = document.createElement("button");
btnPlus.type = "button";
btnPlus.className = "qty-btn";
btnPlus.textContent = "+";
btnPlus.addEventListener("click", () => changeQty(item.id, 1));
controlsDiv.appendChild(btnMinus);
controlsDiv.appendChild(qtySpan);
controlsDiv.appendChild(btnPlus);
row.appendChild(leftDiv);
row.appendChild(controlsDiv);
cartItemsEl.appendChild(row);
});
cartTotalEl.textContent = formatVND(totalAmount);
}
document.getElementById("cart-btn").addEventListener("click", () => {
updateCartUI();
openModal("cart-modal");
});
document.getElementById("checkout-form").addEventListener("submit", (e) => {
e.preventDefault();
if (cart.length === 0) {
alert("Vui lòng chọn ít nhất một món ăn trước khi đặt hàng!");
return;
}
if (!currentUser) {
alert("Bạn cần đăng nhập tài khoản để tiến hành đặt hàng!");
closeModal("cart-modal");
openModal("login-modal");
return;
}
const name = document.getElementById("order-name").value.trim();
const phone = document.getElementById("order-phone").value.trim();
const address = document.getElementById("order-address").value.trim();
const total = document.getElementById("cart-total").textContent;
alert(
"Đặt hàng thành công!\n" +
"- Khách hàng: " + name + "\n" +
"- Email: " + currentUser.email + "\n" +
"- SĐT: " + phone + "\n" +
"- Giao đến: " + address + "\n" +
"- Tổng thanh toán: " + total + "\n" +
"Cảm ơn bạn đã ủng hộ Nguyên Hải: Ẩm thực cố đô!"
);
cart.length = 0;
saveCart();
e.target.reset();
if (currentUser) {
document.getElementById("order-name").value = currentUser.fullname;
}
closeModal("cart-modal");
});
// KHỞI TẠO
renderPageContent();
updateAuthUI();
updateCartUI();