const humBtn = document.getElementById("humBtn");

humBtn.addEventListener("click", () => {
    document.getElementById("humStatus").innerHTML =
        "🎤 Listening... (Demo Mode)";
});

document.getElementById("blendBtn")
.addEventListener("click", () => {

    document.getElementById("blendResult").innerHTML =
        "🎶 AI Blend Created Successfully!";
});

function sendMessage(){

    const input =
        document.getElementById("messageInput");

    if(input.value.trim() === "")
        return;

    const msg =
        document.createElement("p");

    msg.textContent =
        "🎵 " + input.value;

    document
        .getElementById("messages")
        .appendChild(msg);

    input.value = "";
}

function uploadMusic(){

    const file =
        document.getElementById("musicFile").files[0];

    if(!file){
        alert("Select a song first.");
        return;
    }

    document.getElementById("uploadStatus")
        .innerHTML =
        "✅ " + file.name + " uploaded successfully! (Demo)";
}