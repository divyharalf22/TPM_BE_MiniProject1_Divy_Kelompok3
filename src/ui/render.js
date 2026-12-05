import { formatRupiah } from "../utils/helpers.js";

const STATUSES = ["Sketsa", "Dikerjakan", "Selesai", "Terjual"];
const FIELDS = ["title", "medium", "width", "height", "price", "buyerEmail"];

export const renderList = (items, { onEdit, onDelete }) => {
  const list = document.querySelector("#artwork-list");
  list.replaceChildren();

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Belum ada karya.";
    list.append(empty);
    return;
  }

  items.forEach((item) => {
    const { id, title, medium, width, height, price, status, buyerEmail } = item;

    const card = document.createElement("article");
    card.className = "card";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const badge = document.createElement("span");
    badge.className = `badge badge-${status.toLowerCase()}`;
    badge.textContent = status;

    const detail = document.createElement("p");
    detail.textContent = `${medium} • ${width} x ${height} cm • ${formatRupiah(price)}`;

    card.append(heading, badge, detail);

    if (status === "Terjual") {
      const buyer = document.createElement("p");
      buyer.textContent = `Pembeli: ${buyerEmail}`;
      card.append(buyer);
    }

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => onEdit(id));

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Hapus";
    deleteBtn.addEventListener("click", () => onDelete(id));

    card.append(editBtn, deleteBtn);
    list.append(card);
  });
};

export const renderSummary = (items) => {
  const box = document.querySelector("#summary");
  box.replaceChildren();

  STATUSES.forEach((status) => {
    const total = items.filter((item) => item.status === status).length;
    const line = document.createElement("p");
    line.textContent = `${status}: ${total}`;
    box.append(line);
  });

  const revenue = items
    .filter((item) => item.status === "Terjual")
    .map((item) => Number(item.price))
    .reduce((sum, price) => sum + price, 0);

  const revenueLine = document.createElement("p");
  revenueLine.textContent = `Total pendapatan: ${formatRupiah(revenue)}`;
  box.append(revenueLine);
};

export const showErrors = (errors) => {
  FIELDS.forEach((field) => {
    document.querySelector(`#error-${field}`).textContent = errors[field] || "";
  });
};

export const showMessage = (text) => {
  document.querySelector("#form-message").textContent = text;
};

export const fillForm = (item) => {
  const form = document.querySelector("#artwork-form");
  Object.entries(item).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value;
  });
};

export const setEditMode = (isEditing) => {
  document.querySelector("#form-title").textContent = isEditing ? "Edit Karya" : "Tambah Karya";
  document.querySelector("#submit-btn").textContent = isEditing ? "Simpan Perubahan" : "Simpan";
  document.querySelector("#cancel-btn").hidden = !isEditing;
};