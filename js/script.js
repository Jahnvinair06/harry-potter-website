// Harry Potter Movie Website JavaScript

// Movie data
const movies = [
    { title: "Harry Potter and the Philosopher's Stone", year: 2001, description: "Harry discovers he's a wizard and begins his journey at Hogwarts." },
    { title: "Harry Potter and the Chamber of Secrets", year: 2002, description: "The Chamber of Secrets is opened, threatening Hogwarts students." },
    { title: "Harry Potter and the Prisoner of Azkaban", year: 2004, description: "Sirius Black escapes Azkaban, and secrets about Harry's past are revealed." },
    { title: "Harry Potter and the Goblet of Fire", year: 2005, description: "Harry competes in the Triwizard Tournament amidst dark forces." },
    { title: "Harry Potter and the Order of the Phoenix", year: 2007, description: "The Ministry denies Voldemort's return, and Dumbledore's Army forms." },
    { title: "Harry Potter and the Half-Blood Prince", year: 2009, description: "Harry learns about Horcruxes and the prophecy." },
    { title: "Harry Potter and the Deathly Hallows – Part 1", year: 2010, description: "Harry, Ron, and Hermione hunt for Horcruxes." },
    { title: "Harry Potter and the Deathly Hallows – Part 2", year: 2011, description: "The final battle against Voldemort takes place." }
];

// Character data
const characters = [
    { name: "Harry Potter", description: "The Boy Who Lived, brave Gryffindor student." },
    { name: "Hermione Granger", description: "Brilliant witch, Harry's loyal friend." },
    { name: "Ron Weasley", description: "Harry's best friend, part of the Weasley family." },
    { name: "Albus Dumbledore", description: "Wise Headmaster of Hogwarts." },
    { name: "Severus Snape", description: "Potions professor with a mysterious past." }
];

// Spells for the magical interaction
const spells = [
    "Expecto Patronum",
    "Avada Kedavra",
    "Lumos",
    "Nox",
    "Wingardium Leviosa",
    "Expelliarmus",
    "Accio",
    "Stupefy"
];

// Function to create movie cards
function createMovieCards() {
    const moviesGrid = document.getElementById('movies-grid');
    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <h3>${movie.title}</h3>
            <p><strong>Year:</strong> ${movie.year}</p>
            <p>${movie.description}</p>
        `;
        moviesGrid.appendChild(card);
    });
}

// Function to create character cards
function createCharacterCards() {
    const charactersGrid = document.getElementById('characters-grid');
    characters.forEach(character => {
        const card = document.createElement('div');
        card.className = 'character-card';
        card.innerHTML = `
            <h3>${character.name}</h3>
            <p>${character.description}</p>
        `;
        charactersGrid.appendChild(card);
    });
}

// Function to create magical sparkles
function createSparkles() {
    const spellButton = document.getElementById('spell-button');
    const buttonRect = spellButton.getBoundingClientRect();

    for (let i = 0; i < 10; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = (buttonRect.left + buttonRect.width / 2 + (Math.random() - 0.5) * 100) + 'px';
        sparkle.style.top = (buttonRect.top + buttonRect.height / 2 + (Math.random() - 0.5) * 100) + 'px';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(sparkle);

        // Remove sparkle after animation
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }
}

// Function for spell casting interaction
function castSpell() {
    const spellButton = document.getElementById('spell-button');
    const spellResult = document.getElementById('spell-result');

    // Add casting animation
    spellButton.style.animation = 'pulse 0.5s ease-in-out';

    // Get random spell
    const randomSpell = spells[Math.floor(Math.random() * spells.length)];

    // Display spell with magical effect
    spellResult.textContent = `✨ ${randomSpell} ✨`;
    spellResult.classList.add('show');

    // Create magical sparkles
    createSparkles();

    // Remove animation after a short time
    setTimeout(() => {
        spellButton.style.animation = '';
        spellResult.classList.remove('show');
    }, 3000);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    createMovieCards();
    createCharacterCards();

    // Add event listener for spell button
    document.getElementById('spell-button').addEventListener('click', castSpell);

    // Add smooth scrolling for navigation (if needed in future)
    // For now, the page is single-page
});

// Add some magical particle effect on load
window.addEventListener('load', function() {
    const body = document.body;
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.backgroundColor = '#FFD700';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 5}s linear infinite`;
        particle.style.opacity = '0.7';
        body.appendChild(particle);
    }
});