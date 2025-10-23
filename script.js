
const redBtn = document.getElementById("redBtn");
redBtn.onclick = function(){
document.body.style.backgroundColor = "rgba(201, 16, 16)"
}

const greenBtn = document.getElementById("greenBtn");
greenBtn.onclick = function(){
document.body.style.backgroundColor = "rgb(0, 128, 0)"
}

const blueBtn = document.getElementById("blueBtn");
blueBtn.onclick = function(){
document.body.style.backgroundColor = "rgb(0, 0, 255)"
}

function randomBgColor() {
let x = Math.floor(Math.random() * 256);
let y = Math.floor(Math.random() * 256);
let z = Math.floor(Math.random() * 256);

return `rgb(${x}, ${y}, ${z})`
}

const randomBtn = document.getElementById("randomBtn");
randomBtn.onclick = function(){
    document.body.style.backgroundColor = randomBgColor()
}



