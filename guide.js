// MUSHROOM GUIDE


// 01. Mushroom species information
// Supplementary species examples, independent of the CSV dataset.

const mushroomGuide = [

    {
        name: "Field Mushroom",
        scientific: "Agaricus campestris",
        image: "images/01.jpg",
        edibility: "Edible",
        category: "edible",
        colour: "White to cream",
        shape: "Convex to flat",
        surface: "Smooth or finely scaly",
        habitat: "Grasslands and meadows",
        description: "The Field Mushroom is associated with open grassy environments. Its rounded cap gradually expands as it develops, illustrating how cap shape changes during growth."
    },

    {
        name: "Horse Mushroom",
        scientific: "Agaricus arvensis",
        image: "images/02.jpg",
        edibility: "Edible",
        category: "edible",
        colour: "White to cream",
        shape: "Convex to flat",
        surface: "Smooth or finely scaly",
        habitat: "Pastures and grasslands",
        description: "The Horse Mushroom is a relatively large mushroom with a pale cap. Its colour and shape are similar to those of several other Agaricus species."
    },

    {
        name: "Button Mushroom",
        scientific: "Agaricus bisporus",
        image: "images/03.jpg",
        edibility: "Edible",
        category: "edible",
        colour: "White or brown",
        shape: "Rounded to convex",
        surface: "Smooth or finely textured",
        habitat: "Cultivated environments and rich soil",
        description: "The Button Mushroom is widely cultivated. Its appearance changes as the cap develops from a rounded button into an expanded mushroom."
    },

    {
        name: "Yellow Stainer",
        scientific: "Agaricus xanthodermus",
        image: "images/04.jpg",
        edibility: "Poisonous",
        category: "poisonous",
        colour: "White or greyish",
        shape: "Convex to flat",
        surface: "Smooth or scaly",
        habitat: "Gardens, parks and grasslands",
        description: "The Yellow Stainer illustrates how different mushroom species can share similar cap colours and shapes despite having different toxicological properties."
    },

    {
        name: "Blushing Wood Mushroom",
        scientific: "Agaricus sylvaticus",
        image: "images/05.jpg",
        edibility: "Edible",
        category: "edible",
        colour: "Brown",
        shape: "Convex to flat",
        surface: "Scaly",
        habitat: "Woodland",
        description: "This woodland mushroom has a brownish cap with noticeable surface scales. It provides an example of the scaly cap surface category explored in the dataset."
    },

    {
        name: "The Prince",
        scientific: "Agaricus augustus",
        image: "images/06.jpg",
        edibility: "Edible",
        category: "edible",
        colour: "Golden brown",
        shape: "Rounded to convex",
        surface: "Scaly",
        habitat: "Woodland and tree-lined areas",
        description: "The Prince is a large mushroom with brown scales across a lighter cap. Its surface illustrates the variety of colours and textures found in mushrooms."
    },

    {
        name: "Parasol Mushroom",
        scientific: "Macrolepiota procera",
        image: "images/07.jpg",
        edibility: "Edible",
        category: "edible",
        colour: "Cream and brown",
        shape: "Convex to flat with central knob",
        surface: "Scaly",
        habitat: "Grasslands and woodland edges",
        description: "The Parasol Mushroom develops a broad umbrella-like cap supported by a tall stem. Its changing cap shape demonstrates the relationship between mushroom appearance and growth."
    },

    {
        name: "Slender Parasol",
        scientific: "Macrolepiota mastoidea",
        image: "images/08.jpg",
        edibility: "Edible",
        category: "edible",
        colour: "Cream to light brown",
        shape: "Knobbed or convex",
        surface: "Finely scaly",
        habitat: "Woodland and grassy areas",
        description: "The Slender Parasol has a relatively delicate form, with a raised central area on its cap. This feature illustrates the knobbed cap shape category."
    },

    {
        name: "Shaggy Parasol",
        scientific: "Chlorophyllum rhacodes",
        image: "images/09.jpg",
        edibility: "Not recommended",
        category: "other",
        colour: "Cream and brown",
        shape: "Rounded to expanded",
        surface: "Shaggy scales",
        habitat: "Woodland and gardens",
        description: "The Shaggy Parasol is characterised by large, uneven scales across its cap. Its edibility is described differently across sources, and adverse reactions have been reported."
    },

    {
        name: "False Parasol",
        scientific: "Chlorophyllum molybdites",
        image: "images/10.jpg",
        edibility: "Poisonous",
        category: "poisonous",
        colour: "White and brown",
        shape: "Convex to flat",
        surface: "Scaly",
        habitat: "Lawns and gardens",
        description: "The False Parasol resembles several other parasol-shaped mushrooms. It demonstrates how similar colours, shapes and textures can occur in species with different toxicological properties."
    },

    {
        name: "Stinking Dapperling",
        scientific: "Lepiota cristata",
        image: "images/11.jpg",
        edibility: "Poisonous",
        category: "poisonous",
        colour: "White and reddish brown",
        shape: "Bell-shaped to flat",
        surface: "Scaly",
        habitat: "Woodland and gardens",
        description: "The Stinking Dapperling is a small mushroom with a pale cap decorated with darker scales. Its appearance illustrates the diversity of cap shapes and surface patterns."
    },

    {
        name: "Deadly Dapperling",
        scientific: "Lepiota brunneoincarnata",
        image: "images/12.jpg",
        edibility: "Deadly poisonous",
        category: "poisonous",
        colour: "Pinkish brown",
        shape: "Convex to flat",
        surface: "Scaly",
        habitat: "Grassy areas and gardens",
        description: "This highly toxic mushroom shares several physical characteristics with other members of its genus, illustrating the limitations of comparing mushrooms by appearance alone."
    },

    {
        name: "Fly Agaric",
        scientific: "Amanita muscaria",
        image: "images/13.jpg",
        edibility: "Poisonous",
        category: "poisonous",
        colour: "Red to orange",
        shape: "Convex to flat",
        surface: "White veil fragments",
        habitat: "Woodland",
        description: "The Fly Agaric is recognised by its brightly coloured cap and white spots. These spots may disappear as the mushroom develops or after rainfall, showing that surface appearance can change."
    },

    {
        name: "Flowerpot Parasol",
        scientific: "Leucocoprinus birnbaumii",
        image: "images/14.jpg",
        edibility: "Poisonous",
        category: "poisonous",
        colour: "Bright yellow",
        shape: "Bell-shaped to convex",
        surface: "Fine scales",
        habitat: "Flowerpots and greenhouses",
        description: "The Flowerpot Parasol is a small yellow mushroom that frequently appears in warm indoor growing environments. It provides an example of yellow cap colouring."
    },

    {
        name: "Amethyst Deceiver",
        scientific: "Laccaria amethystina",
        image: "images/15.jpg",
        edibility: "Edible",
        category: "edible",
        colour: "Purple",
        shape: "Convex to flattened",
        surface: "Variable, often finely textured",
        habitat: "Woodland",
        description: "The Amethyst Deceiver is notable for its purple colouring, which may become paler as the mushroom dries or ages. This illustrates how colour can vary within a species."
    },

    {
        name: "Common Bonnet",
        scientific: "Mycena galericulata",
        image: "images/16.jpg",
        edibility: "Not recommended",
        category: "other",
        colour: "Greyish brown",
        shape: "Conical to bell-shaped",
        surface: "Striated near the edge",
        habitat: "Decaying wood",
        description: "The Common Bonnet often grows on dead wood and tree stumps. Its conical or bell-shaped cap provides a contrast to mushrooms with broader, flattened caps."
    },

    {
        name: "The Sickener",
        scientific: "Russula emetica",
        image: "images/17.jpg",
        edibility: "Poisonous",
        category: "poisonous",
        colour: "Bright red",
        shape: "Convex to depressed",
        surface: "Smooth",
        habitat: "Damp woodland",
        description: "The Sickener has a colourful cap and pale gills. It illustrates how contrasting colours can appear in different parts of a mushroom."
    },

    {
        name: "Shaggy Inkcap",
        scientific: "Coprinus comatus",
        image: "images/18.jpg",
        edibility: "Not recommended — conditional edibility",
        category: "other",
        colour: "White to grey",
        shape: "Cylindrical to bell-shaped",
        surface: "Shaggy scales",
        habitat: "Grasslands and disturbed ground",
        description: "The Shaggy Inkcap has an elongated cap covered in prominent scales. Its gills gradually darken as it matures. Its reported edibility is conditional rather than unrestricted."
    }

];


// 02. Select HTML elements

const mushroomGrid =
    document.getElementById("mushroomGrid");

const mushroomSearch =
    document.getElementById("mushroomSearch");

const guideCount =
    document.getElementById("guideCount");

const mushroomModal =
    document.getElementById("mushroomModal");

const closeModalButton =
    document.getElementById("closeModal");

const filterButtons =
    document.querySelectorAll(".guide-filter");


let selectedCategory = "all";

let lastOpenedCard = null;


// 03. Display mushroom cards

function displayMushrooms(mushrooms) {

    mushroomGrid.innerHTML = "";

    guideCount.textContent =
        mushrooms.length + " of " +
        mushroomGuide.length + " species";


    if (mushrooms.length === 0) {

        mushroomGrid.textContent =
            "No matching mushroom species.";

        return;

    }


    mushrooms.forEach(mushroom => {

        const card =
            document.createElement("button");

        card.className = "mushroom-card";

        card.type = "button";


        card.innerHTML = `

            <img
                src="${mushroom.image}"
                alt="${mushroom.name}"
                loading="lazy"
            >

            <span class="mushroom-card-info">

                <span class="mushroom-card-name">
                    ${mushroom.name}
                </span>

                <span class="scientific-name">
                    ${mushroom.scientific}
                </span>

                <span class="card-link">
                    Explore species &rarr;
                </span>

            </span>

        `;


        card.addEventListener("click", function () {

            lastOpenedCard = card;

            openMushroom(mushroom);

        });


        mushroomGrid.appendChild(card);

    });

}


// 04. Search and filter mushrooms

function filterMushrooms() {

    const searchText =
        mushroomSearch.value.toLowerCase().trim();


    const filteredGuide = mushroomGuide.filter(mushroom => {

        // Match the search text

        const matchesSearch =

            mushroom.name.toLowerCase().includes(searchText) ||

            mushroom.scientific.toLowerCase().includes(searchText) ||

            mushroom.colour.toLowerCase().includes(searchText) ||

            mushroom.shape.toLowerCase().includes(searchText) ||

            mushroom.surface.toLowerCase().includes(searchText) ||

            mushroom.habitat.toLowerCase().includes(searchText);


        // Match the selected edibility category

        const matchesCategory =

            selectedCategory === "all" ||

            mushroom.category === selectedCategory;


        return matchesSearch && matchesCategory;

    });


    displayMushrooms(filteredGuide);

}


// Search input

mushroomSearch.addEventListener(
    "input",
    filterMushrooms
);


// Edibility filter buttons

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        selectedCategory =
            button.dataset.category;


        filterButtons.forEach(filterButton => {

            filterButton.classList.remove("active");

            filterButton.setAttribute(
                "aria-pressed",
                "false"
            );

        });


        button.classList.add("active");

        button.setAttribute(
            "aria-pressed",
            "true"
        );


        filterMushrooms();

    });

});


// 05. Open mushroom information

function openMushroom(mushroom) {

    document.getElementById("modalImage").src =
        mushroom.image;

    document.getElementById("modalImage").alt =
        mushroom.name;

    document.getElementById("modalName").textContent =
        mushroom.name;

    document.getElementById("modalScientific").textContent =
        mushroom.scientific;

    document.getElementById("modalDescription").textContent =
        mushroom.description;

    document.getElementById("modalColour").textContent =
        mushroom.colour;

    document.getElementById("modalShape").textContent =
        mushroom.shape;

    document.getElementById("modalSurface").textContent =
        mushroom.surface;

    document.getElementById("modalHabitat").textContent =
        mushroom.habitat;


    // Display edibility badge

    const modalEdibility =
        document.getElementById("modalEdibility");

    modalEdibility.textContent =
        mushroom.edibility;

    modalEdibility.className =
        "edibility-badge " + mushroom.category;


    // Show popup

    mushroomModal.classList.add("active");

    mushroomModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add("modal-open");

    document.querySelector(".modal-card").scrollTop = 0;

    closeModalButton.focus();

}


// 06. Close mushroom information

function closeMushroom() {

    mushroomModal.classList.remove("active");

    document.body.classList.remove("modal-open");


    if (lastOpenedCard) {

        lastOpenedCard.focus();

    }


    mushroomModal.setAttribute(
        "aria-hidden",
        "true"
    );

}


// Close by clicking the X button

closeModalButton.addEventListener(
    "click",
    closeMushroom
);


// Close by clicking outside the information card

mushroomModal.addEventListener("click", function (event) {

    if (event.target === mushroomModal) {

        closeMushroom();

    }

});


// Keyboard controls

document.addEventListener("keydown", function (event) {

    if (!mushroomModal.classList.contains("active")) {

        return;

    }


    if (event.key === "Escape") {

        closeMushroom();

    }


    if (event.key === "Tab") {

        event.preventDefault();

        closeModalButton.focus();

    }

});


// 07. Display all 18 mushroom species

displayMushrooms(mushroomGuide);
