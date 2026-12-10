// ===================================
// PENGATURAN TANGGAL ULANG TAHUN
// ===================================

// Opsional: isi tahun mulai kenal/jadian jika ingin menampilkan hitungan hari, misalnya 2025.
const startYear = null;

// Di JavaScript, bulan dimulai dari 0 (Januari = 0 ... Desember = 11)
const birthdayMonth = 11; // Desember
const birthdayDay = 12;


// ===================================
// DATA FOTO & CERITA DI PHOTO VIEWER
// ===================================

// Kamu bisa edit judul, tanggal, dan cerita pendek tiap foto di sini.

const photoMemories = [
    {
        src: "foto1.jpg",
        title: "Self rewardd barenggg kamuuuuu 💗",
        date: "Momen Spesial",
        story: "Seneng banget bisa self-reward bareng kamu."
    },
    {
        src: "foto2.jpg",
        title: "Foto pertamaa kitaaa 🌷",
        date: "Awal Kenangan",
        story: "Foto pertama kita yang selalu bikin senyum."
    },
    {
        src: "foto3.jpg",
        title: "First time akuu ngajak kamuu mainnn 💕",
        date: "First time",
        story: "Hari yang seru dan bikin pengen ngulang lagi."
    },
    {
        src: "foto4.jpg",
        title: "Ngerayainn ultah si bosss ❤️",
        date: "12 Desember",
        story: "Moment dimana aku diomelin terlalu dekat sama bos🥲."
    },

    // FOTO TAMBAHAN
    {
        src: "foto5.jpg",
        title: "Kenangan dimana kita numpahinn minumm🥲😊💗",
        date: "Kenangan Ga bakal di lupainn",
        story: "kitaa numpahinn minumann gara gara bercandaaa."
    },
    {
        src: "foto6.jpg",
        title: "Kelarrr  tess DP🌷",
        date: "Kenangan",
        story: "foto grapernyaaa abal abalan(rizky)."
    },
    {
        src: "foto7.jpg",
        title: "Momen abis cukur jadi nanas❤️",
        date: "Kenangan Baru",
        story: "aku abis cukurr jadii kayakk nanass terus aku datengin kamuu teruss kamunyaa kagettt🥲."
    },
    {
        src: "foto8.jpg",
        title: "Aku ngajakk kamu main badmin karena di ajak pak boss bu boss💕",
        date: "Kenangan",
        story: "aku mainnn barengg kamuuu lawannn aira ama almira."
    }
];

// MENAMPILKAN FOTO OTOMATIS
function renderPhotoGallery() {
    const gallery = document.getElementById("photoGallery");
    if (!gallery) return;

    gallery.innerHTML = "";

    photoMemories.forEach((photo, index) => {
        const card = document.createElement("div");
        card.className = "photo-card";

        card.onclick = () => openPhoto(index);

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.title;
        img.loading = "lazy";

        const title = document.createElement("h3");
        title.textContent = photo.title;

        const story = document.createElement("p");
        story.textContent = photo.story;

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(story);

        gallery.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", renderPhotoGallery);


// MEMBUKA FOTO BESAR
function openPhoto(index) {
    const viewer = document.getElementById("photoViewer");
    const largePhoto = document.getElementById("largePhoto");

    const item = photoMemories[index];

    if (!item) return;

    largePhoto.src = item.src;
    largePhoto.alt = item.title;

    document.getElementById("viewerTitle").textContent = item.title;
    document.getElementById("viewerDate").textContent = item.date;
    document.getElementById("viewerStory").textContent = item.story;

    viewer.classList.remove("hidden");
}


// MENUTUP FOTO
function closePhoto() {
    const viewer = document.getElementById("photoViewer");
    const largePhoto = document.getElementById("largePhoto");

    viewer.classList.add("hidden");
    largePhoto.src = "";
}



// ===================================
// HALAMAN PEMBUKA KADO
// ===================================

function openGiftGate() {
    const gate = document.getElementById("giftGate");
    const mainContent = document.getElementById("mainContent");

    if (gate) {
        gate.classList.add("gate-hidden");
    }

    if (mainContent) {
        mainContent.classList.remove("main-hidden");
    }

    createHearts();
}


// ===================================
// MEMBUKA SURAT CINTA
// ===================================

function openLetter() {
    const letter = document.getElementById("letterText");

    if (letter) {
        letter.classList.toggle("hidden");
    }
}


// ===================================
// KEJUTAN CINTA
// ===================================

function surprise() {
    const surpriseText = document.getElementById("surpriseText");

    if (surpriseText) {
        surpriseText.classList.remove("hidden");
        surpriseText.innerHTML =
            "Aku mungkin tidak selalu sempurna, tetapi aku akan selalu berusaha membuatmu bahagia. ilooooveeeeee youuuuu cantikkkkk, sayaanggggkuuuuuuuuuu! ❤️";
    }

    createHearts();
}


// ===================================
// ANIMASI HATI
// ===================================

function createHearts() {
    const emojis = ["❤️", "💕", "💗", "💖", "💘"];

    for (let i = 0; i < 25; i++) {
        const heart = document.createElement("div");

        heart.className = "floating-heart";
        heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (3 + Math.random() * 3) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }
}


// ===================================
// HITUNG MUNDUR ULANG TAHUN
// ===================================

function updateBirthdayCountdown() {
    const now = new Date();

    let nextBirthday = new Date(
        now.getFullYear(),
        birthdayMonth,
        birthdayDay,
        0, 0, 0
    );

    const endOfBirthday = new Date(
        now.getFullYear(),
        birthdayMonth,
        birthdayDay,
        23, 59, 59
    );

    const isTodayBirthday = now >= nextBirthday && now <= endOfBirthday;

    if (now > endOfBirthday) {
        nextBirthday = new Date(
            now.getFullYear() + 1,
            birthdayMonth,
            birthdayDay,
            0, 0, 0
        );
    }

    const countdown = document.getElementById("countdown");
    const daysTogether = document.getElementById("daysTogether");
    const birthdayBanner = document.getElementById("birthdayBanner");

    if (countdown) {
        if (isTodayBirthday) {
            countdown.innerHTML = "HARI INI! 🎉";
        } else {
            const difference = Math.max(0, nextBirthday - now);
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / (1000 * 60)) % 60);
            const seconds = Math.floor((difference / 1000) % 60);

            countdown.innerHTML = `${days}h ${hours}j ${minutes}m ${seconds}d`;
        }
    }

    if (daysTogether) {
        if (startYear !== null) {
            const startDate = new Date(startYear, birthdayMonth, birthdayDay);
            const totalDays = Math.max(
                0,
                Math.floor((now - startDate) / (1000 * 60 * 60 * 24))
            );
            daysTogether.innerHTML = totalDays;
        } else {
            daysTogether.innerHTML = isTodayBirthday ? "🎂" : "❤️";
        }
    }

    if (birthdayBanner && isTodayBirthday) {
        birthdayBanner.innerHTML = "HAPPY BIRTHDAY SAYANG! SELAMAT BERTAMBAH USIA! 🎂💗";
    }
}

updateBirthdayCountdown();
setInterval(updateBirthdayCountdown, 1000);


// ===================================
// MEMBUKA & MENUTUP FOTO GALERI
// ===================================

function openPhoto(index) {
    const viewer = document.getElementById("photoViewer");
    const largePhoto = document.getElementById("largePhoto");
    const viewerTitle = document.getElementById("viewerTitle");
    const viewerDate = document.getElementById("viewerDate");
    const viewerStory = document.getElementById("viewerStory");

    const item = photoMemories[index];
    if (!item || !viewer || !largePhoto) return;

    largePhoto.src = item.src;
    largePhoto.alt = item.title;

    if (viewerTitle) viewerTitle.textContent = item.title;
    if (viewerDate) viewerDate.textContent = item.date;
    if (viewerStory) viewerStory.textContent = item.story;

    viewer.classList.remove("hidden");
}

function closePhoto() {
    const viewer = document.getElementById("photoViewer");
    const largePhoto = document.getElementById("largePhoto");

    if (viewer && largePhoto) {
        viewer.classList.add("hidden");
        largePhoto.src = "";
    }
}