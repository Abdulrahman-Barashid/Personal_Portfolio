/* =========================================================
   projects.js

   PART 1 - THE PROJECT LIST (edit this to add / change / remove projects)
     title, category, description  -> text
     team   -> array of names
     images -> array of { src, alt } (2+ images = slider)
     link   -> GitHub URL, or "" to hide the Source Code button

   PART 2 - THE CODE that builds the cards (scroll down; no need to edit)
   ========================================================= */

const PROJECTS = [
  {
    "title": "Food Preservation System",
    "category": "Figma design",
    "description": "In CPIT-250, we have designed an app that help to reduce food waste in a way to donate it for needers. You can sign in the app whether you are a needer or a donator.",
    "team": [
      "Abdulrahman Barashid",
      "Waleed Albeladi",
      "Khalid Alghamdi"
    ],
    "images": [
      {
        "src": "assets/food.jpeg",
        "alt": "Project 1"
      }
    ],
    "link": ""
  },
  {
    "title": "Cats App",
    "category": "Mobile App",
    "description": "I used flutter and dart to develop my first app, was about Cats and its image. Then you can see every cat in details, like age, weight and etc.",
    "team": [
      "Abdulrahman Barashid"
    ],
    "images": [
      {
        "src": "assets/Flutter.png",
        "alt": "Project 2"
      }
    ],
    "link": "https://github.com/Abdulrahman-Barashid/MyCats"
  },
  {
    "title": "Database for a Furniture Store",
    "category": "Database",
    "description": "In CPIT-240, we developed a database for a furniture shop, gaining valuable insights into database management. The system streamlined inventory, customer data, sales, and supplier information, ensuring efficient tracking and operations. We designed a relational model linking products, customers, orders, and suppliers for seamless data retrieval. I applied normalization techniques for optimization and implemented security measures to protect sensitive data. This project enhanced my understanding of real-world database design and its business applications.",
    "team": [
      "Abdulrahman Barashid",
      "Yousef Samman",
      "Mazen Alshehri",
      "Ammar Binyamin",
      "Ali Binyamin"
    ],
    "images": [
      {
        "src": "assets/Database.png",
        "alt": "Project 3"
      }
    ],
    "link": ""
  },
  {
    "title": "FCIT Exam Scheduler",
    "category": "GUI using JAVAFX",
    "description": "In CPIT-305, we developed Exam Scheduler which is an application that helps FCIT students or academic institutions efficiently organize exam schedules. The project simplifies the process of organizing and accessing exam schedules, reducing manual effort and minimizing errors and enhanced user experience.",
    "team": [
      "Abdulrahman Barashid",
      "Mohammad Alkhayat",
      "Hattan Alzahrani"
    ],
    "images": [
      {
        "src": "assets/ExamScheduler.png",
        "alt": "Project 4"
      }
    ],
    "link": "https://github.com/Abdulrahman-Barashid/FCIT_Exam_Schuedlar-305-project-"
  },
  {
    "title": "Makkah Path",
    "category": "Mobile App (First release)",
    "description": "In CPIT-252, with the use of design patterns we developed an app that aims to improve transportation for both Umrah performers and visitors to Makkah. By incorporating a bus reservation system and QR code technology, we ensure that transportation is safer, more comfortable, and more convenient.",
    "team": [
      "Abdulrahman Barashid",
      "Mohammad Alkhayat"
    ],
    "images": [
      {
        "src": "assets/252pic.png",
        "alt": "Project 5"
      }
    ],
    "link": "https://github.com/cpit252-fall-24-IT2/project-makkahpath"
  },
  {
    "title": "Network Infrastructure Design",
    "category": "Packet tracer",
    "description": "In CPIT-370, we designed and implemented a network infrastructure for 4 labs in a building, each lab contains 14 devices (hosts), and there is room for the router and the switch in which our network system will be controlled and maintained.",
    "team": [
      "Abdulrahman Barashid",
      "Muayad Bajandooh"
    ],
    "images": [
      {
        "src": "assets/370pic.png",
        "alt": "Project 6"
      }
    ],
    "link": ""
  },
  {
    "title": "Cinema Reservation App",
    "category": "Mobile App",
    "description": "In CPIT-251, we developed a cinema reservation app that brings multiple cinema companies onto one platform, offering diverse movie options with personalized recommendations. It provides real-time showtimes, seat availability, and a dynamic pricing system with special discounts. The app enhances the movie-going experience by simplifying reservations and fostering a community for film enthusiasts.",
    "team": [
      "Abdulrahman Barashid",
      "Mohammad Alkhayat",
      "Mazen Alshehri",
      "Hattan Alzahrani"
    ],
    "images": [
      {
        "src": "assets/251pic.png",
        "alt": "Project 7"
      }
    ],
    "link": "https://github.com/alshehrimazen/CPIT-251"
  },
  {
    "title": "Makkah Tour",
    "category": "Web App",
    "description": "In CPIT-405, we developed a web application using React. Designed to help Muslims plan a smooth and personalized Umrah journey. It uses AI to generate smart itineraries based on user input such as travel dates, budget, city, and preferences for transportation and historical sites.",
    "team": [
      "Abdulrahman Barashid",
      "Mazen Alshehri"
    ],
    "images": [
      {
        "src": "assets/Auth.png",
        "alt": "Auth page"
      },
      {
        "src": "assets/Home.png",
        "alt": "Home page"
      },
      {
        "src": "assets/Guide1.png",
        "alt": "Guide1"
      },
      {
        "src": "assets/Guide2.png",
        "alt": "Guide2"
      },
      {
        "src": "assets/plan1.png",
        "alt": "plan step 1"
      },
      {
        "src": "assets/plan2.png",
        "alt": "plan step 2"
      },
      {
        "src": "assets/plan3.png",
        "alt": "plan step 3"
      },
      {
        "src": "assets/GenP1.png",
        "alt": "generated plan"
      },
      {
        "src": "assets/GenP2.png",
        "alt": "generated plan"
      },
      {
        "src": "assets/Splan.png",
        "alt": "Your saved plan"
      }
    ],
    "link": "https://github.com/alshehrimazen/Umrah-App"
  },
  {
    "title": "KAU Hospital Management Database System",
    "category": "Database",
    "description": "Designed and implemented a full-stack hospital management database system as part of an administration database course CPIT-345. The system was deployed on both SQL Server and Azure SQL Database, demonstrating proficiency across local and cloud database environments. Key implementation areas included role-based access control with five distinct user roles (admin, doctor, nurse, receptionist, and auditor) to enforce least-privilege data access, fine-grained auditing to monitor and log sensitive operations and a comprehensive backup and recovery strategy combining full, transaction log, and incremental backups to ensure data resilience. This project strengthened practical skills in database design, security implementation, access control management, and cloud database administration using Azure.",
    "team": [
      "Abdulrahman Barashid",
      "Yousef Samman",
      "Abdulrahman Monaquel"
    ],
    "images": [
      {
        "src": "assets/345 pic1.png",
        "alt": "Project 9"
      }
    ],
    "link": ""
  },
  {
    "title": "Sentiment Analysis of Twitter Posts Using Machine Learning",
    "category": "Data Mining",
    "description": "Built a sentiment classification system for CPIT440 using the Sentiment140 dataset, training on a cleaned sample of approximately 9,900 tweets. Implemented a full NLP pipeline including text cleaning, tokenization, stopword removal, and TF-IDF feature extraction (2,000 unigram features), then trained and evaluated Multinomial Naive Bayes and Logistic Regression classifiers with 3-fold cross-validation. Logistic Regression achieved the best test accuracy (~72.8%), slightly outperforming Naive Bayes (~71.9%). Conducted exploratory data analysis including class distribution, tweet length histograms, and word clouds, and produced confusion matrices to analyze model errors. Used Python, pandas, NLTK, scikit-learn, matplotlib, and seaborn throughout.",
    "team": [
      "Abdulrahman Barashid",
      "Waleed Albeladi",
      "Mazen Alshehri"
    ],
    "images": [
      {
        "src": "assets/440 pic1.png",
        "alt": "Sentiment Distribution"
      },
      {
        "src": "assets/440 pic2.png",
        "alt": "Tweet length distribution"
      },
      {
        "src": "assets/440 pic3.png",
        "alt": "Negative tweets"
      },
      {
        "src": "assets/440 pic4.png",
        "alt": "Positive tweets"
      },
      {
        "src": "assets/440 pic5.png",
        "alt": "Model Accuracy comparison"
      },
      {
        "src": "assets/440 pic6.png",
        "alt": "Naive Bayes & Logistic Regression"
      }
    ],
    "link": "https://github.com/Abdulrahman-Barashid/Sentiment-Analysis-CPIT-440-project"
  },
  {
    "title": "Security Awareness Campaign: Password Security & MFA",
    "category": "Information Security",
    "description": "Co-led a 3-day cybersecurity awareness campaign for CPIT-425, targeting password security and MFA adoption among Faculty students. Surveyed 50 students to identify knowledge gaps (48% had no MFA enabled, 40% unfamiliar with password managers), then created and distributed a bilingual awareness poster and an instructional video covering Have I Been Pwned, Google 2FA setup, and Bitwarden.",
    "team": [
      "Abdulrahman Barashid",
      "Amer Bugshan",
      "Abdulrahman Monaquel"
    ],
    "images": [
      {
        "src": "assets/425 pic1.png",
        "alt": "Project 11"
      }
    ],
    "link": ""
  },
  {
    "title": "Personalized Umrah Itinerary Planner App - Cloud Deployment",
    "category": "Cloud Computing Architecture",
    "description": "Designed and deployed a highly available, scalable cloud architecture on Microsoft Azure for \"Pilgrim Plan,\" a React-based Umrah itinerary planning application with an AI-powered backend. The deployment used two compute types (Virtual Machines for the frontend and a serverless Function App running a Python AI server) and two storage types (OS disk/block storage and Blob/object storage). The architecture incorporated Application Gateway-based load balancing across multiple VMs for fault tolerance. Networking and security were managed through virtual networks and network security groups. The project demonstrated practical skills in cloud architecture design, high availability planning, and balancing elastic versus fixed-cost compute strategies.",
    "team": [
      "Abdulrahman Barashid",
      "Abdulrahman Monaquel",
      "Mazen Alshehri"
    ],
    "images": [
      {
        "src": "assets/490 pic1.png",
        "alt": "Project 12"
      }
    ],
    "link": ""
  },
  {
    "title": "Educational Horror Game: \"Lost Byte\"",
    "category": "Senior Project \"Lost Byte\"",
    "description": "Co-developed \"Lost Byte,\" a first-person psychological horror game set in KAU's FCIT building, combining immersive gameplay with educational IT puzzles. The game was built in Unreal Engine 5 using C++ and Blueprints, with 3D assets created in Blender. Implemented core gameplay systems including an AI-driven chaser enemy, a jumpscare sequence with camera takeover logic, and a power-drain/lighting system with frame-rate-independent countdown mechanics. Built a companion React website featuring OTP-based email verification (KAU and PayPal flows), Firebase/Firestore integration for one-time Steam key distribution, and a game gallery, deployed via GitHub Actions with automated CI/CD. Used for version control via Diversion and Git.",
    "team": [
      "Abdulrahman Barashid",
      "Fahad AlHawas",
      "Rayan AlShehri"
    ],
    "images": [
      {
        "src": "assets/499 pic8 Poster.png",
        "alt": "Poster"
      },
      {
        "src": "assets/499 pic1 firstFloor.png",
        "alt": "First Floor"
      },
      {
        "src": "assets/499 pic6 2ndfloor.png",
        "alt": "2nd Floor"
      },
      {
        "src": "assets/499 pic2 LightOut puzzle.png",
        "alt": "LightOut Puzzle"
      },
      {
        "src": "assets/499 pic3 Coding puzzle.png",
        "alt": "Coding Puzzle"
      },
      {
        "src": "assets/499 pic4 Hiding.png",
        "alt": "Hiding in Closet"
      },
      {
        "src": "assets/499 pic5 monster Encounter.png",
        "alt": "Monster Encounter"
      },
      {
        "src": "assets/499 pic7 Website HomePage.png",
        "alt": "Website Home Page"
      }
    ],
    "link": "https://github.com/Abdulrahman-Barashid/Lost-Byte-senior-project-website"
  }
];

/* =========================================================
   PART 2 - builds the project cards from PROJECTS (above)

   Structure:
     el()              tiny helper to create elements safely
     buildMedia()      image area (+ slider when 2+ images)
     buildTeam()       team member chips
     buildCard()       assembles one full card
     renderProjects()  puts every card into #projects-grid

   Debug tip: open the browser console (F12). Problems are logged
   with the prefix [projects].
   ========================================================= */

const LONG_TEXT_LIMIT = 220; // descriptions longer than this get "Read more"

/** Create an element: el("div", "class-name", "text") */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** Image area. One image = static, 2+ images = slider with arrows. */
function buildMedia(project) {
  const media = el("div", "project-media");
  const images = project.images || [];

  if (images.length === 0) {
    console.warn(`[projects] "${project.title}" has no images`);
    return media;
  }

  const imgNodes = images.map((image, i) => {
    const img = el("img", i === 0 ? "is-active" : "");
    img.src = image.src;
    img.alt = image.alt || project.title;
    img.loading = "lazy";
    img.addEventListener("error", () =>
      console.warn(`[projects] Image not found: ${image.src}`)
    );
    media.appendChild(img);
    return img;
  });

  if (images.length < 2) return media;

  // ----- slider controls -----
  let current = 0;
  const prev = el("button", "slider-btn prev", "\u2039");
  const next = el("button", "slider-btn next", "\u203A");
  const counter = el("span", "slider-count", `1 / ${images.length}`);
  prev.type = next.type = "button";
  prev.setAttribute("aria-label", "Previous image");
  next.setAttribute("aria-label", "Next image");

  function show(index) {
    current = (index + images.length) % images.length; // wraps around
    imgNodes.forEach((img, i) => img.classList.toggle("is-active", i === current));
    counter.textContent = `${current + 1} / ${images.length}`;
  }

  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  media.append(prev, next, counter);

  return media;
}

/** "Team" heading + one chip per member. */
function buildTeam(team) {
  const wrap = el("div", "project-team");
  wrap.appendChild(el("h4", "", "Team"));
  const list = el("div", "chip-list");
  team.forEach((name) => list.appendChild(el("span", "chip", name)));
  wrap.appendChild(list);
  return wrap;
}

/** Assemble one card. */
function buildCard(project, index) {
  const card = el("article", "project-card reveal");
  card.style.setProperty("--i", index % 6); // small stagger on the fade-in

  const body = el("div", "project-body");
  body.appendChild(el("p", "project-category", project.category));
  body.appendChild(el("h2", "project-title", project.title));

  // Description (+ "Read more" for long text)
  const description = el("p", "project-description", project.description);
  body.appendChild(description);

  if (project.description.length > LONG_TEXT_LIMIT) {
    description.classList.add("is-clamped");
    const toggle = el("button", "read-more", "Read more");
    toggle.type = "button";
    toggle.addEventListener("click", () => {
      const collapsed = description.classList.toggle("is-clamped");
      toggle.textContent = collapsed ? "Read more" : "Show less";
    });
    body.appendChild(toggle);
  }

  if (project.team && project.team.length) {
    body.appendChild(buildTeam(project.team));
  }

  // Source-code button only when a link exists
  if (project.link) {
    const footer = el("div", "project-footer");
    const link = el("a", "btn btn-secondary btn-small");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = '<i class="fa-brands fa-github"></i> Source Code';
    footer.appendChild(link);
    body.appendChild(footer);
  }

  card.append(buildMedia(project), body);
  return card;
}

/** Show a visible message on the page (and in the console) when something is wrong. */
function showError(grid, message) {
  console.error("[projects] " + message);
  if (grid) grid.appendChild(el("p", "load-error", message));
}

/** Put every card into the page. */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) {
    console.error('[projects] Missing <div id="projects-grid"> in projects.html');
    return;
  }
  if (typeof PROJECTS === "undefined") {
    showError(grid, "Projects could not be loaded: the PROJECTS list at the top of projects.js is missing.");
    return;
  }
  if (!Array.isArray(PROJECTS) || PROJECTS.length === 0) {
    showError(grid, "Projects could not be loaded: the PROJECTS list at the top of projects.js is empty.");
    return;
  }

  PROJECTS.forEach((project, index) => grid.appendChild(buildCard(project, index)));
  console.info(`[projects] Rendered ${PROJECTS.length} projects`);

  if (window.initReveal) window.initReveal(grid); // start fade-in for new cards
}

document.addEventListener("DOMContentLoaded", renderProjects);