const btn = document.getElementById('btn');
const msg = document.getElementById('msg');

btn.addEventListener('click',()=>{
    console.log("Button was clicked")
    msg.textContent="Hello there and welcome to JS";
    msg.style.color="royalblue";
})