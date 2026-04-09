const participants = [];

const form = document.getElementById("registration-form");
const nameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const levelSelect = document.getElementById("level");
const discordCheckbox = document.getElementById("join-discord");
const participantsList = document.getElementById("participants-list");
const errorEl = document.getElementById("error-message");
const successEl = document.getElementById("success-message");

function renderParticipants() {
    participantsList.innerHTML = "";

    for (const p of participants) {
        const li = document.createElement("li");

        li.textContent = `${p.name} – ${p.level} ${p.joinDiscord ? "(Join Discord server)" : ""}`;

        // Memasukkan <li> yang telah dibuat dan dimodifikasi ke dalam tag <ul> (participantsList) yang ada di HTML
        participantsList.appendChild(li);
    }
}

// Fungsi bantu untuk membungkus kode menambahkan peserta baru ke array dan update ke DOM.
function addParticipant(participant) {
    // Memasukkan data baru ke urutan paling akhir (.push) ke dalam array
    participants.push(participant);
    // Segera panggil renderParticipants supaya item list di HTML ikut ter-update
    renderParticipants();
}

form.addEventListener("submit", (event) => {
    // PENTING: Mencegah perilaku default browser pada Form submit. Tujuannya supaya halaman TIDAK ter-reload.
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const level = levelSelect.value;
    const joinDiscord = discordCheckbox.checked; // .checked akan mereturn nilai true/false pada checkbox

    if (!name || !email) {
        // Tampilkan pesan error pada paragraf dengan mengubah textContent-nya
        errorEl.textContent = "Name and email are required.";
        successEl.textContent = "";
        return; // Early return: hentikan pemrosesan fungsi langsung di baris ini
    }

    if (!email.includes("@")) {
        errorEl.textContent = "Please enter a valid email address.";
        successEl.textContent = "";
        return;
    }

    errorEl.textContent = "";

    addParticipant({ name, email, level, joinDiscord });

    form.reset();

    successEl.textContent = "Registration submitted!";

    setTimeout(() => {
        successEl.textContent = "";
    }, 3000);
});
renderParticipants();