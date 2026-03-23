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
const canvas = document.getElementById('pdf-canvas');
const ctx = canvas.getContext('2d');

pdfjsLib.getDocument('PORTFOLIO 2026.pdf').promise.then(pdf => {
    pdfDoc = pdf;
    renderPage(pageNum);
});

function renderPage(num) {
    pdfDoc.getPage(num).then(page => {
        const viewport = page.getViewport({ scale: 1.5 });
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        page.render({ canvasContext: ctx, viewport });
    });
}

document.getElementById('prev').addEventListener('click', () => {
    if (pageNum > 1) { pageNum--; renderPage(pageNum); }
});

document.getElementById('next').addEventListener('click', () => {
    if (pageNum < pdfDoc.numPages) {
        pageNum++; renderPage(pageNum);
    }
});

