function getWeather() {
    const city = document.getElementById("cityInput").value;
    fetch("/weather", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ city: city })
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            document.getElementById("weatherResult").innerText = "Error: " + data.error;
        } else {
            document.getElementById("weatherResult").innerText = 
                `City: ${data.city}\nTemperature: ${data.temperature}°C\nCondition: ${data.description}`;
        }
    });
}

function sendMessage() {
    const input = document.getElementById("chatInput");
    const message = input.value.trim();
    if (message === "") return;

    const chatBox = document.getElementById("chatBox");
    chatBox.innerHTML += `<div><strong>You:</strong> ${message}</div>`;
    input.value = "";

    fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: message })
    })
    .then(res => res.json())
    .then(data => {
        if (data.reply) {
            chatBox.innerHTML += `<div><strong>Bot:</strong> ${data.reply}</div>`;
        } else {
            chatBox.innerHTML += `<div><strong>Error:</strong> ${data.error}</div>`;
        }
        chatBox.scrollTop = chatBox.scrollHeight;
    });
}
