let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let lis = document.querySelector("#lis");

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = "en-GB";
    window.speechSynthesis.speak(text_speak);
}

function wishme() {
    let hours = new Date().getHours();
    if (hours >= 6 && hours < 12) speak("Good Morning Sir");
    else if (hours >= 12 && hours < 18) speak("Good Afternoon Sir");
    else speak("Good Evening Sir");
}

window.addEventListener("load", () => {
    wishme(); // ✅ Now called on page load
});

let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    let transcript = event.results[event.resultIndex][0].transcript.toLowerCase().trim();
    content.innerText = transcript;
    takeCommand(transcript);
};
function takeCommand(message) {
    btn.style.display = "flex"
    lis.style.display = "none"
    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {
        speak("Hello Sir, how can I help you?");
    }

    // Open YouTube
    else if (message.includes("open youtube")) {
        speak("Opening YouTube");
        window.open("https://www.youtube.com", "_blank");
    }

    // Open Google
    else if (message.includes("open google")) {
        speak("Opening Google");
        window.open("https://www.google.com", "_blank");
    }

    // Open Gmail
    else if (message.includes("open gmail")) {
        speak("Opening Gmail");
        window.open("https://mail.google.com", "_blank");
    }
    else if (message.includes("open chat gpt") || message.includes("open chatgpt")) {
        speak("Opening ChatGPT");
        window.open("https://chat.openai.com", "_blank");
    }
    else if (message.includes("open facebook")) {
        speak("Opening Facebook");
        window.open("https://facebook.com", "_blank");
    }
    else if (message.includes("open instagram")) {
        speak("Opening Instagram");
        window.open("https://instagram.com", "_blank");
    }
    else if (message.includes("open linkedin")) {
        speak("Opening LinkedIn");
        window.open("https://linkedin.com", "_blank");
    }
    else if (message.includes("open github")) {
        speak("Opening GitHub");
        window.open("https://github.com", "_blank");
    }
    else if (message.includes("calculator")) {
        speak("Opening Calculator");
        window.open("calculator://");
        setTimeout(() => {
            window.open("https://www.google.com/search?q=calculator");
        }, 1000);
    }
    else if (message.includes("time")) {
        let time = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
        speak("The time is " + time);
    }
    else if (message.includes("date")) {
        let today = new Date().toLocaleDateString([], {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
        speak("Today is " + today);
    }
    else if (message.includes("day")) {
        let day = new Date().toLocaleDateString([], {
            weekday: "long"
        });
        speak("Today is " + day);
    }
    else if (message.includes("search")) {
        let search = message.replace("search", "");
        speak("Searching " + search);
        window.open(`https://www.google.com/search?q=${search}`);
    }
    else if (message.includes("play")) {
        let song = message.replace("play", "");
        speak("Playing " + song + " on YouTube");
        window.open(`https://www.youtube.com/results?search_query=${song}`);
    }

    // Weather
    else if (message.includes("weather")) {
        speak("Opening weather information");
        window.open("https://www.google.com/search?q=today+weather");
    }

    // Maps
    else if (message.includes("maps")) {
        speak("Opening Google Maps");
        window.open("https://maps.google.com");
    }

    // News
    else if (message.includes("news")) {
        speak("Opening latest news");
        window.open("https://news.google.com");
    }

    // Wikipedia
    else if (message.includes("who is") || message.includes("what is")) {

        speak("Searching Wikipedia");

        window.open(
            `https://en.wikipedia.org/wiki/${message.replace("who is", "").replace("what is", "")}`
        );
    }

    // Default
    else {
        speak("Searching Google");

        window.open(
            `https://www.google.com/search?q=${message.replace(" ", "+")}`,
            "_blank"
        );
    }
}


btn.addEventListener("click", () => {
    recognition.start();
    content.innerText = "Listening...";
    btn.style.display = "none"
    lis.style.display = "block"
});