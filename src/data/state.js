let artworks = [];

export const getAll = () => [...artworks];

export const getById = (id) => artworks.find((a) => a.id === id);

export const addItem = (item) => {
  artworks.push(item);
  return item;
};

export const updateItem = (id, changes) => {
  const index = artworks.findIndex((a) => a.id === id);
  if (index === -1) return null;
  artworks[index] = { ...artworks[index], ...changes };
  return artworks[index];
};

export const deleteItem = (id) => {
  artworks = artworks.filter((a) => a.id !== id);
};