// console.log("JS file is connected");

const flagOuterBox = document.getElementById('outerBox');
const flagInnerCircle = document.getElementById('innerBox');

// flagOuterBox.style.backgroundColor = '#0085CA';
// flagInnerCircle.style.backgroundColor = '#FFD100';

//function in JavaScript

function makeJapan(){
    flagOuterBox.style.backgroundColor = 'white';
    flagInnerCircle.style.backgroundColor = 'red';
}

// arrow function in JS

const makeBangladesh = () => {
    flagOuterBox.style.backgroundColor = 'green';
    flagInnerCircle.style.backgroundColor = 'red';
}

// event listener

const palauBtn = document.getElementById("palau-btn");
console.log(palauBtn);

// const makePalau = () => {
//     flagOuterBox.style.backgroundColor = '#0085CA';
//     flagInnerCircle.style.backgroundColor = '#FFD100';
// }

// palauBtn.addEventListener('click', makePalau);

//anonymous function in JS


palauBtn.addEventListener('click', () => {
    flagOuterBox.style.backgroundColor = '#0085CA';
    flagInnerCircle.style.backgroundColor = '#FFD100';
})
