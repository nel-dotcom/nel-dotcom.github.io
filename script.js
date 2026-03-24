const PORTFOLIO = "public/assets/portfolio-2026.pdf"

pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

let pdfDoc = null;
let pageNum = 1;
const canvas = document.getElementsByClassName('pdf-canvas');


pdfjsLib.getDocument(PORTFOLIO).promise.then(pdf => {
    pdfDoc = pdf;
    renderPage(pageNum);
});

function renderPage(num) {
    pdfDoc.getPage(num).then(page => {
        for (let c of canvas) {
            let viewport = page.getViewport({ scale: 2.0 });
            c.width = viewport.width;
            c.height = viewport.height;
            const ctx = c.getContext('2d');
            page.render({ canvasContext: ctx, viewport });
        }
    });
}

function prevPage() {
    if (pageNum > 1) { pageNum--; renderPage(pageNum); }
}

function nextPage() {
    if (pageNum < pdfDoc.numPages) { pageNum++; renderPage(pageNum); }
}

for (let b of document.getElementsByClassName('prev')) {
    b.addEventListener('click', prevPage);
}

for (let b of document.getElementsByClassName('next')) {
    b.addEventListener('click', nextPage);
}

const container = document.getElementById('small');
let touchStartX = 0;
let touchEndX = 0;
const swipeThreshold = 50;

container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

container.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) < swipeThreshold) return;
    if (diff > 0) nextPage(); else prevPage();
}, { passive: true });

// container.addEventListener('mousedown', (e) => {touchStartX = e.screenX;});
// container.addEventListener('mouseup', (e) => {
//     touchEndX = e.screenX;
//     const diff = touchStartX - touchEndX;
//     if (Math.abs(diff) < swipeThreshold) return;
//     if (diff > 0) nextPage(); else prevPage();
// });

const overlay = document.getElementById('overlay')
const closingbtn = document.getElementById('close-pdf');
const pdfsmall = document.getElementById('pdf-small');
const overlayblur = document.getElementById('overlay-blur')

pdfsmall.addEventListener('click', () => {
    if (window.innerWidth > 1024) {
        overlay.style.display = 'flex';
        overlayblur.style.display = 'flex';
    }
});

overlayblur.addEventListener('click', () => {
    overlay.style.display = 'none';
    overlayblur.style.display = 'none';
});