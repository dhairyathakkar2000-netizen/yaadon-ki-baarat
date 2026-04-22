let index = 0;

// captions (you can expand)
let captions = [
    "Chalo Thodi Yaadien Taza Kare🥹",
    "Our Metro Days ✨",
    "Our Metro Masti ✨",
    "Snaps Sharing 🤭",
    "Snaps Sharing 🤭",
    "Metro Asthetics🥰",
    "Our Rickshaw Rides 🥰",
    "Our Ghibli Art 🫣",
    "Snap Spamming😂",
    "Snap Spamming🫣",
    "Some more Asthetics😎",
    "Some more Asthetics😎",
    "Cutu mera bacha🤭",
    "Our Mini Dates 🥳",
    "Our Mini Dates 🥹",
    "Our Movie Dates 🥰",
    "Our Valentine's Day🫂",
    "Our Valentine's Day😘",
    "Our Fav Navratri 🥺",
    "Our Fav Navratri ❤️",
    "Our Fav Navratri 🥰",
    "Our Fav Navratri 🫂",
    "Our Fav Navratri ❤️",
    "Just Stay with me Forever 🧿",
];

function startJourney() {
    let welcome = document.getElementById("welcome");
    let gallery = document.getElementById("gallery");
    let music = document.getElementById("bg-music");

    welcome.style.display = "none";
    gallery.classList.remove("hidden");

    startSlideshow();

    // play music
    music.play().catch(() => {});
}

function startSlideshow() {
    let img = document.getElementById("slideshow");
    let caption = document.getElementById("caption");

    caption.innerText = captions[0] || "";

    setInterval(() => {
        index = (index + 1) % images.length;

        img.src = images[index];
        caption.innerText = captions[index] || "";

    }, 2000);
}