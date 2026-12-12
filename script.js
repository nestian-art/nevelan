let currentPage = 0;

const galleryTrack = document.getElementById("galleryTrack");
const galleryPages = document.querySelectorAll(".gallery-page");
const galleryPageText = document.getElementById("galleryPage");

function moveGallery(direction) {
    currentPage += direction;

    if (currentPage < 0) {
        currentPage = 0;
    }

    if (currentPage >= galleryPages.length) {
        currentPage = galleryPages.length - 1;
    }

    galleryTrack.style.transform =
        `translateX(-${currentPage * 102.25}%)`;

    galleryPageText.textContent =
        `${currentPage + 1} / ${galleryPages.length}`;
}

function clipboard_copy(t) {
    navigator.clipboard.writeText(t)
    alert("Copied!")
}

function redirect(l) {
    window.location.href = l;
}