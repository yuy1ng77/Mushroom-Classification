// NATURE JOURNAL


// 01. Select HTML elements

const journalForm =
    document.getElementById("journalForm");

const journalPhoto =
    document.getElementById("journalPhoto");

const journalPreview =
    document.getElementById("journalPreview");

const uploadPlaceholder =
    document.getElementById("uploadPlaceholder");

const journalGrid =
    document.getElementById("journalGrid");

const journalCount =
    document.getElementById("journalCount");

const journalStatus =
    document.getElementById("journalStatus");

const journalSaveButton =
    journalForm.querySelector("button");

let journalPhotoData = "";

let journalObservations = [];


// 02. Load saved observations

try {

    journalObservations = JSON.parse(
        localStorage.getItem("mushroomJournal") || "[]"
    );

} catch (error) {

    journalObservations = [];

    journalStatus.textContent =
        "Previous observations could not be loaded.";

}


// 03. Make the upload area keyboard accessible

const photoUploadArea =
    document.querySelector(".photo-upload");

photoUploadArea.tabIndex = 0;

photoUploadArea.addEventListener("keydown", function (event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        journalPhoto.click();

    }

});


// 04. Upload and preview a photo

journalPhoto.addEventListener("change", function () {

    const file = journalPhoto.files[0];

    journalPhotoData = "";

    journalPreview.hidden = true;

    uploadPlaceholder.hidden = false;

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {

        journalStatus.textContent =
            "Please select an image file.";

        journalPhoto.value = "";

        return;

    }

    journalSaveButton.disabled = true;

    journalPhoto.disabled = true;

    journalStatus.textContent =
        "Preparing your photo...";

    const reader = new FileReader();

    reader.onload = function (event) {

        const photo = new Image();

        photo.onload = function () {

            // Reduce image size to save browser storage

            const canvas = document.createElement("canvas");

            const maxSize = 800;

            const scale = Math.min(
                1,
                maxSize / Math.max(photo.width, photo.height)
            );

            canvas.width = Math.max(
                1,
                Math.round(photo.width * scale)
            );

            canvas.height = Math.max(
                1,
                Math.round(photo.height * scale)
            );

            const context = canvas.getContext("2d");

            context.fillStyle = "#faf8f1";

            context.fillRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

            context.drawImage(
                photo,
                0,
                0,
                canvas.width,
                canvas.height
            );

            journalPhotoData = canvas.toDataURL(
                "image/jpeg",
                0.7
            );


            // Display photo preview

            journalPreview.src = journalPhotoData;

            journalPreview.hidden = false;

            uploadPlaceholder.hidden = true;

            journalStatus.textContent = "";

            journalSaveButton.disabled = false;

            journalPhoto.disabled = false;

        };

        photo.onerror = photoError;

        photo.src = event.target.result;

    };

    reader.onerror = photoError;

    reader.readAsDataURL(file);

});


// 05. Handle photo errors

function photoError() {

    journalPhotoData = "";

    journalPhoto.value = "";

    journalPreview.hidden = true;

    uploadPlaceholder.hidden = false;

    journalStatus.textContent =
        "This image could not be opened. Please try another photo.";

    journalSaveButton.disabled = false;

    journalPhoto.disabled = false;

}


// 06. Save a new observation

journalForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const date =
        document.getElementById("journalDate").value;

    const location =
        document.getElementById("journalLocation").value.trim();

    const habitat =
        document.getElementById("journalHabitat").value;

    const notes =
        document.getElementById("journalNotes").value.trim();


    // Check that a photo has been uploaded

    if (!journalPhotoData) {

        journalStatus.textContent =
            "Please upload a mushroom photo first.";

        return;

    }


    // Check that all fields have been completed

    if (!date || !location || !habitat || !notes) {

        journalStatus.textContent =
            "Please complete all observation fields.";

        return;

    }


    // Create observation object

    const observation = {

        id: Date.now(),

        photo: journalPhotoData,

        date: date,

        location: location,

        habitat: habitat,

        notes: notes

    };


    // Add the new observation

    const updatedObservations = [
        observation,
        ...journalObservations
    ];

    if (!saveJournal(updatedObservations)) {
        return;
    }

    journalObservations = updatedObservations;

    displayObservations();


    // Clear the form

    journalForm.reset();

    journalPhotoData = "";

    journalPreview.removeAttribute("src");

    journalPreview.hidden = true;

    uploadPlaceholder.hidden = false;

    journalStatus.textContent =
        "Your observation has been saved!";

});


// 07. Save observations in browser storage

function saveJournal(observations) {

    try {

        localStorage.setItem(
            "mushroomJournal",
            JSON.stringify(observations)
        );

        return true;

    } catch (error) {

        journalStatus.textContent =
            "Browser storage is full or unavailable. Please free up some space.";

        return false;

    }

}


// 08. Display saved observations

function displayObservations() {

    journalGrid.innerHTML = "";

    const total = journalObservations.length;

    journalCount.textContent =
        total + (total === 1
            ? " observation recorded"
            : " observations recorded");


    // Display a message when there are no observations

    if (total === 0) {

        const emptyMessage = document.createElement("div");

        emptyMessage.className = "journal-empty";

        emptyMessage.textContent =
            "Your nature journal is waiting for its first discovery.";

        journalGrid.appendChild(emptyMessage);

        return;

    }


    // Create an observation card for each saved record

    journalObservations.forEach(function (observation) {

        const card = document.createElement("article");

        card.className = "observation-card";


        // Observation photo

        const photo = document.createElement("img");

        photo.src = observation.photo;

        photo.alt =
            "Mushroom observed at " + observation.location;


        // Card information

        const info = document.createElement("div");

        info.className = "observation-info";


        // Date

        const date = document.createElement("p");

        date.className = "observation-date";

        date.textContent = observation.date;


        // Location

        const location = document.createElement("h4");

        location.className = "observation-location";

        location.textContent = observation.location;


        // Habitat

        const habitat = document.createElement("span");

        habitat.className = "observation-habitat";

        habitat.textContent = observation.habitat;


        // Notes

        const notes = document.createElement("p");

        notes.className = "observation-notes";

        notes.textContent = observation.notes;


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.className = "observation-delete";

        deleteButton.type = "button";

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {

            deleteObservation(observation.id);

        });


        // Add information to the card

        info.appendChild(date);
        info.appendChild(location);
        info.appendChild(habitat);
        info.appendChild(notes);
        info.appendChild(deleteButton);

        card.appendChild(photo);
        card.appendChild(info);

        journalGrid.appendChild(card);

    });

}


// 09. Delete an observation

function deleteObservation(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this observation?"
    );

    if (!confirmed) {
        return;
    }

    const updatedObservations = journalObservations.filter(

        function (observation) {

            return observation.id !== id;

        }

    );

    if (saveJournal(updatedObservations)) {

        journalObservations = updatedObservations;

        displayObservations();

        journalStatus.textContent =
            "Observation deleted.";

    }

}


// 10. Display observations when the website opens

displayObservations();
