
// =====================================
// POKEMON BATTLE SIMULATOR
// =====================================

// Load Pokémon data
let pokemans = [];

let playerPokemon = null;
let opponentPokemon = null;
let battleOver = false;

// Win counter
let wins = Number(localStorage.getItem("pokemonWins")) || 0;

// =====================================
// TYPE EFFECTIVENESS CHART
// =====================================

const typeChart = {
    Fire: {
        Grass: 2,
        Ice: 2,
        Bug: 2,
        Steel: 2,
        Fire: 0.5,
        Water: 0.5,
        Rock: 0.5,
        Dragon: 0.5
    },

    Water: {
        Fire: 2,
        Ground: 2,
        Rock: 2,
        Water: 0.5,
        Grass: 0.5,
        Dragon: 0.5
    },

    Grass: {
        Water: 2,
        Ground: 2,
        Rock: 2,
        Fire: 0.5,
        Grass: 0.5,
        Flying: 0.5,
        Dragon: 0.5,
        Bug: 0.5,
        Steel: 0.5
    },

    Electric: {
        Water: 2,
        Flying: 2,
        Electric: 0.5,
        Grass: 0.5,
        Dragon: 0.5,
        Ground: 0
    },

    Flying: {
        Grass: 2,
        Fighting: 2,
        Bug: 2,
        Electric: 0.5,
        Rock: 0.5,
        Steel: 0.5
    },

    Dragon: {
        Dragon: 2,
        Steel: 0.5,
        Fairy: 0
    },

    Psychic: {
        Fighting: 2,
        Poison: 2,
        Psychic: 0.5,
        Steel: 0.5
    },

    Ghost: {
        Psychic: 2,
        Ghost: 2,
        Dark: 0.5
    }
};

// =====================================
// LOAD JSON DATA WHEN PAGE LOADS
// =====================================

async function loadPokemon() {
    try {
        const response = await fetch("data/pokedex.json");

        if (!response.ok) {
            throw new Error("Could not load Pokémon data.");
        }

        pokemans = await response.json();

        showSelectScreen();

    } catch (error) {
        document.getElementById("pokemon-list").innerHTML =
            "<p>Error loading Pokémon. Run this project using Live Server.</p>";

        console.error(error);
    }
}

// =====================================
// UPDATE WIN COUNTER
// =====================================

function updateWinCount() {
    document.getElementById("win-count").textContent =
        `Wins: ${wins}`;
}

// =====================================
// TASK 5: POKEMON SELECTION SCREEN
// =====================================

function showSelectScreen() {
    document.getElementById("select-screen").classList.remove("hidden");
    document.getElementById("battle-screen").classList.add("hidden");

    updateWinCount();

    const pokemonList = document.getElementById("pokemon-list");

    pokemonList.innerHTML = "";

    pokemans.forEach(p => {
        const card = document.createElement("div");

        card.className = "pokemon-card";

        card.innerHTML = `
            <img src="${p.sprite}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p class="type">${p.type}</p>
            <p>HP: ${p.hp}</p>
        `;

        // Select this Pokémon and start battle
        card.addEventListener("click", () => {
            startBattle(p.id);
        });

        pokemonList.appendChild(card);
    });
}

// =====================================
// TASK 6: START BATTLE
// =====================================

function startBattle(id) {

    // Find player's chosen Pokémon
    const selected = pokemans.find(p => p.id === id);

    if (!selected) return;

    // Give the player a fresh Pokémon
    playerPokemon = {
        ...selected,
        moves: selected.moves.map(move => ({ ...move })),
        currentHP: selected.hp
    };

    // Randomly select an opponent other than the player
    const possibleOpponents = pokemans.filter(p => p.id !== id);

    const randomIndex = Math.floor(
        Math.random() * possibleOpponents.length
    );

    const selectedOpponent = possibleOpponents[randomIndex];

    opponentPokemon = {
        ...selectedOpponent,
        moves: selectedOpponent.moves.map(move => ({ ...move })),
        currentHP: selectedOpponent.hp
    };

    battleOver = false;

    // Switch screens
    document.getElementById("select-screen").classList.add("hidden");
    document.getElementById("battle-screen").classList.remove("hidden");

    // Show Pokémon
    document.getElementById("player-name").textContent =
        playerPokemon.name;

    document.getElementById("player-sprite").src =
        playerPokemon.sprite;

    document.getElementById("opponent-name").textContent =
        opponentPokemon.name;

    document.getElementById("opponent-sprite").src =
        opponentPokemon.sprite;

    // Show moves
    showMoves();

    // Reset battle message
    document.getElementById("battle-message").textContent =
        `${playerPokemon.name} is facing ${opponentPokemon.name}! Choose your move!`;

    document.getElementById("play-again").classList.add("hidden");

    updateHealthBars();
}

// =====================================
// DISPLAY PLAYER MOVES
// =====================================

function showMoves() {
    const moveButtons = document.getElementById("move-buttons");

    moveButtons.innerHTML = "";

    playerPokemon.moves.forEach(move => {

        const button = document.createElement("button");

        button.textContent =
            `${move.name} (${move.type})`;

        button.addEventListener("click", () => {
            playerAttack(move);
        });

        moveButtons.appendChild(button);
    });
}

// =====================================
// TYPE EFFECTIVENESS
// =====================================

function getTypeMultiplier(attackType, defenderType) {

    // Look up the attack type and defending type
    const effectiveness = typeChart[attackType];

    if (!effectiveness) {
        return 1;
    }

    return effectiveness[defenderType] ?? 1;
}

// =====================================
// DAMAGE AND ATTACK CALCULATIONS
// =====================================

function calculateDamage(move, defender) {

    // Accuracy roll
    const hitRoll = Math.random() * 100;

    if (hitRoll >= move.accuracy) {
        return {
            damage: 0,
            hit: false,
            multiplier: 1
        };
    }

    // Type effectiveness
    const multiplier = getTypeMultiplier(
        move.type,
        defender.type
    );

    // Calculate final damage
    const damage = Math.max(
        1,
        Math.floor(move.power * multiplier)
    );

    return {
        damage,
        hit: true,
        multiplier
    };
}

// =====================================
// TASK 8: PLAYER ATTACK
// =====================================

function playerAttack(move) {

    if (battleOver) return;

    const result = calculateDamage(move, opponentPokemon);

    let message = "";

    if (!result.hit) {

        message =
            `${playerPokemon.name} used ${move.name}, but missed!`;

    } else {

        opponentPokemon.currentHP = Math.max(
            0,
            opponentPokemon.currentHP - result.damage
        );

        message =
            `${playerPokemon.name} used ${move.name}! ` +
            `It dealt ${result.damage} damage!`;

        if (result.multiplier > 1) {
            message += " It's super effective!";
        } else if (result.multiplier === 0) {
            message += " It had no effect!";
        } else if (result.multiplier < 1) {
            message += " It's not very effective!";
        }
    }

    updateHealthBars();

    document.getElementById("battle-message").textContent = message;

    // Check if opponent fainted
    if (opponentPokemon.currentHP <= 0) {
        endBattle(true);
        return;
    }

    // Opponent automatically attacks back
    opponentAttack();
}

// =====================================
// OPPONENT AUTOMATIC ATTACK
// =====================================

function opponentAttack() {

    if (battleOver) return;

    // Choose a random opponent move
    const randomMoveIndex = Math.floor(
        Math.random() * opponentPokemon.moves.length
    );

    const move = opponentPokemon.moves[randomMoveIndex];

    const result = calculateDamage(move, playerPokemon);

    let message = "";

    if (!result.hit) {

        message =
            `${opponentPokemon.name} used ${move.name}, but missed!`;

    } else {

        playerPokemon.currentHP = Math.max(
            0,
            playerPokemon.currentHP - result.damage
        );

        message =
            `${opponentPokemon.name} used ${move.name}! ` +
            `It dealt ${result.damage} damage!`;

        if (result.multiplier > 1) {
            message += " It's super effective!";
        } else if (result.multiplier === 0) {
            message += " It had no effect!";
        } else if (result.multiplier < 1) {
            message += " It's not very effective!";
        }
    }

    updateHealthBars();

    document.getElementById("battle-message").textContent = message;

    // Check if player fainted
    if (playerPokemon.currentHP <= 0) {
        endBattle(false);
    }
}

// =====================================
// UPDATE HEALTH BARS
// =====================================

function updateHealthBars() {

    const playerPercent =
        (playerPokemon.currentHP / playerPokemon.hp) * 100;

    const opponentPercent =
        (opponentPokemon.currentHP / opponentPokemon.hp) * 100;

    document.getElementById("player-hp-text").textContent =
        `HP: ${playerPokemon.currentHP} / ${playerPokemon.hp}`;

    document.getElementById("opponent-hp-text").textContent =
        `HP: ${opponentPokemon.currentHP} / ${opponentPokemon.hp}`;

    const playerBar =
        document.getElementById("player-hp-bar");

    const opponentBar =
        document.getElementById("opponent-hp-bar");

    playerBar.style.width = `${playerPercent}%`;
    opponentBar.style.width = `${opponentPercent}%`;

    // Change health bar colors
    playerBar.style.background =
        playerPercent <= 25 ? "#ef4444" :
            playerPercent <= 50 ? "#facc15" :
                "#22c55e";

    opponentBar.style.background =
        opponentPercent <= 25 ? "#ef4444" :
            opponentPercent <= 50 ? "#facc15" :
                "#22c55e";
}

// =====================================
// TASK 9: END BATTLE AND TRACK WINS
// =====================================

function endBattle(playerWon) {

    battleOver = true;

    const message = document.getElementById("battle-message");
    const moveButtons = document.getElementById("move-buttons");

    if (playerWon) {

        message.textContent =
            `YOU WIN! ${opponentPokemon.name} fainted!`;

        // Increase saved win counter
        wins++;

        localStorage.setItem("pokemonWins", wins);

    } else {

        message.textContent =
            `YOU LOSE! ${playerPokemon.name} fainted!`;
    }

    // Remove move buttons after battle
    moveButtons.innerHTML = "";

    // Display Play Again
    document.getElementById("play-again").classList.remove("hidden");
}

// =====================================
// TASK 10: RESET AND PLAY AGAIN
// =====================================

document.getElementById("play-again").addEventListener(
    "click",
    () => {
        showSelectScreen();
    }
);

// =====================================
// START THE GAME
// =====================================

loadPokemon();
