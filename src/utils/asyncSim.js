export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const saveWithDelay = async (data) => {
    await delay(1000);
    if (Math.random() < 0.2) {
        throw new Error ("Gagal menyimpan, coba lagi");
    }
    return data;
};