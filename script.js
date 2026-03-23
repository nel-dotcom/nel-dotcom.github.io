// // variables 

// let nombre = 1;
// let string = "Un message";

// console.log(nombre);
// console.log(string);

// string = string.padStart(20, "U");

// console.log(string);

// // condition

// let condition = 8;
// if (condition == 4) {
//     console.log("C'est vrai");
// }
// else {
//     console.log("C'est faux");
// }

// // Boucles

// for (let index = -3; index < 8; index+=2) {
//     console.log(index);
// }

// let condition2 = 0;
// while (condition2 < 8) {
//     console.log(condition2);
//     condition2++;
// }

// [h11, h12, h13, ...]
// let titles = document.getElementsByTagName("h1");
// let title = titles[0];
// title.style.color = "green";

//let sousTitre = document.getElementsByTagName("h2")[0];
//sousTitre.addEventListener('click', () => {
// let titles = document.getElementsByTagName("h1");
//let title = titles[0];
// title.style.color = "purple";
//});

pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

let pdfDoc = null;
let pageNum = 1;
const canvas = document.getElementsByClassName('pdf-canvas');


pdfjsLib.getDocument('PORTFOLIO 2026.pdf').promise.then(pdf => {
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

for (let b of document.getElementsByClassName('prev')) {
    b.addEventListener('click', () => {
        if (pageNum > 1) { pageNum--; renderPage(pageNum); }
    });
}

for (let b of document.getElementsByClassName('next')) {
    b.addEventListener('click', () => {
        if (pageNum < pdfDoc.numPages) { pageNum++; renderPage(pageNum); }
    });
}

const overlay = document.getElementById('overlay')
const closingbtn = document.getElementById('close-pdf');
const pdfsmall = document.getElementById('pdf-small');
const overlayblur = document.getElementById('overlay-blur')

pdfsmall.addEventListener('click', () => {
    overlay.style.display = 'flex';
    overlayblur.style.display = 'flex';
});

overlayblur.addEventListener('click', () => {
    overlay.style.display = 'none';
    overlayblur.style.display = 'none';
}); 