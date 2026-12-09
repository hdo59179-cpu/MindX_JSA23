const themeBtn = document.getElementById("themeBtn");
themeBtn.onclick = () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", " dark");
    themeBtn.textContent = "Light mode";
  } else {
    localStorage.setItem("theme", "light");
    themeBtn.textContent = "Dark mode";
  }
};

const savedtheme = localStorage.getItem("theme");
if (savedtheme === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "light mode";
} else {
  themeBtn.textContent = "Dark mode";
}
