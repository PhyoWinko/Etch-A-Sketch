// container to make grid
const container = document.querySelector('.container')
const containerSize = 960;
// first pixel = 16
let pixels = 16; // you have to divide container size 960px by 4 to get each block size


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
    pixels = prompt("What is the number of square in new Pad?: ");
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
        x.style.backgroundColor = "yellow";
    }
}

draw();

