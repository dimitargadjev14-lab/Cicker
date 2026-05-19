let RAM = 0;
let GPU = 0;

const ramText = document.querySelector('#container');
const GPUText = document.querySelector('#container2');
const ramButton = document.querySelector('#RAMbox');

if (!ramText || !GPUText || !ramButton) {
  throw new Error("Missing HTML elements");
}

function add2() {
  GPU++;
  GPUText.textContent = `${GPU} FPS/p`;

  if (GPU >= 100 && ramButton.style.display === "none") {
    ramButton.style.display = "inline-block";
  }
  
  if (GPU >= 1000 && ramButton.style.display === "none") {
    ramButton.style.display = "inline-block";
  }
}

function add1() {
  RAM++;

  let unit = "KBp/c";
  let displayValue = RAM;

  if (RAM >= 1_000_000_000) {
    unit = "PBp/c";
    displayValue = (RAM / 1_000_000_000).toFixed(2);
  } 
  else if (RAM >= 1_000_000) {
    unit = "TBp/c";
    displayValue = (RAM / 1_000_000).toFixed(2);
  } 
  else if (RAM >= 1_000) {
    unit = "GBp/c";
    displayValue = (RAM / 1_000).toFixed(2);
  } 
  else if (RAM >= 100) {
    unit = "MBp/c";
    displayValue = (RAM / 100).toFixed(1);
  }

  ramText.textContent = `${displayValue} ${unit}`;
}