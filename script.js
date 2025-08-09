const gridContainer = document.querySelector('.gridContainer');
const squareDiv = document.createElement('div');
squareDiv.classList.add('gridSquare');

let squareNum = 16;
while (squareNum > 0){
    squareNum--;
    let clone = squareDiv.cloneNode(true);
    clone.addEventListener('mouseenter', (event) => {
        clone.classList.add('hover');
    });
    gridContainer.appendChild(clone);
}