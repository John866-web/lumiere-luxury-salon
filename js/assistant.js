
/* =====================================
   LUMIÈRE - BEAUTY ASSISTANT
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // CREATE ASSISTANT BUTTON

    const assistantButton = document.createElement("button");

    assistantButton.className = "assistant-button";
    assistantButton.innerHTML = "✦";
    assistantButton.setAttribute("aria-label", "Open Beauty Assistant");

    document.body.appendChild(assistantButton);


    // CREATE CHAT WINDOW

    const chatWindow = document.createElement("div");

    chatWindow.className = "assistant-window";

    chatWindow.innerHTML = `
        <div class="assistant-header">
            <div>
                <h3>LUMIÈRE Assistant</h3>
                <span>Beauty guidance, made simple</span>
            </div>

            <button class="assistant-close" aria-label="Close assistant">
                ×
            </button>
        </div>

        <div class="assistant-messages">
            <div class="assistant-message bot-message">
                Hello! Welcome to LUMIÈRE Beauty Studio.
                How can I help you today?
            </div>
        </div>

        <div class="assistant-quick-actions">
            <button data-question="What services do you offer?">Services</button>
            <button data-question="What are your prices?">Pricing</button>
            <button data-question="How can I book an appointment?">Booking</button>
        </div>

        <form class="assistant-form">
            <input
                type="text"
                class="assistant-input"
                placeholder="Ask something..."
                aria-label="Ask the beauty assistant"
                required
            >

            <button type="submit">➤</button>
        </form>
    `;

    document.body.appendChild(chatWindow);


    // OPEN AND CLOSE ASSISTANT

    const closeButton = chatWindow.querySelector(".assistant-close");

    assistantButton.addEventListener("click", () => {
        chatWindow.classList.toggle("assistant-open");
    });

    closeButton.addEventListener("click", () => {
        chatWindow.classList.remove("assistant-open");
    });


    // MESSAGE ELEMENTS

    const messages = chatWindow.querySelector(".assistant-messages");
    const input = chatWindow.querySelector(".assistant-input");
    const form = chatWindow.querySelector(".assistant-form");


    // ADD MESSAGE TO CHAT

    function addMessage(message, type) {

        const messageElement = document.createElement("div");

        messageElement.className = `assistant-message ${type}-message`;

        messageElement.textContent = message;

        messages.appendChild(messageElement);

        messages.scrollTop = messages.scrollHeight;

    }


    // PREDEFINED ANSWERS

    function getAnswer(question) {

        const text = question.toLowerCase();

        if (
            text.includes("service") ||
            text.includes("hair") ||
            text.includes("facial") ||
            text.includes("makeup")
        ) {

            return "We offer hair styling, hair colouring, facials, skincare, makeup and beauty services. Visit our Services page to explore more.";

        }

        if (
            text.includes("price") ||
            text.includes("cost") ||
            text.includes("rate")
        ) {

            return "Our featured services start from ₹799 for hair services, ₹999 for skin rituals and ₹1,499 for beauty services. Final prices may vary by treatment.";

        }

        if (
            text.includes("book") ||
            text.includes("appointment") ||
            text.includes("reserve")
        ) {

            return "You can book an appointment through our Booking page. Choose your preferred service and submit the appointment request.";

        }

        if (
            text.includes("location") ||
            text.includes("address") ||
            text.includes("where")
        ) {

            return "Please visit our Contact page for salon location and contact details.";

        }

        if (
            text.includes("time") ||
            text.includes("hours") ||
            text.includes("open")
        ) {

            return "Please check our Contact page for the salon's working hours.";

        }

        if (
            text.includes("thank")
        ) {

            return "You're welcome! Thank you for choosing LUMIÈRE.";

        }

        if (
            text.includes("hello") ||
            text.includes("hi") ||
            text.includes("hey")
        ) {

            return "Hello! Welcome to LUMIÈRE. Ask me about our services, prices or appointments.";

        }

        return "Thank you for your question! Please visit our Services, Booking or Contact page for more information.";

    }


    // HANDLE USER MESSAGE

    function sendMessage(message) {

        const cleanMessage = message.trim();

        if (!cleanMessage) return;

        addMessage(cleanMessage, "user");

        const answer = getAnswer(cleanMessage);

        setTimeout(() => {

            addMessage(answer, "bot");

        }, 400);

    }


    // FORM SUBMISSION

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        sendMessage(input.value);

        input.value = "";

    });


    // QUICK QUESTION BUTTONS

    chatWindow.querySelectorAll("[data-question]").forEach(button => {

        button.addEventListener("click", () => {

            sendMessage(button.dataset.question);

        });

    });


    console.log("LUMIÈRE Beauty Assistant is ready.");

});
