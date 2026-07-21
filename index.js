const roll = document.getElementById("roll")
const rolls = document.getElementById("rolls")
const dice = document.getElementById("dice")
const prevrolls = document.getElementById("previous-rolls");
const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
let count = 0;
roll.addEventListener("click", function(){
    count++;
    let index = Math.floor(Math.random()*6)
    dice.textContent = diceFaces[index];
    prevrolls.style.opacity = 1;

    const newDiv = document.createElement("div")
    const diceText = document.createElement("p")
    const countText = document.createElement("p")
    newDiv.classList.add("rollpill")
    diceText.classList.add("rollpill-text")
    countText.classList.add("rollpill-text")
    
    diceText.textContent = diceFaces[index];
    countText.textContent = "Roll: " + count;
    newDiv.append(countText)
    newDiv.append(diceText)
    rolls.appendChild(newDiv)

    dice.animate([
        {transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)'},
        {transform: 'rotateX(180deg) rotateY(180deg) rotateZ(360deg)'},
        {transform: 'rotateX(360deg) rotateY(360deg) rotateZ(360deg)'}
    ], {
        duration: 500,
    });
})