let localStream;
const localVideo = document.getElementById("localVideo");

// Start Camera
async function startCall() {
    try {
        localStream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });
        localVideo.srcObject = localStream;
    } catch (err) {
        alert("Camera/Microphone access denied");
    }
}

// Screen Share
async function shareScreen() {
    try {
        const screenStream = await navigator.mediaDevices.getDisplayMedia({
            video: true
        });
        localVideo.srcObject = screenStream;
    } catch (err) {
        alert("Screen sharing denied");
    }
}

// Whiteboard
const canvas = document.getElementById("whiteboard");
const ctx = canvas.getContext("2d");
canvas.width = 600;
canvas.height = 400;

let drawing = false;

canvas.addEventListener("mousedown", () => drawing = true);
canvas.addEventListener("mouseup", () => drawing = false);
canvas.addEventListener("mousemove", draw);

function draw(e) {
    if (!drawing) return;
    ctx.fillStyle = "black";
    ctx.fillRect(e.offsetX, e.offsetY, 3, 3);
}

function clearBoard() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function toggleWhiteboard() {
    document.getElementById("whiteboard-container").classList.toggle("hidden");
}

// File Sharing (Local Example)
function sendFile() {
    const fileInput = document.getElementById("fileInput");
    const file = fileInput.files[0];

    if (!file) {
        alert("Select a file first");
        return;
    }

    document.getElementById("fileStatus").innerText =
        "File ready to send: " + file.name;

    // Example encryption
    encryptFileName(file.name);
}

// Simple Encryption Example
function encryptFileName(name) {
    const encoded = btoa(name); // Base64 encode
    console.log("Encrypted filename:", encoded);
}
