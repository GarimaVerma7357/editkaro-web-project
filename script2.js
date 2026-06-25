const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbw6PEXK-2BHsEgRLkVroWNiULYsfykP7D6soG47I-nrinaTIXD7yIXb_taN_37_wtI/exec"
// FILTER BUTTONS
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );
        button.classList.add("active");
        const filter = button.getAttribute("data-filter");
        cards.forEach(card => {
            if (
                filter === "all" ||
                card.classList.contains(filter)
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// SEARCH FUNCTIONALITY
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    cards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        if (
            title.includes(value)
        ) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

// MODAL POPUP
const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close");
const viewButtons = document.querySelectorAll(".view-btn");

const modalText = document.querySelector(".modal-content p");

viewButtons.forEach(button => {
    button.addEventListener("click", () => {
        modal.style.display = "flex";

        modalText.textContent =
            button.dataset.project;
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// ANIMATED COUNTERS
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
    const updateCounter = () => {
        const target = + counter.getAttribute("data-target");
        const current = +counter.innerText;
        const increment =
            target / 100;
        if (current < target) {
            counter.innerText = Math.ceil(current + increment);

            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target;
        }
    };
    updateCounter();
});



const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const data = {
            type: "contact",
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            message: document.getElementById("message").value
        };
        try {
            await fetch(WEB_APP_URL, {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            alert("Message Sent Successfully!");
            contactForm.reset();

        } catch (error) {
            alert("Something went wrong.");
        }
    });
}
// SUBSCRIBE FORM

const subscribeForm = document.getElementById("subscribeForm");

if (subscribeForm) {
    subscribeForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const data = {
            type: "subscribe",
            email: document.getElementById("subscriberEmail").value
        };

        try {
            const response = await fetch(WEB_APP_URL, {
                method: "POST",
                body: JSON.stringify(data),
                mode: "no-cors"
            });

            subscribeForm.reset();
            alert("Subscribed Successfully!");

        } catch (error) {
            alert("Something went wrong.");
            console.error(error);
        }
    });
    
}
