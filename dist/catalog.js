"use strict";

const search = document.querySelector("#search");
const filters = document.querySelector("#filters");
const list = document.querySelector("#products");
const empty = document.querySelector("#empty");
const status = document.querySelector("#catalog-status");
const dialog = document.querySelector("#product-dialog");
const cardTemplate = document.querySelector("#product-template");
const categories = [...new Set(products.map(product => product.category))];
let selectedCategory = null;

function openProduct(product) {
  dialog.querySelector("#product-name").textContent = product.title;
  dialog.querySelector("#product-details").textContent = product.details;
  const subject = encodeURIComponent("Запрос по позиции: " + product.title);
  const body = encodeURIComponent("Здравствуйте! Прошу уточнить цену и наличие.\r\n\r\nПозиция: " + product.title + "\r\nХарактеристики: \r\nКоличество: ");
  dialog.querySelector("#product-email").href = "mailto:uztamsk@mail.ru?subject=" + subject + "&body=" + body;
  dialog.showModal();
}

function normalize(text) {
  return text.toLocaleLowerCase("ru").replaceAll("ё", "е");
}

function renderProducts() {
  const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  const matches = products.filter(product => {
    const searchable = normalize([product.title, product.category, product.details].join(" "));
    return (!selectedCategory || product.category === selectedCategory) &&
      words.every(word => searchable.includes(word));
  });

  list.replaceChildren(...matches.map(product => {
    const card = cardTemplate.content.cloneNode(true);
    card.querySelector(".kind").textContent = product.category;
    card.querySelector("h3").textContent = product.title;
    card.querySelector(".details").textContent = product.details;
    const button = card.querySelector("button");
    button.setAttribute("aria-label", "Подробнее: " + product.title);
    button.addEventListener("click", () => openProduct(product));
    return card;
  }));
  empty.hidden = matches.length > 0;
  status.textContent = "Найдено позиций: " + matches.length;
}

for (const category of [null, ...categories]) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter";
  button.textContent = category ?? "Все товары";
  button.setAttribute("aria-pressed", String(category === null));
  button.addEventListener("click", () => {
    selectedCategory = category;
    filters.querySelector("[aria-pressed='true']").setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    renderProducts();
  });
  filters.append(button);
}

search.addEventListener("input", renderProducts);
renderProducts();
