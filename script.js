// document.querySelectorAll('nav a').forEach(anchor => {
//     anchor.addEventListener('click', function (e) {
//         e.preventDefault();

//         document.querySelector(this.getAttribute('href')).scrollIntoView({
//             behavior: 'smooth'
//         });
//     });
// });

const contactForm = document.querySelector(".contact form");

if (contactForm) {
  //Check if the form exists, to prevent errors if the contact section is removed.
  contactForm.addEventListener("submit", function (e) {
    const nameInput = this.querySelector('input[type="text"]').value;
    const emailInput = this.querySelector('input[type="email"]').value;
    const messageInput = this.querySelector("textarea").value;
    
    const postValue = {
        Email: emailInput,
        Name: nameInput,
        Message: messageInput,
      }
      
    console.log("mess", postValue);

    fetch('https://backend-iota-snowy-68.vercel.app/api/contactFormpost', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(postValue)
    })
    .then(response => response.json())
    .then(result => {
      window.confirm('wow sended !!') 
      console.log('Success:', result);
    })
    

    if (!nameInput.value || !emailInput.value || !messageInput.value) {
      alert("Please fill in all fields.");
      e.preventDefault(); // Prevent form submission
    }
  });
}
const galleryImages = document.querySelectorAll(".image-grid img");

galleryImages.forEach((img) => {
  img.addEventListener("click", function () {
    const lightbox = document.createElement("div");
    lightbox.style.position = "fixed";
    lightbox.style.top = "0";
    lightbox.style.left = "0";
    lightbox.style.width = "100%";
    lightbox.style.height = "100%";
    lightbox.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
    lightbox.style.display = "flex";
    lightbox.style.justifyContent = "center";
    lightbox.style.alignItems = "center";
    lightbox.style.zIndex = "1000";

    const enlargedImage = document.createElement("img");
    enlargedImage.src = this.src;
    enlargedImage.style.maxWidth = "90%";
    enlargedImage.style.maxHeight = "90%";

    lightbox.appendChild(enlargedImage);
    document.body.appendChild(lightbox);

    lightbox.addEventListener("click", function () {
      document.body.removeChild(lightbox);
    });
  });
});

// ... (Existing JavaScript) ...

// Scroll Reveal Animation
function reveal() {
  var reveals = document.querySelectorAll(".reveal");

  for (var i = 0; i < reveals.length; i++) {
    var windowHeight = window.innerHeight;
    var revealTop = reveals[i].getBoundingClientRect().top;
    var revealPoint = 150;

    if (revealTop < windowHeight - revealPoint) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", reveal);

// Add the reveal class to the sections you want to animate.
document.querySelectorAll(".rooms, .gallery, .contact").forEach((el) => {
  el.classList.add("reveal");
});

//add the active class to the css

const karunavatiIcon = document.querySelector(".karunavati-icon");
const chatContainer = document.querySelector(".chat-container");
const chatHistory = document.getElementById("chat-history");
const chatInput = document.getElementById("chat-input");
const sendButton = document.getElementById("send-button");

karunavatiIcon.addEventListener("click", () => {
  chatContainer.classList.toggle("active");
});

sendButton.addEventListener("click", sendMessage);

function sendMessage() {
  const message = chatInput.value;
  if (message.trim() === "") return;

  displayMessage("user", message);
  chatInput.value = "";

  // Send message to your AI API
  fetch("YOUR_AI_API_ENDPOINT", {
    // Replace with your API endpoint
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: message }),
  })
    .then((response) => response.json())
    .then((data) => {
      displayMessage("Karunavati", data.response); // Assuming your API returns { response: "..." }
    })
    .catch((error) => {
      console.error("Error:", error);
      displayMessage("Karunavati", "Sorry, I encountered an error.");
    });
}

function displayMessage(sender, message) {
  const messageDiv = document.createElement("div");
  messageDiv.textContent = `${sender}: ${message}`;
  chatHistory.appendChild(messageDiv);
  chatHistory.scrollTop = chatHistory.scrollHeight; // Scroll to bottom
}

