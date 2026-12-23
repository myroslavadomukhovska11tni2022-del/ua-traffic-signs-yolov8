const CLASSES = [
  "limit100",
  "limit120",
  "limit40",
  "limit60",
  "limit80",
  "not_go_straight",
  "not_turn_left",
  "not_turn_right",
  "not_u_turn_left",
  "not_u_turn_right"
];

const GRADIO_DEMO_URL = "https://f76ba789c951a1724e.gradio.live";

const classesList = document.getElementById("classesList");
const searchInput = document.getElementById("searchInput");
const fileInput = document.getElementById("fileInput");
const previewBox = document.getElementById("previewBox");
const previewImg = document.getElementById("previewImg");
const fileMeta = document.getElementById("fileMeta");
const confRange = document.getElementById("confRange");
const confValue = document.getElementById("confValue");
const gradioLink = document.getElementById("gradioLink");

if (gradioLink) {
  gradioLink.href = GRADIO_DEMO_URL;
}

function renderClasses(filterText) {
  const query = (filterText || "").trim().toLowerCase();
  const filtered = CLASSES.filter((cls) => cls.toLowerCase().includes(query));
  classesList.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("span");
    empty.className = "muted";
    empty.textContent = "Класів за запитом не знайдено.";
    classesList.appendChild(empty);
    return;
  }

  filtered.forEach((cls) => {
    const el = document.createElement("span");
    el.className = "chip";
    el.textContent = cls;
    classesList.appendChild(el);
  });
}

searchInput.addEventListener("input", (e) => renderClasses(e.target.value));

confRange.addEventListener("input", (e) => {
  confValue.textContent = Number(e.target.value).toFixed(2);
});

fileInput.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const url = URL.createObjectURL(file);
  previewImg.src = url;
  previewBox.classList.remove("hidden");
  const sizeKb = (file.size / 1024).toFixed(1);
  fileMeta.textContent = "Файл: " + file.name + " (" + sizeKb + " KB) | conf=" + confRange.value;
});

renderClasses("");
