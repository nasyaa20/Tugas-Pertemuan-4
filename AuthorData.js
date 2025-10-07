class AuthorData {
  constructor() {
    this.baseUrl = "https://picsum.photos/v2/list";
  }

  async getAuthorData(page = 1) {
    try {
      const response = await fetch(`${this.baseUrl}?page=${page}&limit=1`);
      if (!response.ok) {
        throw new Error(`Gagal memuat data: ${response.status}`);
      }
      const data = await response.json();
      return data[0];
    } catch (error) {
      console.error("Terjadi kesalahan:", error);
    }
  }

  displayAuthor(data) {
    const authorEl = document.getElementById("author");
    const photoEl = document.getElementById("photo");

    if (data) {
      authorEl.textContent = `${data.author}`;
      photoEl.src = data.download_url;
    } else {
      authorEl.textContent = "Tidak dapat memuat gambar.";
    }
  }
}

export default AuthorData;
