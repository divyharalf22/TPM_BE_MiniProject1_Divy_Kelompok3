import { getAll, getById, addItem, updateItem, deleteItem } from "./data/state.js";
import { generateId, validateArtwork } from "./utils/helpers.js";
import { saveWithDelay } from "./utils/asyncSim.js";
import {
  renderList,
  renderSummary,
  showErrors,
  showMessage,
  fillForm,
  setEditMode,
} from "./ui/render.js";

const form = document.querySelector("#artwork-form");
const submitBtn = document.querySelector("#submit-btn");
const cancelBtn = document.querySelector("#cancel-btn");
const filterSelect = document.querySelector("#filter-status");

let editingId = null;

const refresh = () => {
  const filter = filterSelect.value;
  const items = filter ? getAll().filter((item) => item.status === filter) : getAll();
  renderList(items, { onEdit: handleEdit, onDelete: handleDelete });
  renderSummary(getAll());
};

const resetForm = () => {
  form.reset();
  editingId = null;
  setEditMode(false);
  showErrors({});
};

const handleEdit = (id) => {
  const item = getById(id);
  if (!item) return;
  editingId = id;
  fillForm(item);
  setEditMode(true);
  showErrors({});
  showMessage("");
  form.scrollIntoView({ behavior: "smooth" });
};

const handleDelete = (id) => {
  const item = getById(id);
  if (!item || !confirm(`Hapus "${item.title}"?`)) return;
  deleteItem(id);
  if (editingId === id) resetForm();
  refresh();
};

const handleSubmit = async (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form));
  const errors = validateArtwork(data);
  showErrors(errors);
  if (Object.keys(errors).length > 0) return;

  const cleaned = {
    ...data,
    title: data.title.trim(),
    width: Number(data.width),
    height: Number(data.height),
    price: Number(data.price),
    buyerEmail: data.status === "Terjual" ? data.buyerEmail.trim() : "",
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Menyimpan...";
  showMessage("");

  try {
    await saveWithDelay(cleaned);
    if (editingId) {
      updateItem(editingId, cleaned);
    } else {
      addItem({ id: generateId(), ...cleaned });
    }
    resetForm();
    showMessage("Karya berhasil disimpan.");
    refresh();
  } catch (error) {
    showMessage(error.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = editingId ? "Simpan Perubahan" : "Simpan";
  }
};

form.addEventListener("submit", handleSubmit);
cancelBtn.addEventListener("click", () => {
  resetForm();
  showMessage("");
});
filterSelect.addEventListener("change", refresh);

refresh();