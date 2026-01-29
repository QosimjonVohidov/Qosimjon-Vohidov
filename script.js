// Show/hide sections & hide title
function showSection(id) {
  const sections = ['about','skills','portfolio','contact'];
  sections.forEach(sec => {
    document.getElementById(sec).style.display = (sec === id) ? 'block' : 'none';
  });

  // Hide hero/title
  document.getElementById('hero').style.display = 'none';

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Telegram tugma
document.getElementById("tg").onclick = function () {
  window.open("https://t.me/Zaphirion", "_blank");
};

// Image modal
const img = document.getElementById("myPicture");
const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.getElementById("close");

img.onclick = function () {
  modal.style.display = "flex";
  modalImg.src = this.src;
};

closeBtn.onclick = function () {
  modal.style.display = "none";
};

modal.onclick = function(e) {
  if(e.target === modal) modal.style.display = "none";
};
