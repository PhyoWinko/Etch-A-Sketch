/* create 16 div */

const container = document.querySelector('.container')

for (let i = 0; i < 16; i++) {
    const block = document.createElement('div');
    const class_name = i;
    block.classList.add(class_name)
    block.classList.add("block");
    container.appendChild(block);
}


// code to run mouseover hover 
const blocks = document.querySelectorAll('.block');
isDrawing = false;

blocks.forEach((block) => {
    block.addEventListener('mousedown', function() {
        isDrawing = true;
        draw(this);
    })

    block.addEventListener('mouseover', function() {
        if (!isDrawing) return;
        draw(this);
    })

    block.addEventListener('mouseup', function() {
        isDrawing = false;
    })
})

function draw(x) {
    x.style.backgroundColor = "yellow";
}

/*
if (isDrawing) {
    blocks.forEach((block) => {
        block.addEventListener('mouseover', function() {
            // we use this instead of e.style beacuse e.style only fire inside and when click for my knowledge this time of writing
            this.style.backgroundColor = "yellow";
        })
    })
}
    */
