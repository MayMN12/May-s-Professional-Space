// =========================================================================
// BACKEND DATA TABLES (Modify your records directly inside these arrays!)
// =========================================================================

const profileData = {
    // Array of text titles that swap in the animated live typing loop
    typingRoles: ["May Myat Noe Aung", "a Software Developer", "an ERP enthusiastic"],
    // Put your shared Google Drive path link here
    resumeLink: "https://drive.google.com/file/d/13go7gDoQeq-Q4WwzxR1Rzzwoa_QkK3JA/view?usp=share_link",
    // Welcome block HTML markup string text
    aboutIntro: `
        <p class="lead text-dark">I have a background in Computer System Engineering and a passion for developing technology-driven solutions. I am always eager to learn and take on new challenges. My goal is to build impactful applications while continuously growing as an IT professional.</p>
        <p class="text-muted">I thrive on software engineering, mobile development, APIs, and enterprise systems.</p>
    `,
    // Rows of your static physical metadata cards
    personalDetails: [
        { label: "Birth date", value: "1 February 2003" },
        { label: "Location", value: "Yangon, Myanmar" },
        { label: "Email", value: "myatnoelay122003@gmail.com" },
        { label: "Phone", value: "+95 9267249705" },
        { label: "Freelance", value: "Available for Projects" }
    ]
};

const educationData = [
  { 
    date: "2024 - 2026",
    title: "B.Sc. (Hons) in Computer Systems Science",
    institution: "University of Sunderland (UK)", 
    desc: "Achieved First-Class Honors. Focused heavily on advanced enterprise technologies, systems development, and data-driven solutions. Developed strong expertise in ERP functional workflows, cloud deployments, and business application configuration." 
  },
  { 
    date: "2021 - 2024", 
    title: "HND in Computing (Software Engineering)", 
    institution: "University of Sunderland (UK)", 
    desc: "Awarded First Prize for academic excellence, achieving straight Distinctions across all subjects. Built a rigorous technical foundation in core software development, database design, and systems analysis." 
  },
  { 
    date: "2022 - 2023", 
    title: "Advanced Level (General English)", 
    institution: "The space language academy", 
    desc: "Awarded for demonstrating advanced proficiency in English, including strong skills in reading, writing, listening, and speaking for academic and professional communication." 
  },
];

const experienceData = [
    { date: "2026 - Present", title: "Freelance Solutions Consultant", company: "Self-Employed", desc: "Developing tailor-made business automation layers, managing remote database storage configurations" },
    { date: "Sep 2025 - Jan 2026", title: "Technical Support", company: "Solution Pilot Company Ltd.", desc: "Assisted with domain registration and configuration, participated in project meetings, performed software testing and quality assurance tasks, and provided operational support for ongoing projects." },
    { date: "June 2025 ~ August 2025", title: ".net Mobile App Developer Intern", company: "Ovaspace Company Ltd.", desc: "end-to-end development of a JOB Mobile App by delivering user-friendly features, integratingAPIs, ensuring code quality through MVVM architecture and collaborative development practices" },
    { date: "May 2024 ~ July 2024", title: "Web Developer Internship", company: "Global Advanced Operations (Gao) Tek Inc.", desc: "Collaborated with diverse team of international professionals, working fluently in English. Promoted to Squad Leader, managing a team of approximately 200 interns for 1 month. Gained hands-on experience in WordPress" }
] ;

const skillsData = [
    {
        name: "ERP & Business Applications",
        level: 60,
        desc: [
            "Dynamics 365 Business Central",
            "AL Extension Development",
            "Power Platform",
            "Power Automate",
            "Business Process Automation",
            "ERP Customization"
        ]
    },
    {
        name: "Database Architecture & Management",
        level: 85,
        desc: [
            "Database Design & Normalization",
            "MySQL & Oracle SQL",
            "MongoDB Collections",
            "Complex SQL Queries & Joins",
            "Data Modeling"
        ]
    },
    {
        name: "Full-Stack Web Development",
        level: 85,
        desc: [
            "HTML5, CSS3 & JavaScript",
            "Bootstrap Framework",
            "PHP Backend Development",
            "WordPress CMS",
            "REST API Integration"
        ]
    },
    {
        name: "Backend & Software Engineering",
        level: 80,
        desc: [
            "C# & ASP.NET Core",
            "Java & Kotlin Development",
            "Python Programming",
            "Object-Oriented Programming",
            "Software Design Principles"
        ]
    },
    {
        name: "Business Intelligence & Reporting",
        level: 80,
        desc: [
            "Power BI Dashboards",
            "SSRS Report Development",
            "AL & RDLC Reports",
            "Data Visualization",
            "Business Analytics"
        ]
    },
    {
        name: "Cloud, DevOps & Collaboration",
        level: 65,
        desc: [
            "Docker Containerization",
            "Git & GitHub",
            "Postman API Testing",
            "AWS Fundamentals",
            "Microsoft 365",
            "CI/CD Concepts"
    ]
}
];
// const skillsData = [
//     // ERP & Business Systems
//     { name: "Microsoft Dynamics 365 Business Central (AL)", level: 90 },
//     { name: "Microsoft Power Apps", level: 85 },
//     { name: "Power BI", level: 85 },
//     { name: "SSRS (SQL Server Reporting Services)", level: 75 },

//     // Database Systems
//     { name: "MySQL", level: 85 },
//     { name: "Oracle SQL", level: 85 },
//     { name: "MongoDB", level: 80 },

//     // Programming & Web
//     { name: "C#", level: 80 },
//     { name: "Java", level: 80 },
//     { name: "JavaScript", level: 80 },
//     { name: "Kotlin", level: 80 },
//     { name: "HTML5 & CSS3", level: 85 },
//     { name: "WordPress", level: 80 },
//     { name: "Python", level: 75 },
//     { name: "PHP", level: 75 },

//     // Cloud & Dev Tools
//     { name: "AWS Cloud Fundamentals", level: 75 },
//     { name: "Git", level: 80 },
//     { name: "Postman", level: 80 },
//     { name: "Microsoft 365", level: 85 }
// ];

const languagesData = [
    { name: "English Proficiency", level: 85 },
    { name: "Native Burmese", level: 100 },
    { name: "Korean", level: 30 },
    { name: "Japanese", level: 20 }
];

const awardsData = [
    { date: "March 2024", title: "First Prize in HND", institution: "Gusto College", desc: "With Distinction in all 16 subjects" }
];

const activitiesData = [
    { date: "2026 - Present", title: "", institution: "Dev Group Collective", desc: "Routinely checking platform logic flaws, improving documentation standards, and hosting system tutorials for students." }
];

const projectsdata = [
{
    title: "Buy List Management App",
    image: "images/buy-list-app.png",
    description: "A native Android shopping list application featuring cloud synchronization, secure authentication, image storage, and interactive user experiences.",

    github: "https://github.com/MayMN12/Buy-List-App",

    technologies: [
        "Kotlin",
        "Firebase Auth",
        "Firestore",
        "Firebase Storage"
    ],

    features: [
        "Google & Email Authentication",
        "Real-time Shopping List Sync",
        "Image Upload & Storage",
        "SMS List Sharing",
        "Swipe Gestures & Shake Detection"
    ]
},

{
    title: "Portfolio Website",
    image: "images/portfolio-website.png",

    description: "A responsive personal portfolio website showcasing projects, technical skills, education, and professional experience.",

    github: "https://github.com/MayMN12/portfolio",

    technologies: [
        "HTML",
        "CSS",
        "Bootstrap",
        "JavaScript"
    ],

    features: [
        "Responsive Design",
        "Dynamic Project Gallery",
        "Interactive Navigation",
        "Smooth Scrolling Effects",
        "Professional Portfolio Showcase"
    ]
},

{
    title: "Future Residency Limited",
    image: "images/future-residency.png",

    description: "A modern real estate platform designed to showcase properties, services, and customer interactions through a responsive multi-page experience.",

    github: "https://github.com/MayMN12/Future-Residency",

    technologies: [
        "HTML5",
        "CSS3",
        "Bootstrap 5",
        "JavaScript"
    ],

    features: [
        "Responsive Multi-Page Website",
        "Sticky Navigation & Mobile Menu",
        "Property & Service Showcase",
        "User Authentication Pages",
        "Contact & Payment Interfaces"
    ]
}
];

const projectsContainer =
document.getElementById("projects-container");

projectsdata.forEach(project => {

    const techBadges =
        project.technologies
        .map(tech =>
            `<span class="badge bg-info text-dark">${tech}</span>`
        )
        .join("");

    const features =
        project.features
        .map(feature =>
            `<li>${feature}</li>`
        )
        .join("");

    const projectCard = `
        <div class="project-card">

            <img
                src="${project.image}"
                alt="${project.title}"
                class="project-image"
            >

            <div class="project-content">

                <h4 class="project-title">
                    ${project.title}
                </h4>

                <p class="project-description">
                    ${project.description}
                </p>

                <ul class="project-features">
                    ${features}
                </ul>

                <div class="tech-badges">
                    ${techBadges}
                </div>

                <a
                    href="${project.github}"
                    target="_blank"
                    class="btn btn-dark project-btn"
                >
                    <i class="fab fa-github me-2"></i>
                    View Source Code
                </a>

            </div>

        </div>
    `;

    projectsContainer.innerHTML += projectCard;
});




// =========================================================================
// FRONTEND RENDERING ENGINE (Maps structural data cleanly to markup fields)
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
    initTypingEffect();
    renderStaticData();
    initGalaxyBackground();
    renderTimeline("education-timeline", educationData);
    renderTimeline("experience-timeline", experienceData);
    renderTimeline("awards-container", awardsData);
    renderTimeline("activities-container", activitiesData);
    renderProgressCircle("skills-container", skillsData);
    renderProgressBars("languages-container", languagesData);

    // Bootstrap specific helper: Automatically collapses mobile drawer when links are tapped
    const mobileCollapseContainer = document.getElementById('navbarNav');
    const links = document.querySelectorAll('.navbar-nav .nav-link:not(.btn)');
    links.forEach(link => {
        link.addEventListener('click', () => {
            const openInstance = bootstrap.Collapse.getInstance(mobileCollapseContainer);
            if (openInstance) openInstance.hide();
        });
    });
});

// Real-time loop driving typewriter text presentation
function initTypingEffect() {
    const target = document.getElementById("typing-text");
    const phrases = profileData.typingRoles;
    let phraseIdx = 0, charIdx = 0, deleting = false;

    function loop() {
        let currentString = phrases[phraseIdx];
        if (deleting) {
            target.textContent = currentString.substring(0, charIdx - 1);
            charIdx--;
        } else {
            target.textContent = currentString.substring(0, charIdx + 1);
            charIdx++;
        }

        let dynamicPace = deleting ? 40 : 80;

        if (!deleting && charIdx === currentString.length) {
            dynamicPace = 1800; // Time frame full string stays displayed
            deleting = true;
        } else if (deleting && charIdx === 0) {
            deleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            dynamicPace = 400; // Brief delay before typing next line item
        }
        setTimeout(loop, dynamicPace);
    }
    loop();
}

// Maps primary strings, drive destination urls, and attributes array metrics
function renderStaticData() {
    document.getElementById("about-intro").innerHTML = profileData.aboutIntro;
    document.getElementById("resume-link").href = profileData.resumeLink;
    document.getElementById("personal-info-list").innerHTML = profileData.personalDetails.map(item => `
        <li class="mb-2"><strong class="text-dark d-inline-block" style="width: 90px;">${item.label}:</strong> <span class="text-muted">${item.value}</span></li>
    `).join('');
}

// Maps object listings into timeline columns seamlessly
function renderTimeline(elementId, dataArray) {
    document.getElementById(elementId).innerHTML = dataArray.map(item => `
        <div class="timeline-item">
            <span class="badge bg-primary-subtle fw-semibold rounded-pill px-3 py-1 mb-2 small" style="color: #650eac;">${item.date}</span>
            <h4 class="h6 fw-bold text-dark mb-1">${item.title}</h4>
            <p class="small text-muted mb-2 fw-medium">${item.institution || item.company}</p>
            <p class="small text-secondary m-0">${item.desc}</p>
        </div>
    `).join('');
}

// Evaluates parameters and builds matching Bootstrap progress bars
function renderProgressBars(elementId, dataArray) {
    document.getElementById(elementId).innerHTML = dataArray.map(item => `
        <div class="mb-2">
            <div class="d-flex justify-content-between small fw-semibold text-dark mb-1">
                <span>${item.name}</span>
                <span class="text-muted">${item.level}%</span>
            </div>
            <div class="progress" style="height: 8px; background-color: #c6c6c6;">
                <div class="progress-bar" role="progressbar" style="width: ${item.level}%" aria-valuenow="${item.level}" aria-valuemin="0" aria-valuemax="100"></div>
            </div>
        </div>
    `).join('');
}

function renderProgressCircle(elementId, dataArray) {
    document.getElementById(elementId).innerHTML = dataArray.map(item => `
        <div class="col">
            
            <div class="skill-card p-3 rounded shadow-sm">
                <div class="row align-items-center">
                    
                    <div class="col-md-5">
                        <div class="d-flex justify-content-between mb-2">
                            <h6 class="fw-bold mb-0">${item.name}</h6>
                            <span class="text-primary fw-semibold">${item.level}%</span>
                        </div>

                        <div class="progress" style="height: 8px; background-color: #c6c6c6;">
                            <div
                                class="progress-bar"
                                role="progressbar"
                                style="width: ${item.level}%"
                                aria-valuenow="${item.level}"
                                aria-valuemin="0"
                                aria-valuemax="100">
                            </div>
                        </div>
                    </div>

                    <div class="col-md-7">
                        <ul class="mb-0 ps-3">
                            ${item.desc.map(skill => `
                                <li>${skill}</li>
                            `).join('')}
                        </ul>
                    </div>

                </div>
            </div>
            
        </div> `).join('');
}


function initGalaxyBackground() {
    const canvas = document.getElementById("galaxy-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let stars = [];
    const numStars = 100; // Total count of stars on screen

    function resizeCanvas() {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize Star properties
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.5, // Mixed star scaling sizes
            speedX: (Math.random() - 0.5) * 0.3, // Drift direction speed horizontal
            speedY: (Math.random() - 0.5) * 0.3, // Drift direction speed vertical
            alpha: Math.random(), // Random starting brightness
            fadeSpeed: Math.random() * 0.01 + 0.005 // Twinkle rhythm speed
        });
    }

    // Animation Render Loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < numStars; i++) {
            let s = stars[i];
            
            // Render Star Particle
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius, 0, Math.random() * Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
            ctx.fill();

            // Handle subtle movement drift
            s.x += s.speedX;
            s.y += s.speedY;

            // Handle twinkling glow calculation
            s.alpha += s.fadeSpeed;
            if (s.alpha <= 0.1 || s.alpha >= 0.9) {
                s.fadeSpeed = -s.fadeSpeed; // Flip fading behavior
            }

            // Screen boundary check wrap-around logic
            if (s.x < 0) s.x = canvas.width;
            if (s.x > canvas.width) s.x = 0;
            if (s.y < 0) s.y = canvas.height;
            if (s.y > canvas.height) s.y = 0;
        }
        requestAnimationFrame(animate);
    }
    animate();
}