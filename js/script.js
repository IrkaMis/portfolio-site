/* -------------------------------------- */
/* 1. DARK MODE                           */
/* -------------------------------------- */

const themeToggle=document.getElementById("theme-toggle");
const themeIcon=document.getElementById("theme-icon");

const savedTheme=localStorage.getItem("theme");

if (savedTheme==="dark") {
    document.body.classList.add("dark");
    setIcon(true);
}

else {
    setIcon(false);
}

themeToggle.addEventListener("click", ()=> {
        const isDark=document.body.classList.toggle("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        setIcon(isDark);
    }

);

function setIcon(isDark) {
    themeIcon.classList.add("spin");
    setTimeout(()=> themeIcon.classList.remove("spin"), 300);

    themeIcon.innerHTML=isDark ? `<path fill="currentColor"d="M21.64 13a1 1 0 0 0-1.05-.14a8.05 8.05 0 0 1-3.37.73a8.15 8.15 0 0 1-8.14-8.14a8.59 8.59 0 0 1 .25-2A1 1 0 0 0 8 2.36A10.14 10.14 0 1 0 22 14a1 1 0 0 0-.36-1z"/>`: `<path fill="currentColor"d="M12 18a6 6 0 1 1 6-6a6 6 0 0 1-6 6m0-14a1 1 0 0 0 1-1V2a1 1 0 0 0-2 0v1a1 1 0 0 0 1 1m0 16a1 1 0 0 0-1 1v1a1 1 0 0 0 2 0v-1a1 1 0 0 0-1-1M4 13H3a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2m18 0h-1a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2M5.64 5.64a1 1 0 0 0 1.41 0a1 1 0 0 0 0-1.41l-.71-.71a1 1 0 0 0-1.41 1.41ZM18.36 18.36a1 1 0 0 0 1.41 0a1 1 0 0 0 0-1.41l-.71-.71a1 1 0 0 0-1.41 1.41ZM5.64 18.36l.71-.71a1 1 0 0 0-1.41-1.41l-.71.71a1 1 0 0 0 1.41 1.41ZM18.36 5.64l.71-.71a1 1 0 0 0-1.41-1.41l-.71.71a1 1 0 0 0 1.41 1.41Z"/>`;
}

/* -------------------------------------- */
/* 2. REVEAL ANIMATIONS + TIMELINE        */
/* -------------------------------------- */

const revealElements=document.querySelectorAll(".reveal");
const jobs=document.querySelectorAll(".job");

function revealOnScroll() {
    const trigger=window.innerHeight * 0.88;

    revealElements.forEach((el, index)=> {
            const top=el.getBoundingClientRect().top;

            if (top < trigger) {
                setTimeout(()=> {
                        el.classList.add("visible");
                    }

                    , index * 80);
            }
        }

    );
}

function revealTimeline() {
    const trigger=window.innerHeight * 0.9;

    jobs.forEach((job, index)=> {
            const top=job.getBoundingClientRect().top;

            if (top < trigger) {
                setTimeout(()=> {
                        job.classList.add("visible-timeline");
                    }

                    , index * 120);
            }
        }

    );
}

function handleScrollAnimations() {
    revealOnScroll();
    revealTimeline();
}

window.addEventListener("scroll", handleScrollAnimations);
window.addEventListener("load", handleScrollAnimations);

/* -------------------------------------- */
/* 3. SMOOTH SCROLL                       */
/* -------------------------------------- */

document.querySelectorAll('a[href^="#"]').forEach(link=> {
        link.addEventListener("click", function (e) {
                const target=document.querySelector(this.getAttribute("href"));

                if (target) {
                    e.preventDefault();

                    target.scrollIntoView( {
                            behavior: "smooth", block: "start"
                        }

                    );
                }
            }

        );
    }

);

/* -------------------------------------- */
/* 4. LANGUAGE SWITCH (PL / EN)           */
/* -------------------------------------- */

const langButtons=document.querySelectorAll("[data-lang-btn]");

const translations= {
    pl: {
        /* HEADER */
        name: "Irena Miś",
            navAbout: "O mnie",
            navProjects: "Projekty",
            navTech: "Technologie",
            navEducation: "Wykształcenie",
            navLanguages: "Języki",
            navInterests: "Zainteresowania",
            navContact: "Kontakt",

            /* ABOUT */
            aboutTitle: "O mnie",
            aboutCombined1: "Jestem Appian Developerką, która łączy techniczne podejście z praktycznym rozumieniem procesów biznesowych. Projektuję i wdrażam rozwiązania usprawniające pracę organizacji – od logiki procesowej, przez integracje, po dopracowany interfejs użytkownika. Stawiam na przejrzystość, automatyzację i skalowalność, dzięki czemu aplikacje są stabilne i łatwe w utrzymaniu.",
            aboutCombined2: "Po godzinach najczęściej można mnie znaleźć na szlaku, przy dobrej kawie albo z książką. Lubię równowagę, ale też wyzwania – zarówno w projektach, jak i w życiu.",

            /* EXPERIENCE */
            expTitle: "Doświadczenie",

            expRole1: "Appian Developer",
            expMeta1: "Spyrosoft S.A. • 01.2023 – 04.2025",
            exp1Task1: "Projektowanie i rozwój aplikacji Appian dla klientów korporacyjnych.",
            exp1Task2: "Tworzenie procesów, interfejsów, integracji i raportów.",
            exp1Task3: "Optymalizacja wydajności i stabilności istniejących rozwiązań.",
            exp1Task4: "Automatyzacja procesów i redukcja manualnych kroków.",
            exp1Task5: "Współpraca z analitykami, testerami i zespołami integracyjnymi.",

            expRole2: "Junior Appian Developer",
            expMeta2: "Spyrosoft S.A. • 03.2022 – 12.2022",
            exp2Task1: "Rozwój funkcjonalności w istniejących aplikacjach Appian.",
            exp2Task2: "Implementacja interfejsów i logiki procesowej.",
            exp2Task3: "Wsparcie w analizie wymagań i testach funkcjonalnych.",

            expRole3: "Technical Consultant",
            expMeta3: "Spyrosoft S.A. • 03.2020 – 02.2022",
            exp3Task1: "Konfiguracja systemów zgodnie z wymaganiami biznesowymi.",
            exp3Task2: "Analiza danych i przygotowanie raportów SQL.",
            exp3Task3: "Wsparcie zespołów projektowych w integracjach i automatyzacjach.",

            expRole4: "Product & Process Engineer",
            expMeta4: "MTB Poland • 07.2017 – 12.2019",
            exp4Task1: "Przygotowanie dokumentacji technicznej i procesowej.",
            exp4Task2: "Projektowanie 3D i rozwój produktów.",
            exp4Task3: "Współpraca z działem produkcji i jakości.",

            /* PROJECTS */
            projectsTitle: "Planowane projekty i przykładowe realizacje",

            proj1Title: "Aplikacja Appian – System obsługi wniosków",
            proj1Meta: "Appian • Workflow • Integracje",
            proj1Desc: "Kompletny proces obsługi wniosków biznesowych z wieloetapowym workflow, walidacjami, powiadomieniami i integracją z systemem plików. Projekt zostanie rozwinięty jako pełne case study.",

            proj2Title: "Dashboard KPI – raportowanie w Appian",
            proj2Meta: "Appian • Records • Raporty",
            proj2Desc: "Interaktywny dashboard KPI z filtrami, wykresami i widokami szczegółowymi. Projekt zostanie rozbudowany o analizę danych i optymalizację wydajności.",

            proj3Title: "Aplikacja webowa – panel administracyjny",
            proj3Meta: "HTML • CSS • JS • API",
            proj3Desc: "Lekki panel administracyjny do zarządzania danymi i użytkownikami. Projekt posłuży jako przykład integracji frontendu z API oraz dobrych praktyk UI.",

            /* EDUCATION */
            eduTitle: "Wykształcenie",

            edu1Field: "Mechatronika",
            edu1Degree: "Tytuł: Magister",
            edu1School: "Uniwersytet Kazimierza Wielkiego w Bydgoszczy",
            edu1Years: "2015 – 2017",

            edu2Field: "Inżynieria Bezpieczeństwa",
            edu2Degree: "Tytuł: Inżynier",
            edu2School: "Uniwersytet Kazimierza Wielkiego w Bydgoszczy",
            edu2Years: "2012 – 2016",

            edu3Field: "Bezpieczeństwo Narodowe",
            edu3Degree: "Tytuł: Licencjat",
            edu3School: "Uniwersytet Kazimierza Wielkiego w Bydgoszczy",
            edu3Years: "2011 – 2014",

            edu4Field: "Mechatronika",
            edu4Degree: "Tytuł: Inżynier",
            edu4School: "Uniwersytet Kazimierza Wielkiego w Bydgoszczy",
            edu4Years: "2009 – 2013",

            /* TECHNOLOGIES */
            techTitle: "Technologie",
            techAppian: "Appian",
            techJS: "JavaScript",
            techSQL: "SQL",
            techHTML: "HTML",
            techCSS: "CSS",
            techConfluence: "Confluence",
            techJira: "Jira",
            techGit: "Git",
            techGitHub: "GitHub",

            /* LANGUAGES */
            languagesTitle: "Języki",
            langPolish: "Polski",
            langPolishLevel: "ojczysty",
            langEnglish: "Angielski",
            langEnglishLevel: "C1",
            langSpanish: "Hiszpański",
            langSpanishLevel: "B1",
            langItalian: "Włoski",
            langItalianLevel: "A2",

            /* INTERESTS */
            interestsTitle: "Zainteresowania",
            interestAstronomy: "Astronomia",
            interestTravel: "Podróże",
            interestHiking: "Wycieczki piesze",
            interestCooking: "Kuchnia",
            interestCoffee: "Kawa",
            interestBooks: "Książki",
            interestCinema: "Kino",

            /* CONTACT */
            contactTitle: "Kontakt",
            contactEmail: "irka.mis.bdg@gmail.com",
            contactPhone: "+48 504 642 267",
            contactLinkedIn: "LinkedIn",
            contactGitHub: "GitHub",
            contactLocation: "Wrocław, Polska",

            /* FOOTER */
            footerCopyright: "© 2026 Irena Miś",
            footerDownloadCV: "Pobierz CV",
            footerNote: "Możesz zapisać stronę jako PDF, korzystając z opcji „Drukuj”."
    }

    ,

    en: {
        /* HEADER */
        name: "Irena Mis",
            navAbout: "About",
            navExperience: "Experience",
            navProjects: "Projects",
            navTech: "Technologies",
            navEducation: "Education",
            navLanguages: "Languages",
            navInterests: "Interests",
            navContact: "Contact",

            /* ABOUT */
            aboutTitle: "About Me",
            aboutCombined1: "I am an Appian Developer who combines a technical mindset with a practical understanding of business processes. I design and implement solutions that improve organizational workflows – from process logic and integrations to refined user interfaces. I focus on clarity, automation and scalability, ensuring that applications remain stable and easy to maintain.",
            aboutCombined2: "Outside of work, you will most often find me on a trail, with good coffee or a book. I value balance, but I also enjoy challenges – both in projects and in life.",

            /* EXPERIENCE */
            expTitle: "Experience",

            expRole1: "Appian Developer",
            expMeta1: "Spyrosoft S.A. • 01.2023 – 04.2025",
            exp1Task1: "Designing and developing Appian applications for corporate clients.",
            exp1Task2: "Creating processes, interfaces, integrations and reports.",
            exp1Task3: "Optimizing performance and stability of existing solutions.",
            exp1Task4: "Automating processes and reducing manual steps.",
            exp1Task5: "Collaborating with analysts, testers and integration teams.",

            expRole2: "Junior Appian Developer",
            expMeta2: "Spyrosoft S.A. • 03.2022 – 12.2022",
            exp2Task1: "Developing features in existing Appian applications.",
            exp2Task2: "Implementing interfaces and process logic.",
            exp2Task3: "Supporting requirement analysis and functional testing.",

            expRole3: "Technical Consultant",
            expMeta3: "Spyrosoft S.A. • 03.2020 – 02.2022",
            exp3Task1: "Configuring systems according to business requirements.",
            exp3Task2: "Data analysis and preparation of SQL reports.",
            exp3Task3: "Supporting project teams in integrations and automations.",

            expRole4: "Product & Process Engineer",
            expMeta4: "MTB Poland • 07.2017 – 12.2019",
            exp4Task1: "Preparing technical and process documentation.",
            exp4Task2: "3D design and product development.",
            exp4Task3: "Cooperation with production and quality departments.",

            /* PROJECTS */
            projectsTitle: "Planned Projects and Sample Work",

            proj1Title: "Appian Application – Request Handling System",
            proj1Meta: "Appian • Workflow • Integrations",
            proj1Desc: "A complete business request handling process with multi‑step workflow, validations, notifications, and file system integration. This project will be expanded into a full case study.",

            proj2Title: "KPI Dashboard – Reporting in Appian",
            proj2Meta: "Appian • Records • Reports",
            proj2Desc: "An interactive KPI dashboard with filters, charts, and detailed views. The project will be expanded with data analysis and performance optimization.",

            proj3Title: "Web Application – Admin Panel",
            proj3Meta: "HTML • CSS • JS • API",
            proj3Desc: "A lightweight admin panel for managing data and users. The project demonstrates frontend‑to‑API integration and UI best practices.",

            /* EDUCATION */
            eduTitle: "Education",

            edu1Field: "Mechatronics",
            edu1Degree: "Degree: Master",
            edu1School: "Kazimierz Wielki University in Bydgoszcz",
            edu1Years: "2015 – 2017",

            edu2Field: "Safety Engineering",
            edu2Degree: "Degree: Engineer",
            edu2School: "Kazimierz Wielki University in Bydgoszcz",
            edu2Years: "2012 – 2016",

            edu3Field: "National Security",
            edu3Degree: "Degree: Bachelor",
            edu3School: "Kazimierz Wielki University in Bydgoszcz",
            edu3Years: "2011 – 2014",

            edu4Field: "Mechatronics",
            edu4Degree: "Degree: Engineer",
            edu4School: "Kazimierz Wielki University in Bydgoszcz",
            edu4Years: "2009 – 2013",

            /* TECHNOLOGIES */
            techTitle: "Technologies",
            techAppian: "Appian",
            techJS: "JavaScript",
            techSQL: "SQL",
            techHTML: "HTML",
            techCSS: "CSS",
            techConfluence: "Confluence",
            techJira: "Jira",
            techGit: "Git",
            techGitHub: "GitHub",

            /* LANGUAGES */
            languagesTitle: "Languages",
            langPolish: "Polish",
            langPolishLevel: "native",
            langEnglish: "English",
            langEnglishLevel: "C1",
            langSpanish: "Spanish",
            langSpanishLevel: "B1",
            langItalian: "Italian",
            langItalianLevel: "A2",

            /* INTERESTS */
            interestsTitle: "Interests",
            interestAstronomy: "Astronomy",
            interestTravel: "Travel",
            interestHiking: "Hiking",
            interestCooking: "Food",
            interestCoffee: "Coffee",
            interestBooks: "Books",
            interestCinema: "Cinema",

            /* CONTACT */
            contactTitle: "Contact",
            contactEmail: "irka.mis.bdg@gmail.com",
            contactPhone: "+48 504 642 267",
            contactLinkedIn: "LinkedIn",
            contactGitHub: "GitHub",
            contactLocation: "Wroclaw, Poland",

            /* FOOTER */
            footerCopyright: "© 2026 Irena Mis",
            footerDownloadCV: "Download CV",
            footerNote: "You can save this page as a PDF using the Print option."
    }
}

;

/* -------------------------------------- */
/* APPLY TRANSLATION                      */
/* -------------------------------------- */

function applyTranslation(lang) {
    document.querySelectorAll("[data-i18n]").forEach(el=> {
            const key=el.getAttribute("data-i18n");

            if (translations[lang][key]) {
                el.textContent=translations[lang][key];
            }
        }

    );
}

/* -------------------------------------- */
/* CV LANGUAGE                    */
/* -------------------------------------- */

function updateCvDownloadLink(lang) {
    const cvLink=document.getElementById("cv-download");
    if ( !cvLink) return;

    if (lang==="en") {
        cvLink.href="assets/CV - EN – Irena Mis.pdf";
    }

    else {
        cvLink.href="assets/CV - PL – Irena Miś.pdf";
    }
}

/* -------------------------------------- */
/* LANGUAGE SWITCH BUTTONS                */
/* -------------------------------------- */

langButtons.forEach(btn=> {
        btn.addEventListener("click", ()=> {
                const lang=btn.getAttribute("data-lang-btn");
                localStorage.setItem("lang", lang);
                applyTranslation(lang);
                updateCvDownloadLink(lang);

                langButtons.forEach(b=> b.classList.remove("lang-btn-active"));
                btn.classList.add("lang-btn-active");
            }

        );
    }

);


/* -------------------------------------- */
/* LOAD SAVED LANGUAGE                    */
/* -------------------------------------- */

const savedLang2=localStorage.getItem("lang") || "pl";
applyTranslation(savedLang2);
updateCvDownloadLink(savedLang2);

/* -------------------------------------- */
/* HERO VISIBLE ON LOAD                   */
/* -------------------------------------- */

document.querySelector(".hero-reveal")?.classList.add("visible");

/* -------------------------------------- */
/* TO TOP BUTTON                          */
/* -------------------------------------- */

const toTop=document.getElementById("toTop");

window.addEventListener("scroll", ()=> {
        if (window.scrollY > 300) {
            toTop.classList.add("show");
        }

        else {
            toTop.classList.remove("show");
        }
    }

);

toTop.addEventListener("click", ()=> {
        window.scrollTo( {
                top: 0, behavior: "smooth"
            }

        );
    }

);