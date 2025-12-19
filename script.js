// container to make grid
const container = document.querySelector('.container')
const containerSize = 960;
// first pixel grid 16x16
let pixels = 16 * 16; 
// default color = black
let color = "black";

// change color from user input 
const colorPicker = document.querySelector('#colorPicker');
colorPicker.oninput = function() {
    color = `${this.value}`;
    console.log(color);
    // turn off rainbow mode
    isRainbow = false;
}

// rainbow mode
let isRainbow = false;
const rainbowBtn = document.querySelector('.rdnColorBtn');
rainbowBtn.addEventListener('click', () => {
    isRainbow = true;
})

// change pixel size according to user;
function buildGrid(pixels) {
    // first remove existing grids
    const grids = document.querySelectorAll('.block');
    grids.forEach((grid) => {container.removeChild(grid)});

    // calculate pixel size
    let pixelSize = 960 / Math.sqrt(pixels);
    console.log(pixelSize)
    // build new grids
    for (let i = 0; i < pixels; i++) {
        const block = document.createElement('div');
        // adding id for later debug
        block.setAttribute("id", `${i}`);
        // adding height and width for pixel 
        block.setAttribute(`style`, `height: ${pixelSize}px; width: ${pixelSize}px`);
        block.classList.add("block");
        container.appendChild(block);
    }

    // access draw after creating grids
    draw();
}


// button to change pixel size
const pixelbtn = document.querySelector('.pixelbtn');
// ask user prompt the pixel squares
pixelbtn.addEventListener('click', function() {
    pixels = prompt("What is the number of square in new Pad?");
    // limit user input less than 100
    if (pixels > 100) return;
    pixels = pixels * pixels;
    console.log(pixels);
    buildGrid(pixels);
})


// default 4*4 16gird
buildGrid(pixels);

function draw() {
    // code to run mouseover hover 
    const blocks = document.querySelectorAll('.block');
    isDrawing = false;

    blocks.forEach((block) => {
        block.addEventListener('mousedown', function() {
            isDrawing = true;
            drawColor(this);
        })

        block.addEventListener('mouseover', function() {
            if (!isDrawing) return;
            drawColor(this);
        })

        block.addEventListener('mouseup', function() {
            isDrawing = false;
        })
    })

    function drawColor(x) {
        // if randomColor button press
        if(isRainbow) {
            const hexa = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
            color = "#"
            for (let i=0; i < 6; i++) {
                color = color + hexa[(Math.floor(Math.random() * 100)) % 16]
            }
        }
        x.style.backgroundColor = color;
        console.log(color);
    }
}


draw();

// reset drawed blocks by recreating blank blocks
const resetBtn = document.querySelector(".resetBtn");
resetBtn.addEventListener('click', function() {
    buildGrid(pixels);
})

