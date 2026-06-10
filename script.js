
/* =========================
   PLAYER DATABASE
========================= */

const players = {

    "Goodddrraim": {
        role: "Gen Rusher",
        hours: 29,
        Killer: "Chucky",
        Survivor: "Meg Thomas"
    },

    "Broll1010": {
        role: "Support",
        hours: "N/A",
        Killer: "N/A",
        Survivor: "N/A"
    },

    "Cincyitguy": {
        role: "Looper",
        hours: "N/A",
        Killer: "N/A",
        Survivor: "N/A"
    },

    "SB ACE134427": {
        role: "Strategist",
        hours: "N/A",
        Killer: "N/A",
        Survivor: "N/A"
    },

    "Gnomes8651": {
        role: "Leader",
        hours: "56",
        Killer: "Xenomorph",
        Survivor: "Steve Harrington"
    }
};


/* =========================
   PAGE NAVIGATION
========================= */

function showPlayer(name){

    const home = document.getElementById("home");
    const join = document.getElementById("join");
    const page = document.getElementById("player-page");

    home.classList.add("hidden");
    join.classList.add("hidden");
    page.classList.remove("hidden");

    const player = players[name];

    if (!player) return;

    document.getElementById("player-name").innerText = name;

    document.getElementById("player-stats").innerHTML = `
        <h3>${player.role}</h3>
        <p><strong>Hours:</strong> ${player.hours}</p>
        <p><strong>Killer Main:</strong> ${player.Killer}</p>
        <p><strong>Survivor Main:</strong> ${player.Survivor}</p>
    `;
}

function goBack(){

    document.getElementById("player-page").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");
    document.getElementById("join").classList.remove("hidden");
}


/* =========================
   FORM HANDLING (GOOGLE SHEETS)
========================= */

const form = document.querySelector("form");

if(form){

    form.addEventListener("submit", async function(e){
        e.preventDefault();

        const username = form.querySelector("input").value;
        const message = form.querySelector("textarea").value;

        try {
            await fetch("https://script.google.com/macros/s/AKfycbzFgN2GHAGObhSfQ6-iQhw-E_e7lA27j_523YP2HjAIndymXPJ4vT368HB2fbDTo1PwqQ/exec", {
                method: "POST",
                body: JSON.stringify({
                    username: username,
                    message: message
                })
            });

            // SUCCESS MESSAGE (ON PAGE)
            const successMsg = document.createElement("p");
            successMsg.innerText = "Successfully Sent Into The Fog ✔";
            successMsg.style.color = "#00ff88";
            successMsg.style.marginTop = "15px";
            successMsg.style.fontSize = "18px";
            successMsg.style.textShadow = "0 0 10px #00ff88";

            form.appendChild(successMsg);

            form.reset();

            // remove message after a few seconds
            setTimeout(() => {
                successMsg.remove();
            }, 4000);

        } catch (err) {
            console.error(err);
            alert("Failed to send application.");
        }
    });
}