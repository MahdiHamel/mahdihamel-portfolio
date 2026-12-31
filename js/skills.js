const skillsData = {

    fa: [
        {
            title: "Backend Development",
            subtitle: "توسعه سمت سرور",
            icon: "⌘",
            level: "حرفه‌ای",
            progress: 90,
            technologies: [
                ".NET",
                "C#",
                "ASP.NET Core",
                "Entity Framework Core",
                "REST API",
                "SignalR"
            ]
        },

        {
            title: "Frontend Development",
            subtitle: "توسعه رابط کاربری",
            icon: "◫",
            level: "حرفه‌ای",
            progress: 80,
            technologies: [
                "HTML",
                "CSS",
                "JavaScript",
                "TypeScript",
                "Bootstrap",
                "Tailwind CSS",
                "React",
                "Vue",
                "Angular"
            ]
        },

        {
            title: "Mobile Development",
            subtitle: "توسعه اپلیکیشن موبایل",
            icon: "▱",
            level: "در حال توسعه",
            progress: 40,
            technologies: [
                ".NET MAUI"
            ]
        },

        {
            title: "Database Engineering",
            subtitle: "مهندسی پایگاه داده",
            icon: "◉",
            level: "متخصص",
            progress: 95,
            technologies: [
                "PostgreSQL",
                "SQL Server",
                "MySQL",
                "MongoDB",
                "Redis"
            ]
        },

        {
            title: "DevOps & Infrastructure",
            subtitle: "زیرساخت و عملیات",
            icon: "⬡",
            level: "حرفه‌ای",
            progress: 80,
            technologies: [
                "Docker",
                "Docker Compose",
                "Linux / Ubuntu",
                "Nginx",
                "Networking",
                "VPS",
                "GitHub Actions",
                "CI/CD",
                "SSL",
                "Reverse Proxy"
            ]
        },

        {
            title: "Architecture & Engineering",
            subtitle: "معماری و مهندسی نرم‌افزار",
            icon: "◇",
            level: "حرفه‌ای",
            progress: 75,
            technologies: [
                "SOLID",
                "Clean Architecture",
                "DDD",
                "Microservices",
                "System Design",
                "Design Patterns"
            ]
        }
    ],

    en: [
        {
            title: "Backend Development",
            subtitle: "Server-side engineering",
            icon: "⌘",
            level: "Professional",
            progress: 90,
            technologies: [
                ".NET",
                "C#",
                "ASP.NET Core",
                "Entity Framework Core",
                "REST API",
                "SignalR"
            ]
        },

        {
            title: "Frontend Development",
            subtitle: "User interface engineering",
            icon: "◫",
            level: "Professional",
            progress: 80,
            technologies: [
                "HTML",
                "CSS",
                "JavaScript",
                "TypeScript",
                "Bootstrap",
                "Tailwind CSS",
                "React",
                "Vue",
                "Angular"
            ]
        },

        {
            title: "Mobile Development",
            subtitle: "Mobile application development",
            icon: "▱",
            level: "Developing",
            progress: 40,
            technologies: [
                ".NET MAUI"
            ]
        },

        {
            title: "Database Engineering",
            subtitle: "Database management and engineering",
            icon: "◉",
            level: "Expert",
            progress: 95,
            technologies: [
                "PostgreSQL",
                "SQL Server",
                "MySQL",
                "MongoDB",
                "Redis"
            ]
        },

        {
            title: "DevOps & Infrastructure",
            subtitle: "Infrastructure and operations",
            icon: "⬡",
            level: "Professional",
            progress: 80,
            technologies: [
                "Docker",
                "Docker Compose",
                "Linux / Ubuntu",
                "Nginx",
                "Networking",
                "VPS",
                "GitHub Actions",
                "CI/CD",
                "SSL",
                "Reverse Proxy"
            ]
        },

        {
            title: "Architecture & Engineering",
            subtitle: "Software architecture and engineering",
            icon: "◇",
            level: "Professional",
            progress: 75,
            technologies: [
                "SOLID",
                "Clean Architecture",
                "DDD",
                "Microservices",
                "System Design",
                "Design Patterns"
            ]
        }
    ]

};


function renderSkills() {

    const container = document.getElementById("skillsDashboard");

    if (!container) return;

    const lang = document.documentElement.lang === "en"
        ? "en"
        : "fa";

    container.innerHTML = skillsData[lang].map(skill => `

        <article class="skill-category reveal">

            <div class="skill-category-header">

                <div class="skill-category-title">

                    <div class="skill-category-icon">
                        ${skill.icon}
                    </div>

                    <div>
                        <h3>${skill.title}</h3>
                        <small>${skill.subtitle}</small>
                    </div>

                </div>

                <span class="skill-level">
                    ${skill.level}
                </span>

            </div>

            <div class="skill-progress">
                <span style="--progress:${skill.progress}%"></span>
            </div>

            <div class="skill-tags">

                ${skill.technologies.map(tech => `
                    <span class="skill-tag">
                        <i></i>
                        ${tech}
                    </span>
                `).join("")}

            </div>

        </article>

    `).join("");

    container.querySelectorAll(".skill-category").forEach(card => {
        skillObserver.observe(card);
    });
}


const skillObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            skillObserver.unobserve(entry.target);
        }

    });

}, { threshold: 0.1 });


renderSkills();


// هماهنگی با سیستم تغییر زبان سایت
const languageObserver = new MutationObserver(() => {
    renderSkills();
});

languageObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
});