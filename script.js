/* =========================================================
   CẤU HÌNH – CHỈ CẦN SỬA Ở ĐÂY
   Dán link nhóm của bạn vào giữa hai dấu ngoặc kép.
   Một link sẽ tự gắn vào TẤT CẢ các nút tương ứng trên trang.
   ========================================================= */
const CONFIG = {
  // Tên hiển thị trên trang
  ownerName: "Nam Săn Deal",

  // Ảnh đại diện: bỏ ảnh vào thư mục images rồi ghi tên file, ví dụ "images/avatar.jpg"
  // Để trống "" thì trang hiện chữ cái đầu của tên.
  avatar: "images/avatar.jpg",

  // Số thành viên nhóm Facebook – nhóm đông thêm thì sửa số ở đây
  fbMembers: "331,2K",
  fbMembersFull: "331.200", // số đầy đủ, hiện dưới các nút vào nhóm

  links: {
    facebook: "https://www.facebook.com/groups/616762932236833",
    zalo: "https://zalo.me/g/l3ldd5azszsspxcnwjbc",
    telegram: "https://t.me/sandealngon24h",
    // Link kênh TikTok, ví dụ "https://www.tiktok.com/@namsandeal"
    // Để trống "" thì nút TikTok tự ẩn đi.
    tiktok: "",
  },
};

/* =========================================================
   PHẦN DƯỚI KHÔNG CẦN SỬA
   ========================================================= */
const NAMES = { facebook: "Facebook", zalo: "Zalo", telegram: "Telegram", tiktok: "TikTok" };

// Gắn link nhóm vào mọi nút có data-link
document.querySelectorAll("[data-link]").forEach((el) => {
  const key = el.dataset.link;
  const url = (CONFIG.links[key] || "").trim();
  if (!url && el.hasAttribute("data-optional")) {
    el.hidden = true; // chưa có link thì ẩn nút này đi
    return;
  }
  if (url) {
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener";
  } else {
    el.href = "#";
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(`Chưa gắn link nhóm ${NAMES[key]} – mở file script.js để thêm nhé.`);
    });
  }
});

// Điền chữ từ CONFIG vào trang (tên, số thành viên…)
document.querySelectorAll("[data-text]").forEach((el) => {
  const value = CONFIG[el.dataset.text];
  if (value) el.textContent = value;
});

// Ảnh đại diện hoặc chữ cái đầu
const avatar = document.querySelector("[data-avatar]");
const initials = document.querySelector("[data-initials]");
if (initials) {
  const words = CONFIG.ownerName.trim().split(/\s+/);
  initials.textContent = (words[0] || "S").charAt(0).toUpperCase();
}
if (avatar && CONFIG.avatar) {
  const img = new Image();
  img.onload = () => {
    avatar.style.backgroundImage = `url("${CONFIG.avatar}")`;
    avatar.classList.add("has-photo");
  };
  img.src = CONFIG.avatar;
}

// Năm hiện tại ở chân trang
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Nút tròn nổi (điện thoại): ẩn khi 3 nút to ở đầu trang còn đang hiện, cuộn qua thì hiện ra
const floatbar = document.querySelector(".floatbar");
const heroJoin = document.querySelector(".hero__join");
if (floatbar && heroJoin && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    floatbar.classList.toggle("is-hidden", entry.isIntersecting);
  }).observe(heroJoin);
}

// Hiệu ứng nghiêng 3D khi rê chuột lên thẻ (chỉ trên máy tính)
const canTilt =
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canTilt) {
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    const max = Number(card.dataset.tilt) || 8;
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
      card.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
      card.classList.add("is-tilting");
    });
    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
      card.classList.remove("is-tilting");
    });
  });
}

// Thông báo nhỏ
let toastTimer;
function showToast(message) {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}
