export const generateId = () => `art-${Date.now()}`;

export const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(angka);

export const validateArtwork = (data) => {
    const { title, medium, width, height, price, status, buyerEmail } = data;
    const errors = {};

    if (!title || title.trim().length < 3) {
        errors.title = "Judul wajib diisi, minimal 3 karakter";
    }
    if (!medium) {
        errors.medium = "Pilih medium karya";
    }
    if (width === "" || Number(width) < 1) {
        errors.width = "Lebar minimal 1 cm";
    }
    if (height === "" || Number(height) < 1) {
        errors.height = "Tinggi minimal 1 cm";
    }
    if (price === "" || Number(price) < 0) {
        errors.price = "Harga tidak boleh kosong atau negatif";
    }
    if (status === "Terjual") {
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail || "");
        if (!emailValid) {
            errors.buyerEmail = "Email pembeli wajib diisi dengan format yang benar";
        }
    }

    return errors;
};