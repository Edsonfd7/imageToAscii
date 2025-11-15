const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext("2d");
const inputSlider = document.getElementById('resolution');
const inputLabel = document.getElementById('resolutionLabel');
const imageUpload = document.getElementById('imageUpload');
const selectImageButton = document.getElementById('selectImageButton');

selectImageButton.addEventListener('click', () => {
    imageUpload.click();
});

imageUpload.addEventListener('change', (event) => {
    const file = event.target.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function(e) {
            image1.src = e.target.result;
            inputSlider.value = 10; 
        };

        reader.readAsDataURL(file);
    }
});



inputSlider.addEventListener('change', handleSlider);
class Cell{
    constructor(x,y,symbol,color){
        this.x = x;
        this.y = y;
        this.symbol = symbol;
        this.color = color;
    }
    draw(ctx){
        ctx.fillStyle = this.color;
        ctx.fillText(this.symbol, this.x, this.y)
    }
}
class AsciiEffect {
    #imageCellArray = [];
    #pixels = [];
    #ctx;
    #width;
    #heigth;
    constructor(ctx, width, height){
        this.#ctx = ctx;
        this.#width = width;
        this.#heigth = height;
        this.#ctx.drawImage(image1, 0, 0, this.#width, this.#heigth);
        this.#pixels = this.#ctx.getImageData(0, 0, this.#width, this.#heigth );
        console.log(this.#pixels.data);
    }
    #convertToSymbol(g){
        if(g>250) return '@';
        else if (g<220) return '*';
        else if (g<220) return '+';
        else if (g<200) return '#';
        else if (g<180) return '$';
        else if (g<160) return '%';
        else if (g<140) return '^';
        else if (g<120) return ':';
        else if (g<100) return '/';
        else if (g<80) return '_';
        else if (g<60) return '-';
        else if (g<40) return '!';
        else if (g<20) return 'a';
        else return '';
    }
    #scanImage(cellSize){
        this.#imageCellArray = [];
        for(let y = 0; y < this.#pixels.height; y += cellSize){
            for(let x = 0; x < this.#pixels.width; x += cellSize){
                const posX = x * 4;
                const posY = y * 4;
                const pos = (posY * this.#pixels.width) + posX

                if (this.#pixels.data[pos + 3] > 128){
                    const red = this.#pixels.data[pos];
                    const green = this.#pixels.data[pos + 1];
                    const blue = this.#pixels.data[pos + 2];
                    const total = red+green+blue;
                    const averageColorValue = total/3;
                    const color = "rgb("+red+","+green+","+blue+")";
                    const symbol = this.#convertToSymbol(averageColorValue);
                    if(total > 200)this.#imageCellArray.push(new Cell(x,y,symbol,color));
                }
            }
        }
    }
    #drawAscii(){
            this.#ctx.clearRect(0, 0, this.#width, this.#heigth);
            for(let i=0; i < this.#imageCellArray.length; i++){
                this.#imageCellArray[i].draw(this.#ctx);
            }
        }

    draw(cellSize){
        this.#scanImage(cellSize);
        this.#drawAscii();
    }
}


let effect;

function handleSlider(){
    if(inputSlider.value == 5){
        inputLabel.innerHTML = 'Original image';
        // why are visual effects this hard to make :(
        ctx.drawImage(image1, 0, 0, canvas.width, canvas.height); 
    }else{
        inputLabel.innerHTML = 'Resolution '+inputSlider.value+ ' pixels';
          ctx.font = parseInt(inputSlider.value) * 1.2 + 'px verdana';
        effect.draw(parseInt(inputSlider.value));
    }
}

const image1 = new Image();
image1.src = 'assets/GdeZUUzXYAA5fo2.jpg'; //young mike mikkelsen being cool.

image1.onload = function initialize(){
    // **update the image size**
    canvas.width = image1.width;
    canvas.height = image1.height;
    
    // **creates a new AsciiEffect instance**
    // reads the pixels of the new iamge and prepares to use the effects.
    effect = new AsciiEffect(ctx, image1.width, image1.height);
    
    // draws the image.
    handleSlider();
}
