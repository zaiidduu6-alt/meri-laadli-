const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

const envelope = document.getElementById("envelope");
const unlockBtn = document.getElementById("unlockBtn");

const passwordInput = document.getElementById("password");
const error = document.getElementById("error");

const mainPhoto = document.getElementById("mainPhoto");
const song = document.getElementById("song");
const typing = document.getElementById("typing");

// PAGE 1 → PAGE 2
envelope.addEventListener("click", () => {
    page1.classList.remove("active");
    page2.classList.add("active");
});

// PASSWORD CHECK
unlockBtn.addEventListener("click", async () => {

    const password = passwordInput.value.trim().toLowerCase();

    if (password === "meri laadli") {

        page2.classList.remove("active");
        page3.classList.add("active");

        // 🔥 MOBILE SAFE SONG PLAY
        try {
            song.currentTime = 0;
            await song.play();
        } catch (err) {
            console.log("Audio blocked:", err);
        }

        // PHOTO ANIMATION
        setTimeout(() => {
            mainPhoto.style.opacity = "1";
            mainPhoto.style.transform = "scale(1) rotate(0deg)";
        }, 200);

        // TYPING EFFECT
        setTimeout(() => {
            typeMessage();
        }, 1500);

    } else {
        error.innerHTML = "❌ Wrong Password";
    }

});

// FULL MESSAGE (your original)
const message = `𝙼𝚎𝚛𝚒 𝚣𝚒𝚗𝚍𝚊𝚐𝚒, 𝚖𝚎𝚛𝚒 𝚍𝚞𝚗𝚒𝚢𝚊, 𝚖𝚎𝚛𝚒 𝚕𝚒𝚏𝚎, 𝚖𝚎𝚛𝚒 𝚋𝚒𝚠𝚒, 𝚖𝚎𝚛𝚒 𝚋𝚎𝚐𝚞𝚖, 𝚖𝚎𝚛𝚒 𝙼𝚞𝚜𝚔𝚞𝚞𝚞, 𝚖𝚎𝚛𝚒 𝚕𝚊𝚊𝚍𝚕𝚒 💗😚

𝙼𝚢 𝙴𝚟𝚎𝚛𝚢𝚝𝚑𝚒𝚗𝚐 𝚒𝚜 𝙼𝚢 𝙼𝚞𝚜𝚔𝚊𝚊𝚗𝚗 💞💓

𝙼𝚢 𝙶𝚒𝚛𝚕, 𝙼𝚢 𝙹𝚊𝚗𝚞𝚞𝚞, 𝙼𝚢 𝙱𝚊𝚋𝚢𝚢𝚢..!!!

𝚈𝚘𝚞'𝚛𝚎 𝙼𝚢 𝙴𝚟𝚎𝚛𝚢𝚝𝚑𝚒𝚗𝚐 🧿♾️

𝙼𝚢𝚢𝚢 𝙶𝚒𝚛𝚕..!! 𝙼𝚢 𝚆𝚒𝚏𝚎𝚢𝚢𝚢..!! 𝙼𝚢 𝙱𝚊𝚋𝚢𝚢𝚢𝚢𝚢𝚢𝚢𝚢𝚢..!! 𝙼𝚢 𝙹𝚊𝚊𝚗𝚞𝚞𝚞𝚞𝚞..!! 💗🙈

𝙻𝚘𝚟𝚎𝚎𝚎𝚎𝚎 𝚈𝚘𝚞𝚞𝚞𝚑𝚑𝚑, 𝙻𝚘𝚟𝚎𝚎𝚎 𝚈𝚘𝚞𝚞𝚞𝚑𝚑𝚑 𝚂𝚘𝚘 𝚂𝚘𝚘 𝙼𝚞𝚌𝚑𝚑𝚑 𝙼𝚎𝚛𝚒 𝙼𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗..!! 😭💗🌷

𝙼𝚎𝚛𝚒 𝚍𝚞𝚗𝚒𝚢𝚊, 𝚖𝚎𝚛𝚊 𝚜𝚞𝚔𝚘𝚘𝚗, 𝚖𝚎𝚛𝚊 𝚜𝚊𝚋 𝚔𝚞𝚌𝚑𝚑𝚑… 😚

𝙼𝚢 𝙷𝚘𝚖𝚎, 𝙼𝚢 𝙼𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗 🏡🧿

𝚃𝚞𝚓𝚑 𝙼𝚎𝚒𝚗 𝚁𝚊𝚋 𝙳𝚒𝚔𝚑𝚝𝚊 𝙷𝚊𝚒, 𝙼𝚞𝚜𝚔𝚊𝚊𝚗𝚗 💗🙈

𝙰𝚖𝚒 𝚝𝚘𝚖𝚊𝚔𝚎 𝚋𝚑𝚊𝚕𝚘 𝚋𝚊𝚜𝚑𝚒, 𝙼𝚞𝚜𝚔𝚊𝚊𝚗 🌷🤍

𝙵𝚘𝚛𝚎𝚟𝚎𝚛 𝚊𝚗𝚍 𝙴𝚟𝚎𝚛 𝚊𝚗𝚍 𝙴𝚟𝚎𝚛 🧿♾️

𝙼𝚎𝚛𝚒 𝙻𝚊𝚊𝚍𝚕𝚒 𝙼𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗𝚗𝚗 💗😚`;

function typeMessage() {
    let i = 0;
    typing.innerHTML = ""; // reset before typing

    const interval = setInterval(() => {
        typing.innerHTML += message.charAt(i);
        i++;

        if (i >= message.length) {
            clearInterval(interval);
        }
    }, 100);
}