
const scriptURL = "https://script.google.com/macros/s/AKfycbzmwv6PIvarg-TKGABXAvfD55wq2QVRsQ8XQBM1edqjC3aSlFl43GUDd9sh1YRZH2eZ/exec";
let yesSize = 1;
let noClicks = 0;

function sayNo() {
    noClicks++;

    yesSize += 0.3;

    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");

    yesBtn.style.transform = `scale(${yesSize})`;

    const messages = [
        "lah batet🥺",
        "sure ka? ☹️",
        "ayaw talaga? 😞💔",
        "iiyak ako",
        "mamamatay ako",
        "sge na please😭",
        "hindi talaga? 😭"
    ];

    noBtn.innerText =
        messages[Math.min(noClicks - 1, messages.length - 1)];
}

function sayYes() {

    // Send YES response to Google Sheets
    fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        headers: {
            "Content-Type": "text/plain"
        },
        body: "YES"
    });

    // Show the success message
    document.getElementById("container").innerHTML = `
        <div class="heart">💗</div>

        <h1>AHHH!! I LOVE U MAHAL🥹🥹</h1>

        <p>
           I know we're far from each other, and I still wish I could do these things personally. lam mo naman na mas gusto kitang ligawan personally,
           and I still mean that. Liligawan ulit kita pag nagkita na tayo, promise🥹. sa ngayon, I'll just make the most out of what we have. Hopefully, soon, I can finally do all these things in person. But for now,
           I just want to make you happy and remind you how special you are to me mahal. 🥹🥹❤️
        </p>

        <h2>It's you. Always you. 🌹</h2>
    `;
}
