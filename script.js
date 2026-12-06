const places = [
    {
        id: 1,
        name: "Basketball",
        category: "Entertainment",
        description: "In Perk City, we love playing basketball. So does everyone else.",
        image: "Baskeballcity.jpeg",
        imageAlt: "Basketball game in a city arena"
    },
    {
        id: 2,
        name: "The Club",
        category: "Nightlife",
        description: "Come get Lit with Us and have fun at the clubs!",
        image: "Partycity.jpeg",
        imageAlt: "DJ performing for a crowd under red club lights"
    },
    {
        id: 3,
        name: "Raceway City",
        category: "Entertainment",
        description: "We Have Drag Races in the city.",
        image: "Racing%20city.jpeg",
        imageAlt: "Sports cars racing through PerkCity"
    },
    {
        id: 4,
        name: "Batman City",
        category: "Sightseeing",
        description: "A city to enjoy the view of PerkCity",
        image: "floatingcity.jpeg",
        imageAlt: "Futuristic floating city beneath a giant red moon"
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
        description: "Enjoy our restaurants and a lively food court inside a mall.",
        image: "Mallcity.jpeg",
        imageAlt: "Interior of a futuristic neon-lit shopping mall"
    }
];

const placesContainer = document.getElementById("placesContainer");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const filterButtons = document.querySelectorAll(".filter-btn");
const animeGallery = document.getElementById("animeGallery");
const animeStatus = document.getElementById("animeStatus");
const showInfo = document.getElementById("showInfo");

function renderPlaces() {
    if (!placesContainer) return;

    const query = searchInput?.value.trim().toLowerCase() || "";
    const activeFilter = document.querySelector(".filter-btn.active")?.dataset.category || "All";
    const visiblePlaces = places.filter((place) => {
        const matchesCategory = activeFilter === "All" || place.category === activeFilter;
        const matchesSearch = `${place.name} ${place.category} ${place.description}`.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    placesContainer.replaceChildren();
    visiblePlaces.forEach((place) => {
        const column = document.createElement("div");
        column.className = "col-md-6 col-lg-4";

        const card = document.createElement("article");
        card.className = "place-card";

        const image = document.createElement("img");
        image.className = "place-image";
        image.src = place.image;
        image.alt = place.imageAlt;
        image.loading = "lazy";
        image.addEventListener("error", () => {
            image.alt = `${place.imageAlt} (image could not be loaded)`;
            image.classList.add("image-unavailable");
        }, { once: true });

        const content = document.createElement("div");
        content.className = "card-content";

        const title = document.createElement("h3");
        title.textContent = place.name;
        const category = document.createElement("span");
        category.className = "category";
        category.textContent = place.category;
        const description = document.createElement("p");
        description.className = "description";
        description.textContent = place.description;

        const favorite = document.createElement("button");
        favorite.type = "button";
        favorite.className = "favorite-btn";
        favorite.setAttribute("aria-pressed", "false");
        favorite.textContent = "♡ Save favorite";
        favorite.addEventListener("click", () => {
            const saved = favorite.classList.toggle("saved");
            favorite.setAttribute("aria-pressed", String(saved));
            favorite.textContent = saved ? "♥ Favorited" : "♡ Save favorite";
        });

        content.append(title, category, description, favorite);
        card.append(image, content);
        column.append(card);
        placesContainer.append(column);
    });

    if (noResults) noResults.classList.toggle("d-none", visiblePlaces.length > 0);
}

function renderAnimeGallery() {
    if (!animeGallery) return;
    const scenes = window.animeScenes;

    if (!Array.isArray(scenes) || scenes.length === 0) {
        if (animeStatus) animeStatus.textContent = "Anime scenes could not be loaded.";
        return;
    }

    animeGallery.replaceChildren();
    scenes.forEach((scene) => {
        const section = document.createElement("article");
        section.className = "anime-scene";

        const heading = document.createElement("h3");
        heading.textContent = scene.title;
        const picture = document.createElement("div");
        picture.className = "anime-picture";

        const image = document.createElement("img");
        image.src = scene.image;
        image.alt = `${scene.title} scene`;
        image.loading = "lazy";
        image.addEventListener("error", () => {
            image.alt = `${scene.title} image could not be loaded`;
            image.classList.add("image-unavailable");
        }, { once: true });
        picture.append(image);

        const characterList = document.createElement("div");
        characterList.className = "character-list";
        (scene.characters || []).forEach((character) => {
            const link = document.createElement("a");
            link.className = "character-name";
            link.textContent = character.name;
            link.href = `https://myanimelist.net/anime/${encodeURIComponent(character.animeId)}`;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.setAttribute("aria-label", `Learn about ${character.series} on MyAnimeList`);
            link.addEventListener("click", (event) => {
                event.preventDefault();
                showInfo?.classList.remove("d-none");
                if (showInfo) {
                    showInfo.replaceChildren();
                    const text = document.createElement("p");
                    text.textContent = `${character.name} appears in ${character.series}.`;
                    const externalLink = document.createElement("a");
                    externalLink.href = link.href;
                    externalLink.target = "_blank";
                    externalLink.rel = "noopener noreferrer";
                    externalLink.textContent = `View ${character.series} on MyAnimeList`;
                    showInfo.append(text, externalLink);
                    showInfo.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }
            });
            characterList.append(link);
        });

        section.append(heading, picture, characterList);
        animeGallery.append(section);
    });

    if (animeStatus) animeStatus.textContent = "Select a character name to learn about their show.";
}

searchInput?.addEventListener("input", renderPlaces);
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        renderPlaces();
    });
});

renderPlaces();
renderAnimeGallery();
