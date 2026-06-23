const projectsData = [
    {
        name: "EcoTrack",
        description: "A high-performance carbon footprint awareness platform featuring live footprint calculations, real-world impact translations, and personalized reduction strategies.",
        tech: "JavaScript",
        link: "https://github.com/SAGEOFCODING/EcoTrack"
    },
    {
        name: "Eventlytics",
        description: "An AI-powered event management and analytics platform that helps organizers streamline event planning, track engagement, and gain actionable insights.",
        tech: "JavaScript",
        link: "https://github.com/SAGEOFCODING/Eventlytics_"
    },
    {
        name: "Side-View",
        description: "Real-time P2P video conferencing built with WebRTC, Next.js, and Socket.io. Self-hosted on DigitalOcean with Coturn TURN server, Docker, and CI/CD.",
        tech: "TypeScript / Next.js",
        link: "https://github.com/SAGEOFCODING/Side-View"
    },
    {
        name: "soulfit",
        description: "A personalized health & wellness web app built with React. Features bio-assessment, RFM body composition, custom exercises, and meal plans.",
        tech: "JavaScript / React",
        link: "https://github.com/SAGEOFCODING/soulfit"
    },
    {
        name: "IT Stock Analysis",
        description: "Data analysis project examining TCS, Infosys, and Wipro stock performance using Python, Pandas, and data visualization.",
        tech: "Jupyter Notebook / Python",
        link: "https://github.com/SAGEOFCODING/Indian-IT-Stock-Price-Analysis-using-data-science"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    // Populate projects
    const projectsContainer = document.getElementById("projects-container");
    projectsData.forEach(p => {
        const card = document.createElement("a");
        card.href = p.link;
        card.target = "_blank";
        card.className = "project-card";
        card.style.textDecoration = "none";
        card.style.color = "inherit";

        card.innerHTML = `
            <h3>${p.name}</h3>
            <div class="desc">${p.description}</div>
            <div class="tech">[ ${p.tech} ]</div>
        `;
        projectsContainer.appendChild(card);
    });

    // Typing effect logic
    const headerTypingElement = document.querySelector(".terminal-header .typing-text");
    const cursor = document.querySelector(".terminal-header .cursor");
    const banner = document.getElementById("banner");
    const nav = document.getElementById("navigation");
    const activePrompt = document.getElementById("active-prompt");
    const interactiveText = document.getElementById("interactive-text");
    const interactiveCursor = document.querySelector(".active-cursor");

    const textToType = headerTypingElement.getAttribute("data-text");
    let i = 0;

    function typeChar() {
        if (i < textToType.length) {
            headerTypingElement.textContent += textToType.charAt(i);
            i++;
            setTimeout(typeChar, Math.random() * 50 + 50); // Random delay between 50-100ms
        } else {
            // Typing finished
            cursor.classList.add("hidden");
            setTimeout(showBanner, 500);
        }
    }

    function showBanner() {
        banner.classList.remove("hidden-section");
        setTimeout(showNav, 1000);
    }

    function showNav() {
        nav.classList.remove("hidden-section");
        setTimeout(() => {
            activePrompt.classList.remove("hidden-section");
            setupLinks();
        }, 800);
    }

    // Start initial sequence
    setTimeout(typeChar, 1000);

    // Navigation links typing logic
    function setupLinks() {
        const links = document.querySelectorAll(".nav-links a");
        let isTyping = false;

        links.forEach(link => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                if (isTyping) return;

                const targetId = link.getAttribute("href").substring(1);
                const cmd = link.getAttribute("data-cmd");
                const targetSection = document.getElementById(targetId);

                if (!targetSection.classList.contains("hidden-section")) {
                    // Already visible, just scroll
                    targetSection.scrollIntoView({ behavior: "smooth" });
                    return;
                }

                // Type out command
                isTyping = true;
                interactiveText.textContent = "";
                let cmdIndex = 0;

                function typeCmd() {
                    if (cmdIndex < cmd.length) {
                        interactiveText.textContent += cmd.charAt(cmdIndex);
                        cmdIndex++;
                        setTimeout(typeCmd, Math.random() * 30 + 30);
                    } else {
                        // Finish typing command
                        setTimeout(() => {
                            targetSection.classList.remove("hidden-section");
                            targetSection.scrollIntoView({ behavior: "smooth" });
                            interactiveText.textContent = "";
                            isTyping = false;
                        }, 400);
                    }
                }
                typeCmd();
            });
        });
    }
});
