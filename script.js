let bananas = 0;
let bananasPerSecond = 0;
let farmCost = 25;
let farms = 0;
let monkeys = 0;
let monkeyCost = 100;
let fabrics = 0;
let fabricCost = 500;
let bananasPerClick = 1;
let emilyLevel = 0;
let emilyCost = 10;

const bananabutton = document.getElementById("bananabutton");
const bananaCount = document.getElementById("bananaCount");
const bananasPerSecondText = document.getElementById('bananaPerSecond');
const buyFarm = document.getElementById('buyFarm');
const farmCostText = document.getElementById ('farmCost');
const buyMonkey = document.getElementById("buyMonkey");
const monkeyCostText = document.getElementById("monkeyCost");
const buyFabric = document.getElementById('buyFabric');
const fabricCostText = document.getElementById('fabricCost');
const buyEmily = document.getElementById("buyEmily");
const emilyCostText = document.getElementById("emilyCost");
const clicksPerSecondText = document.getElementById("clicksPerSecond");
const emilyStatus = document.getElementById("emilyStatus");
const emilyLevelText = document.getElementById("emilyLevel");
const emilySide = document.getElementById("emilySide");
const openEmilyMenu = document.getElementById('openEmilyMenu');
const closeEmilyMenu = document.getElementById('closeEmilyMenu');
const emilyModal = document.getElementById('emilyModal');
const menuEmilyLevel = document.getElementById('menuEmilyLevel');
const menuEmilyClicks = document.getElementById('menuEmilyClicks');




bananabutton.addEventListener("click", function() {
    bananas = bananas + bananasPerClick;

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


buyEmily.addEventListener("click", function() {
    if (bananas >= emilyCost) {
        bananas = bananas - emilyCost;
        emilyLevel = emilyLevel + 1;
        bananasPerClick = bananasPerClick + 1;
        emilyCost = Math.floor(emilyCost * 1.6);
        updateDisplay();
    }
});

// ------- Emily-Menü öffnen -------- 
openEmilyMenu.addEventListener("click", function() {
    emilyModal.classList.add("open");
});

closeEmilyMenu.addEventListener("click", function() {
    emilyModal.classList.remove("open");
});

// Schließt das Fenster wenn man außerhalb klickt 
emilyModal.addEventListener("click", function(event) {
    if (event.target === emilyModal) {
        emilyModal.classList.remove("open");
    }
});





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
    clicksPerSecondText.textContent = bananasPerClick + " Bananen pro Klick";
    emilyCostText.textContent = emilyCost;
    emilyLevelText.textContent = "Level " + emilyLevel;
    emilySide.classList.toggle("unlocked", emilyLevel > 0);
    emilySide.classList.toggle("locked", emilyLevel === 0);
    menuEmilyLevel.textContent = "Level " + emilyLevel;
    menuEmilyClicks.textContent = bananasPerClick + " Bananen pro Klick";

    if (emilyLevel > 0) {
        emilyStatus.textContent = "Emily hilft dir beim Klicken!";
    } 
    else {
        emilyStatus.textContent = "Emily ist noch nicht freigeschaltet.";
    }

buyEmily.disabled = bananas < emilyCost;

    buyFarm.disabled = bananas < farmCost;
    buyMonkey.disabled = bananas < monkeyCost;
    buyFabric.disabled = bananas < fabricCost;
}

updateDisplay();

setInterval(function() {
    bananas = bananas + bananasPerSecond;
    if (bananasPerSecond > 0) {
        spawnBananaParticles(1);
    }
    updateDisplay();
}, 1000);
