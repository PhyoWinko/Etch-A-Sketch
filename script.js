/* create 16 div */

const container =document.querySelector('.container')

for (let i = 0; i < 16; i++) {
    const block = document.createElement('div');
    block.classList.add("block");
    container.appendChild(block);
}
