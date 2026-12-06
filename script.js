const places = [
    {
        id: 1,
        name: "Basketball",
        category: "Entertainment",
        description: "In PerkCity we love playing basketball.",
        image: "Baskeballcity.jpeg",
        imageAlt: "Basketball game in a city arena"
    },
    {
        id: 2,
        name: "The Club",
        category: "Nightlife",
        description: "Come get lit with us and have fun at the clubs!",
        image: "Partycity.jpeg",
        imageAlt: "DJ performing for a crowd under red club lights"
    },
    {
        id: 3,
        name: "Raceway City",
        category: "Entertainment",
        description: "We have drag races in the city.",
        image: "Racing%20city.jpeg",
        imageAlt: "Sports cars racing through PerkCity"
    },
    {
        id: 4,
        name: "Batman City",
        category: "Sightseeing",
        description: "A city to enjoy the view of PerkCity.",
        image: "floatingcity.jpeg",
        imageAlt: "Futuristic floating city beneath a red moon"
    },
    {
        id: 5,
        name: "Soccer",
        category: "Entertainment",
        description: "PerkCity loves soccer!",
        image: "Soccercity.jpeg",
        imageAlt: "Soccer match in a futuristic neon stadium"
    },
    {
        id: 6,
        name: "PerkCity Megamall",
        category: "Dining",
        description: "Enjoy our restaurants and lively food court inside a mall.",
        image: "Mallcity.jpeg",
        imageAlt: "Futuristic neon shopping mall"
    }
];

const placesContainer = document.getElementById("placesContainer");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "All";
let favorites = [];

function displayPlaces(list) {
    placesContainer.innerHTML = "";
    noResults.classList.toggle("d-none", list.length > 0);

    list.forEach(place => {
        const favorite = favorites.includes(place.id);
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
                        class="favorite-btn ${favorite ? "saved" : ""}"
                        data-id="${place.id}"
                        aria-pressed="${favorite}"
                    >
                        ${favorite ? "❤️ Favorited" : "🤍 Add Favorite"}
                    </button>
                </div>
            </div>
        `;

        placesContainer.appendChild(card);
    });
}

function filterPlaces() {
    const text = searchInput.value.toLowerCase();

    displayPlaces(
        places.filter(place =>
            (place.name.toLowerCase().includes(text) || place.description.toLowerCase().includes(text)) &&
            (selectedCategory === "All" || place.category === selectedCategory)
        )
    );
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

    const id = Number(button.dataset.id);
    favorites = favorites.includes(id)
        ? favorites.filter(value => value !== id)
        : [...favorites, id];

    filterPlaces();
});

displayPlaces(places);

const animeGallery = document.getElementById("animeGallery");
const animeStatus = document.getElementById("animeStatus");
const showInfo = document.getElementById("showInfo");
const showCache = {};

function createShowLink(character) {
    const link = document.createElement("a");
    link.href = `https://myanimelist.net{character.animeId}`;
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
            const response = await fetch(`https://jikan.moe{character.animeId}`);
            if (!response.ok) throw new Error("Could not fetch show details");
            showCache[character.animeId] = (await response.json()).data;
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
