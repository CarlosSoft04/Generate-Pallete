


const generateBtn = document.getElementById("generate-pallete");
const palleteContainer = document.querySelector(".pallete-container");

generateBtn.addEventListener("click", generatePallete);






palleteContainer.addEventListener("click", function(e) {
    if(e.target.classList.contains("copy-btn")){
        const hexValue = e.target.previousElementSibling.textContent;

        navigator.clipboard.writeText(hexValue)
        .then(() =>showCopySyccess(e.target))
        .catch((err) =>console.log(err))
        
    }else if(e.target.classList.contains("color")) {
        const hexValue = e.target.nextElementSibling.querySelector ('.hex-value').textContent;
        navigator.clipboard.writeText(hexValue)
        .then(() =>showCopySyccess(e.target.nextElementSibling.querySelector('.copy-btn')))
        .catch((err) =>console.log(err))
    }
})





function generatePallete(){
    const colors = [];

    for(let i = 0; i<5; i++){
        colors.push(generateRandomColor());

    }

    updatePalleteDisplay(colors);

}




function generateRandomColor(){
    const letters = '0123456789ABCDEF';
    let color = '#';

    for(let i = 0; i < 6; i++){
        color += letters[Math.floor(Math.random() * 16)];

    }

    return color;
    
}




function updatePalleteDisplay(colors){
    const colorBoxes = document.querySelectorAll(".color-box")
    
    colorBoxes.forEach(color => {
      colorBoxes.forEach((box, index)=>{
        const color = colors[index];
        const colorDiv = box.querySelector('.color');
        const hexValue= box.querySelector('.hex-value');


        colorDiv.computedStyleMap.backgroundColor = color;
        hexValue.textContent = color;

      })
    });
}




function showCopySyccess(element){
    element.classList.remove("far", "fa-copy");
    element.classList.add("fas", "fa-check")

    element.style.color = "#48bb78";
    setTimeout(() => {
        element.classList.remove("fas", "fa-check");
        element.classList.add("far", "fa-copy");
        element.style.color = "";
    }, 1000);
   
}

 