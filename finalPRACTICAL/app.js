const creatures = [
    {
        name: "Tidepup",
        type: "water",
        value: 85,
        rarity: "Common",
        money: 2.50,
    },
    {
        name: "Thornback",
        type: "grass",
        value: 120,
        rarity: "Uncommon",
        money: 5.00,
    },
    {
        name: "Emberfox",
        type: "fire",
        value: 180,
        rarity: "Rare",
        money: 12.00,
    },
    {
        name: "Voltmouse",
        type: "electric",
        value: 200,
        rarity: "Rare",
        money: 15.00,
    },
    {
        name: "Coralynx",
        type: "water",
        value: 150,
        rarity: "Uncommon",
        money: 7.50,
    },
    {
        name: "Sproutle",
        type: "grass",
        value: 250,
        rarity: "Epic",
        money: 25.00,
    },
    {
        name: "Blazehorn",
        type: "fire",
        value: 350,
        rarity: "Legendary",
        money: 50.00,
    },
    {
        name: "Stormwing",
        type: "electric",
        value: 300,
        rarity: "Epic",
        money: 30.00,
    }
];

let binder = [];


function createCard(creature) {
    return `
        <div class="card ${creature.type}">
            <h3>${creature.name}</h3>
            <p><b>Type:</b> ${creature.type}</p>
            <p><b>Power Value:</b> ${creature.value}</p>
            <p class="rarity">${creature.rarity}</p>
            <p class="value">USD: $${creature.money.toFixed(2)}</p>
        </div>
    `;
}

function displayAllCards() {
    document.getElementById("allCards").innerHTML =
        creatures.map(createCard).join("");
}


function openPack() {
    const pack = [];

    for (let i = 0; i < 3; i++) {
        const randomIndex = Math.floor(Math.random() * creatures.length);
        const pulledCard = creatures[randomIndex];

        pack.push(pulledCard);
        binder.push(pulledCard);
    }

    document.getElementById("message").textContent =
        "You opened a pack and discovered: " +
        pack.map(card => card.name).join(", ");

    displayBinder();
}


function displayBinder() {
    const binderElement = document.getElementById("binder");
    const filter = document.getElementById("typeFilter").value;

    const filteredCards = binder.filter(card => {
        return filter === "all" || card.type === filter;
    });

    if (filteredCards.length === 0) {
        binderElement.innerHTML =
            '<p class="empty">No cards found. Open a pack or change your filter!</p>';
    } else {
        binderElement.innerHTML =
            filteredCards.map(createCard).join("");
    }

    updateStats();
}

function filterBinder() {
    displayBinder();
}

function clearBinder() {
    binder = [];

    document.getElementById("message").textContent =
        "Your binder has been cleared!";

    displayBinder();
}

function updateStats() {
    const totalCards = binder.length;

    const totalValue = binder.reduce((total, card) => {
        return total + card.money;
    }, 0);

    document.getElementById("stats").textContent =
        `Cards Collected: ${totalCards} | Total Value: $${totalValue.toFixed(2)}`;
}


displayAllCards();
displayBinder();
