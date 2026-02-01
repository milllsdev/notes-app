const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");

document.addEventListener("DOMContentLoaded", loadNotes);

addNoteBtn.addEventListener("click", function () {
    const now = getFormattedDate();
    createNote("", now, "");
});

function getFormattedDate() {
    const now = new Date();
    return now.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
    });
}

function createNote(text, createdDate, editedDate) {
    const note = document.createElement("div");
    note.classList.add("note");

    note.innerHTML = `
        <small class="created">Created: ${createdDate}</small><br>
        <small class="edited">${editedDate ? "Edited: " + editedDate : ""}</small>
        <textarea placeholder="Write your note...">${text}</textarea>
        <button class="deleteBtn">Delete</button>
    `;

    const textarea = note.querySelector("textarea");
    const deleteBtn = note.querySelector(".deleteBtn");
    const editedDisplay = note.querySelector(".edited");

    textarea.addEventListener("input", function () {
        const newDate = getFormattedDate();
        editedDisplay.textContent = "Edited: " + newDate;
        saveNotes();
    });

    deleteBtn.addEventListener("click", function () {
        note.remove();
        saveNotes();
    });

    notesContainer.appendChild(note);
}

function saveNotes() {
    const notes = [];

    document.querySelectorAll(".note").forEach(function (note) {
        const text = note.querySelector("textarea").value;
        const created = note.querySelector(".created").textContent.replace("Created: ", "");
        const edited = note.querySelector(".edited").textContent.replace("Edited: ", "");

        notes.push({ text, created, edited });
    });

    localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];

    savedNotes.forEach(function (note) {
        createNote(note.text, note.created, note.edited);
    });
}

