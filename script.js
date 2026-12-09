let bananas = 0;
let bananasPerSecond = 0;
let farmCost = 25;
let farms = 0;
let monkeys = 0;
let monkeyCost = 100;
let fabrics = 0;
let fabricCost = 500;

const bananabutton = document.getElementById("bananabutton");
const bananaCount = document.getElementById("bananaCount");
const bananasPerSecondText = document.getElementById('bananaPerSecond');
const buyFarm = document.getElementById('buyFarm');
const farmCostText = document.getElementById ('farmCost');
const buyMonkey = document.getElementById("buyMonkey");
const monkeyCostText = document.getElementById("monkeyCost");
const buyFabric = document.getElementById('buyFabric');
const fabricCostText = document.getElementById('fabricCost')



bananabutton.addEventListener("click", function() {
    bananas = bananas + 1;
    bananaCount.textContent = bananas + " Bananen";

    spawnBananaParticles(1);
    updateDisplay();

});
buyFarm.addEventListener('click', function(){
if (bananas >= farmCost) {
    bananas = bananas - farmCost;

    farms = farms + 1;
    bananasPerSecond = bananasPerSecond + 1;
    farmCost = Math.floor(farmCost * 1.5);
    updateDisplay();
    }
});

buyMonkey.addEventListener('click', function() {
    if (bananas >= monkeyCost) {
        bananas = bananas - monkeyCost;
        monkeys = monkeys + 1;
        bananasPerSecond = bananasPerSecond + 5;
        monkeyCost = Math.floor(monkeyCost * 1.6);
        updateDisplay();
    }
})

buyFabric.addEventListener('click', function() {
    if (bananas >= fabricCost) {
        bananas = bananas - fabricCost;
        fabrics = fabrics + 1;
        bananasPerSecond = bananasPerSecond + 25;
        fabricCost = Math.floor(fabricCost * 1.7);
        updateDisplay();
    }
})
function spawnBananaParticles(amount) {

    const rect = bananabutton.getBoundingClientRect();

    for (let i = 0; i < amount; i++) {

        const banana = document.createElement("span");

        banana.textContent = "🍌";
        banana.classList.add("banana-particle");

        banana.style.left = rect.left + rect.width / 2 + "px";
        banana.style.top = rect.top + rect.height / 2 + "px";

        const moveX = (Math.random() - 0.5) * 160;

        banana.style.setProperty("--move-x", moveX + "px");

        document.body.appendChild(banana);

        banana.addEventListener("animationend", function() {
            banana.remove();
        });
    }
}

function updateDisplay() {
    bananaCount.textContent = bananas + ' Bananen';
    bananasPerSecondText.textContent = bananasPerSecond + ' Bananen pro Sekunde';
    farmCostText.textContent = farmCost;
    monkeyCostText.textContent = monkeyCost;
    fabricCostText.textContent = fabricCost;

    buyFarm.disabled = bananas < farmCost;
    buyMonkey.disabled = bananas < monkeyCost;
    buyFabric.disabled = bananas < fabricCost;
}

setInterval(function() {
    bananas = bananas + bananasPerSecond;
    if (bananasPerSecond > 0) {
        spawnBananaParticles(Math.min(bananasPerSecond, 3));
    }

    updateDisplay();
}, 1000);
