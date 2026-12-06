
const places = [
    {
        id: 1,
        name: "Basketball",
        category: "Entertainment",
        description: "In perk City We love playing basketball. So does everyone else.",
        image: "css/js/images/Baskeballcity.jpeg",
        imageAlt: "Basketball game in a city arena"
    },
    {
        id: 2,
        name: "The Club",
        category: "Nightlife",
        description: "Come get Lit with Us and have fun at the clubs!",
        image: "css/js/images/Partycity.jpeg",
        imageAlt: "DJ performing for a crowd under red club lights"
    },
    {
        id: 3,
        name: "Raceway City",
        category: "Entertainment",
        description: "We Have Drag Races in the city.",
        image: "css/js/images/Racing%20city.jpeg",
        imageAlt: "Sports cars racing through PerkCity"
    },
    {
        id: 4,
        name: "Batman City",
        category: "Sightseeing",
        description: "A city to enjoy the view of perkcity",
        image: "css/js/images/floatingcity.jpeg",
        imageAlt: "Futuristic floating city beneath a giant red moon"
    },
    {
        id: 5,
        name: "Soccer",
        category: "Entertainment",
        description: "PerkCity loves soccer!",
        image: "css/js/images/Soccercity.jpeg",
        imageAlt: "Soccer match in a futuristic neon stadium"
    },
    {
        id: 6,
        name: "PerkCity Megamall",
        category: "Dining",
        description: "Enjoy Our restaurants and a lively food court inside amall.",
        image: "css/js/images/Mallcity.jpeg",
        imageAlt: "Interior of a futuristic neon-lit shopping mall"
    }
];

const placesContainer = document.getElementById("placesContainer");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "All";
let favorites = [];

function displayPlaces(placeList) {
    placesContainer.innerHTML = "";

    noResults.classList.toggle("d-none", placeList.length > 0);

    placeList.forEach(place => {
        const isFavorite = favorites.includes(place.id);

        const card = document.createElement("div");
        card.className = "col-md-6 col-lg-4";

        card.innerHTML = `
            <div class="place-card">
                <img
                    class="place-image"
                    src="${place.image}"
                    alt="${place.imageAlt}"
                    loading="lazy"
                >

                <div class="card-content">
                    <h3>${place.name}</h3>

                    <span class="category">
                        ${place.category}
                    </span>

                    <p class="description">
                        ${place.description}
                    </p>

                    <button
                        class="favorite-btn ${isFavorite ? "saved" : ""}"
                        data-id="${place.id}"
                        aria-pressed="${isFavorite}"
                    >
                        ${isFavorite ? "❤️ Favorited" : "🤍 Add Favorite"}
                    </button>
                </div>
            </div>
        `;

        placesContainer.appendChild(card);
    });
}

function filterPlaces() {
    const searchText = searchInput.value.toLowerCase();

    const filteredPlaces = places.filter(place => {
        const matchesSearch =
            place.name.toLowerCase().includes(searchText) ||
            place.description.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            place.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayPlaces(filteredPlaces);
}

searchInput.addEventListener("input", filterPlaces);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        filterPlaces();
    });
});

placesContainer.addEventListener("click", event => {
    const button = event.target.closest(".favorite-btn");

    if (!button) return;

    const placeId = Number(button.dataset.id);

    if (favorites.includes(placeId)) {
        favorites = favorites.filter(id => id !== placeId);
    } else {
        favorites.push(placeId);
    }

    filterPlaces();
});

displayPlaces(places);

// Anime World Gallery
const animeGallery = document.getElementById("animeGallery");
const animeStatus = document.getElementById("animeStatus");
const showInfo = document.getElementById("showInfo");
const showCache = {};

function createShowLink(character) {
    const link = document.createElement("a");
    link.href = `https://myanimelist.net/anime/${character.animeId}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = character.name;
    link.title = character.series;

    link.addEventListener("click", () => {
        loadShow(character);
    });

    return link;
}

async function loadShow(character) {
    showInfo.textContent = `Loading ${character.series} info...`;

    try {
        if (!showCache[character.animeId]) {
            const response = await fetch(`https://api.jikan.moe/v4/anime/${character.animeId}`);
            if (!response.ok) {
                throw new Error("Could not fetch show details");
            }
            const data = await response.json();
            showCache[character.animeId] = data.data;
        }

        const show = showCache[character.animeId];
        showInfo.innerHTML = `
            <h3>${show.title}</h3>
            <p>${show.synopsis || "No description available right now."}</p>
        `;
    } catch (error) {
        showInfo.textContent = "Show details couldn't load right now, but you can still check out the character links above.";
    }
}

function loadAnime() {
    window.animeScenes.forEach(scene => {
        const section = document.createElement("section");
        section.className = "anime-scene";

        const heading = document.createElement("h3");
        heading.textContent = scene.title;

        const picture = document.createElement("div");
        picture.className = "anime-picture";

        const img = document.createElement("img");
        img.src = scene.image;
        img.alt = `${scene.title} with anime characters`;
        img.loading = "lazy";
        picture.appendChild(img);

        const links = document.createElement("div");
        links.className = "character-list";

        if (!scene.hideCharacterNames) {
            scene.characters.forEach(character => {
                const label = createShowLink(character);
                label.className = "character-name";
                label.style.left = `${character.x}%`;
                label.style.top = `${character.y}%`;
                picture.appendChild(label);

                links.appendChild(createShowLink(character));
            });
        }

        section.appendChild(heading);
        section.appendChild(picture);

        if (!scene.hideCharacterNames) {
            section.appendChild(links);
        }

        animeGallery.appendChild(section);
    });

    animeStatus.textContent = "Character info powered by Jikan & MyAnimeList.";
}

loadAnime();
