const lightbox = document.querySelector("#lightbox");
const lightboxArt = document.querySelector(".lightbox-art");
const lightboxCaption = document.querySelector(".lightbox-caption");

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
