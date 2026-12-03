const lightbox = document.querySelector("#lightbox");
const lightboxArt = document.querySelector(".lightbox-art");
const lightboxCaption = document.querySelector(".lightbox-caption");
const galleryGrid = document.querySelector("#masonry-grid");
const emptyGallery = document.querySelector("#empty-gallery");
const artworks = window.artworks;
const newArtworkCards = document.createDocumentFragment();

artworks.forEach((artwork, index) => {
  const card = document.createElement("article");
  card.className = "photo-card";

  const imageButton = document.createElement("button");
  imageButton.className = "image-button";
  imageButton.type = "button";
  imageButton.setAttribute("aria-label", `放大：${artwork.title}`);

  const image = document.createElement("img");
  image.className = "artwork";
  image.src = artwork.image;
  image.alt = artwork.title;
  image.loading = "lazy";
  imageButton.append(image);

  const details = document.createElement("div");
  details.className = "card-details";
  const text = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = artwork.title;
  const caption = document.createElement("p");
  caption.textContent = artwork.caption;
  text.append(title, caption);

  const number = document.createElement("span");
  number.className = "card-number";
  number.textContent = String(index + 1).padStart(2, "0");
  details.append(text, number);
  card.append(imageButton, details);
  newArtworkCards.append(card);
});

galleryGrid.prepend(newArtworkCards);
document.querySelector("#art-count").textContent = String(artworks.length);
emptyGallery.hidden = artworks.length > 0;

document.querySelectorAll(".image-button").forEach((button) => {
  button.addEventListener("click", () => {
    const artwork = button.querySelector(".artwork");
    const title = button.closest(".photo-card").querySelector("h3").textContent;
    lightboxArt.replaceChildren(artwork.cloneNode(true));
    lightboxCaption.textContent = title;
    lightbox.showModal();
  });
});

document.querySelector(".lightbox-close").addEventListener("click", () => {
  lightbox.close();
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

lightbox.addEventListener("close", () => {
  lightboxArt.replaceChildren();
});
