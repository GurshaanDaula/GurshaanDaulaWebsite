const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;

// ======================================================
// EXPRESS SETUP
// ======================================================

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(
    express.static(
        path.join(__dirname, "public")
    )
);

app.use(
    express.urlencoded({
        extended: true
    })
);


// ======================================================
// FEATURED PROJECTS
// ======================================================

const projects = {

    "pics-settlement": {

        slug: "pics-settlement",

        mission: "001",

        title: "PICS Settlement",

        shortTitle: "PICS",

        category:
            "Community Technology / Web Development",

        year: "2026",

        accent: "#a7ff4f",

        secondary: "#427512",

        intro:
            "A dedicated digital experience for PICS Society's Settlement and Integration services, designed to help newcomers understand programs, locate services and discover resources more easily.",

        challenge:
            "PICS provides multiple settlement programs across several locations. The challenge was presenting a large amount of information without making the website feel complicated, institutional or overwhelming for someone who may already be navigating an unfamiliar system.",

        solution:
            "I created a separate settlement-focused website organized around clear service pathways. Visitors can understand the difference between programs, find locations, view upcoming events and move quickly toward the information relevant to them.",

        role:
            "I worked across the design and development process, including page architecture, user experience, frontend development, Express routing, EJS templates, responsive layouts and deployment.",

        highlights: [
            "Dedicated program pages for IRCC, BCNSP and Safe Haven",
            "Multiple service locations with map integration",
            "Responsive layouts for desktop and mobile",
            "Dynamic events and poster presentation",
            "Reusable EJS structure",
            "Deployment using Render",
            "Community-focused information architecture"
        ],

        stack: [
            "Node.js",
            "Express",
            "EJS",
            "JavaScript",
            "CSS",
            "Render"
        ],

        metrics: [
            {
                label: "PROJECT TYPE",
                value: "PUBLIC WEBSITE"
            },
            {
                label: "ROLE",
                value: "DESIGN + DEV"
            },
            {
                label: "YEAR",
                value: "2026"
            }
        ]
    },


    "surrey-bulletin-board": {

        slug:
            "surrey-bulletin-board",

        mission:
            "002",

        title:
            "Surrey Bulletin Board",

        shortTitle:
            "Bulletin",

        category:
            "Full-Stack Platform",

        year:
            "2026",

        accent:
            "#f3ff62",

        secondary:
            "#dedacb",

        intro:
            "A community bulletin platform designed to make local events, rentals, notices and community information easier to publish and discover.",

        challenge:
            "Community information is often scattered across social media groups, posters, message boards and unrelated websites. There was an opportunity to build a centralized platform specifically around local discovery.",

        solution:
            "Surrey Bulletin Board combines user accounts, posting tools, categories, location data, images, event information and search into one community-oriented application.",

        role:
            "I designed the product architecture and developed the application across authentication, database structure, posting workflows, image handling, search and frontend interfaces.",

        highlights: [
            "User authentication",
            "Create and manage postings",
            "Multiple categories",
            "Event and rental date support",
            "Location-based information",
            "Image uploads through Cloudinary",
            "MySQL relational database",
            "Search functionality",
            "Paid advertising architecture"
        ],

        stack: [
            "Node.js",
            "Express",
            "EJS",
            "MySQL",
            "Cloudinary",
            "Multer",
            "JavaScript"
        ],

        metrics: [
            {
                label: "PROJECT TYPE",
                value: "FULL STACK"
            },
            {
                label: "DATABASE",
                value: "MYSQL"
            },
            {
                label: "STATUS",
                value: "BUILDING"
            }
        ]
    },


    "asclepius": {

        slug:
            "asclepius",

        mission:
            "003",

        title:
            "Asclepius",

        shortTitle:
            "Asclepius",

        category:
            "Health Technology",

        year:
            "PROJECT",

        accent:
            "#63c6ff",

        secondary:
            "#071b35",

        intro:
            "A health-technology concept exploring how software, emergency response systems and drone technology could work together to improve access to critical medical resources.",

        challenge:
            "In certain emergencies, every minute matters. Physical distance between emergency resources and the person who needs them can create dangerous delays.",

        solution:
            "Asclepius explored a connected emergency response system where software could help coordinate resources and drone technology could potentially support faster delivery of critical medical equipment.",

        role:
            "The project combined product thinking, software development and healthcare-oriented problem solving.",

        highlights: [
            "Emergency response concept",
            "Drone technology integration",
            "Health-focused software design",
            "Location-aware system thinking",
            "Mobile and web interface concepts",
            "Real-world problem solving"
        ],

        stack: [
            "Application Development",
            "UX Design",
            "Health Tech",
            "Location Systems",
            "Product Design"
        ],

        metrics: [
            {
                label: "DOMAIN",
                value: "HEALTH TECH"
            },
            {
                label: "FOCUS",
                value: "RESPONSE"
            },
            {
                label: "TYPE",
                value: "CONCEPT"
            }
        ]
    },


    "mealplaniq": {

        slug:
            "mealplaniq",

        mission:
            "004",

        title:
            "MealPlanIQ",

        shortTitle:
            "MealPlanIQ",

        category:
            "Personalization / Product",

        year:
            "PROJECT",

        accent:
            "#d9ff63",

        secondary:
            "#b677ff",

        intro:
            "A personalized meal-planning concept designed around individual goals, dietary restrictions, preferences and nutrition needs.",

        challenge:
            "Most meal planning solutions expect users to adapt themselves to a fixed plan. Real people have allergies, cultural preferences, nutritional goals, disliked foods and changing schedules.",

        solution:
            "MealPlanIQ approaches meal planning as a personalization problem rather than simply a recipe database.",

        role:
            "The project involved product design, personalization logic, interface thinking and software architecture.",

        highlights: [
            "Personalized recommendations",
            "Dietary preference support",
            "Nutrition-oriented planning",
            "User-specific goals",
            "Adaptive meal suggestions",
            "Product-oriented architecture"
        ],

        stack: [
            "Software Development",
            "Personalization",
            "Product Design",
            "Data",
            "UX"
        ],

        metrics: [
            {
                label: "DOMAIN",
                value: "FOOD TECH"
            },
            {
                label: "FOCUS",
                value: "PERSONALIZATION"
            },
            {
                label: "TYPE",
                value: "PRODUCT"
            }
        ]
    },


    "hematology-study": {

        slug:
            "hematology-study",

        mission:
            "005",

        title:
            "Hematology Study Platform",

        shortTitle:
            "Hematology",

        category:
            "Health / Web Application",

        year:
            "BCIT",

        accent:
            "#ff7777",

        secondary:
            "#560b12",

        intro:
            "A BCIT web project centered around hematology information and patient-study data, combining structured technical content with a usable interface.",

        challenge:
            "Medical and scientific data can become difficult to navigate when presented without thoughtful information design.",

        solution:
            "The project focused on presenting hematology-related information through a structured web interface while applying software-development and data-management concepts.",

        role:
            "I contributed to the design and development of the web application and its supporting data structures.",

        highlights: [
            "Health information presentation",
            "Structured patient-study data",
            "Database concepts",
            "Web interface development",
            "Accessible information structure"
        ],

        stack: [
            "Web Development",
            "Database Design",
            "JavaScript",
            "HTML",
            "CSS",
            "Health Data"
        ],

        metrics: [
            {
                label: "DOMAIN",
                value: "HEALTH"
            },
            {
                label: "TYPE",
                value: "ACADEMIC"
            },
            {
                label: "ORIGIN",
                value: "BCIT"
            }
        ]
    }

};


// ======================================================
// SMALLER PROJECTS
//
// This is deliberately separate from the major missions.
// You can add as many projects here as you want.
// ======================================================

const minorProjects = [

    {
        number: "SQ-01",
        title:
            "Gamdur Website Redesign",
        category:
            "Web Design",
        description:
            "A redesign concept focused on creating a more modern and engaging digital presence for a Chinese medicine and acupuncture practice.",
        tech:
            ["EJS", "CSS", "JavaScript"]
    },

    {
        number: "SQ-02",
        title:
            "Nimmi Daula Website",
        category:
            "Personal Brand",
        description:
            "A multi-page professional website concept built around several professional and community-facing roles.",
        tech:
            ["EJS", "CSS", "JavaScript"]
    },

    {
        number: "SQ-03",
        title:
            "Daula Consulting",
        category:
            "Brand / Digital",
        description:
            "Branding and digital experiments exploring a stronger visual identity for Daula Consulting.",
        tech:
            ["Branding", "UI", "Web"]
    },

    {
        number: "SQ-04",
        title:
            "Next Experiment",
        category:
            "Unknown Signal",
        description:
            "Reserved for one of the smaller projects currently floating somewhere in Gurshaan's brain.",
        tech:
            ["???"]
    }

];


// ======================================================
// PROJECT ORDER
// ======================================================

const projectOrder = [
    "pics-settlement",
    "surrey-bulletin-board",
    "asclepius",
    "mealplaniq",
    "hematology-study"
];


// ======================================================
// HOME
// ======================================================

app.get("/", (req, res) => {

    res.render(
        "index",
        {
            minorProjects
        }
    );

});


// ======================================================
// PROJECT CASE STUDIES
// ======================================================

app.get(
    "/projects/:slug",
    (req, res) => {

        const project =
            projects[
            req.params.slug
            ];


        if (!project) {

            return res
                .status(404)
                .render(
                    "404"
                );

        }


        const currentIndex =
            projectOrder.indexOf(
                project.slug
            );


        const nextSlug =
            projectOrder[
            (
                currentIndex + 1
            ) %
            projectOrder.length
            ];


        const nextProject =
            projects[nextSlug];


        res.render(
            "project",
            {
                project,
                nextProject
            }
        );

    }
);


// ======================================================
// 404
// ======================================================

app.use(
    (req, res) => {

        res
            .status(404)
            .render(
                "404"
            );

    }
);


// ======================================================
// START
// ======================================================

app.listen(
    PORT,
    "0.0.0.0",
    () => {
        console.log(
            `Gurshaan's Universe launched on port ${PORT}`
        );
    }
);