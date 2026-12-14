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
let monkeyFriendshipUnlocked = false;
let bonusTime = 300;
let bonusAvailable = false;
let productionBonusUnlocked = false;
let productionBonusAvailable = false;
let productionBonusTime = 180;
let productionBonusCost = 1000;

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
const buyMonkeyFriendship = document.getElementById("buyMonkeyFriendship");
const monkeyFriendshipStatus = document.getElementById("monkeyFriendshipStatus");
const monkeyFriendshipLocked = document.getElementById("monkeyFriendshipLocked");
const productionBonusLocked = document.getElementById("productionBonusLocked");
const productionBonusUpgrade = document.getElementById("productionBonusUpgrade");
const buyProductionBonus = document.getElementById("buyProductionBonus");
const productionBonusStatus = document.getElementById("productionBonusStatus");
const productionBonus = document.getElementById("productionBonus");
const bonusTimerText = document.getElementById("bonusTimer");
const collectBonus = document.getElementById("collectBonus");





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
        bananasPerSecond += monkeyFriendshipUnlocked ? 10 : 5;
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

buyMonkeyFriendship.addEventListener("click", function() {
    if (bananas >= 250 && !monkeyFriendshipUnlocked) {
        bananas -= 250;
        monkeyFriendshipUnlocked = true;
        bananasPerSecond += monkeyFriendshipUnlocked ? 10 : 5;;
        monkeyFriendshipStatus.textContent = "Emily und die Affen sind nun die aller aller besten Freunde hihi";
        buyMonkeyFriendship.textContent = "Freigeschaltet";
        updateDisplay();
    }
});

buyProductionBonus.addEventListener("click", function() {

    if (bananas >= productionBonusCost && emilyLevel >= 10 && !productionBonusUnlocked) {
        bananas -= productionBonusCost;
        productionBonusUnlocked = true;
        productionBonusTime = 180;
        productionBonus.style.display = "block";
        productionBonusStatus.textContent = "Freigeschaltet!";
        buyProductionBonus.textContent = "Freigeschaltet";
        updateDisplay();
    }

});

collectBonus.addEventListener("click", function() {
    if (productionBonusAvailable) {
        let bonus = bananasPerSecond * 60;
        bananas += bonus;
        productionBonusAvailable = false;
        productionBonusTime = 180;
        collectBonus.style.display = "none";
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

collectBonus.addEventListener("click", function() {
    if (bonusAvailable) {
        let bonus = bananasPerSecond * 60;
        bananas += bonus;
        bonusAvailable = false;
        bonusTime = 300;
        collectBonus.style.display = "none";
        bonusTimerText.textContent = "Nächster Bonus in 5:00";
        spawnBananaParticles(5);
        updateDisplay();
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
    buyMonkeyFriendship.disabled = bananas < 250 || monkeyFriendshipUnlocked || emilyLevel < 3;
    monkeyFriendshipLocked.style.display = emilyLevel >= 3 ? "none" : "block";
    monkeyFriendshipUpgrade.style.display = emilyLevel >= 3 ? "block" : "none";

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

    // Produktionsbonus im Emily-Shop
    productionBonusLocked.style.display = emilyLevel >= 10 ? "none" : "block";
    productionBonusUpgrade.style.display = emilyLevel >= 10 ? "block" : "none";
    buyProductionBonus.disabled = bananas < productionBonusCost || productionBonusUnlocked;
    if (productionBonusUnlocked) {
        productionBonusStatus.textContent = "Emily kümmert sich um deine Produktion!";
        buyProductionBonus.textContent = "Freigeschaltet";
}
}

updateDisplay();

setInterval(function() {
    bananas = bananas + bananasPerSecond;
    if (bananasPerSecond > 0) {
        spawnBananaParticles(1);
    }
    updateDisplay();
}, 1000);


setInterval(function() {
    if (productionBonusUnlocked && !productionBonusAvailable) {
        productionBonusTime--;
        let minutes = Math.floor(productionBonusTime / 60);
        let seconds = productionBonusTime % 60;
        bonusTimerText.textContent =
            "Nächster Bonus in " +
            minutes + ":" +
            String(seconds).padStart(2, "0");
        if (productionBonusTime <= 0) {
            productionBonusAvailable = true;
            bonusTimerText.textContent = "Dein Bonus ist bereit!";
            collectBonus.style.display = "inline-block";
        }
    }
}, 1000);
