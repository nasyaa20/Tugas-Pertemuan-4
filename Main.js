import AuthorData from "./AuthorData.js";

const authordata = new AuthorData();
let currentPage = 1;

async function show(page) {
  const data = await authordata.getAuthorData(page);
  authordata.displayAuthor(data);
}

document.getElementById("next").addEventListener("click", () => {
  currentPage++;
  show(currentPage);
});

document.getElementById("prev").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    show(currentPage);
  }
});


show(currentPage);
