document.addEventListener("DOMContentLoaded", () => {

    /* -----------------------------------------------------
       FLIP-CARD SLIDES
    ----------------------------------------------------- */

    const examples = [
        { img: "images/Definition/bras-robotique.png", text: "Robotku waa qalab fala ama fududeeya dhacdo qorshaysan ama qiyaasan (des tâches répétitives)." },
        { img: "images/Definition/chatbot.png", text: "Chatbot-ku waa baro-garaam aan is-dhaafsan karno qawl iyo qoraalba, sida qofkii oo kale." },
        { img: "images/Definition/art.png", text: "Aaladda garaadka leh, waxaa ka mida qolaal laga soo qaadan karo qormo, muuqaal, muusig ama sawir iwm." },
        { img: "images/Definition/programmation.png", text: "IA-gu waxa uu xallin karaa xisaabaha,ama hal-xidhaalayaasha waaweyn ee la furi-waayo sida xitaa qof inuu kansar halis u yahay!" },
        { img: "images/Definition/technologie.png", text: "Mar kale IA-gu waxa uu inaga taageeraa qaabaynta, qulaasaynta iyo qodobeynta qoraal document-yeed dheer" }
    ];

    let flipIndex = 0;

    const imgEl = document.getElementById("exampleImg");
    const textEl = document.getElementById("exampleText");
    const indexEl = document.getElementById("index");
    const flipCard = document.querySelector(".flip-card");
    const flipBtn = document.getElementById("flipBtn");

    function updateSlide() {
        imgEl.src = examples[flipIndex].img;
        textEl.textContent = examples[flipIndex].text;
        indexEl.textContent = flipIndex + 1;
    }

    document.getElementById("nextBtn").onclick = () => {
        flipIndex = (flipIndex + 1) % examples.length;
        flipCard.classList.remove("flipped");
        updateSlide();
    };

    document.getElementById("prevBtn").onclick = () => {
        flipIndex = (flipIndex - 1 + examples.length) % examples.length;
        flipCard.classList.remove("flipped");
        updateSlide();
    };

    flipBtn.onclick = () => {
        flipCard.classList.toggle("flipped");
    };

    updateSlide();
    
  /*-----progres bar
  -------*/
    document.querySelector(".progress-fill").style.width = "80%";
document.querySelector(".progress-text").textContent = "80% Dhamaad";
const parts = Array.from(document.querySelectorAll('.part'));
const menuItems = document.querySelectorAll('#menu li');

let currentIndex = 0;

// Hide all parts
function hideAllParts() {
  parts.forEach(p => p.classList.add('hidden'));
}

// Show part by index
function showPart(index) {
  if (index < 0 || index >= parts.length) return;

  hideAllParts();
  parts[index].classList.remove('hidden');
  parts[index].scrollIntoView({ behavior: 'smooth', block: 'start' });

  // update sidebar active state
  menuItems.forEach(i => i.classList.remove('active'));
  const activeItem = document.querySelector(`#menu li[data-part="${index}"]`);
  if (activeItem) activeItem.classList.add('active');

  currentIndex = index;
}

// SIDEBAR CLICK
menuItems.forEach(item => {
  item.addEventListener('click', () => {
    const index = parseInt(item.dataset.part);
    showPart(index);
  });
});

// ARROW BUTTONS
document.getElementById('scrollDown').addEventListener('click', () => {
  showPart(currentIndex + 1);
});

document.getElementById('scrollUp').addEventListener('click', () => {
  showPart(currentIndex - 1);
});

// INITIAL LOAD
showPart(0);



/*-------------------------------------------
flip-card slides end
--------------------------------------------*/
// Flip action// Flip action
const cartes = document.querySelectorAll(".carte");

cartes.forEach(carte => {
    carte.addEventListener("click", () => {
        carte.classList.toggle("flip");
    });
});


/* histoire section end
--------------------------------------------*/
const draggables = document.querySelectorAll(".draggable");
const dropzones = document.querySelectorAll(".dropzone");

let draggedItem = null;

// DRAG START
draggables.forEach(item => {
  item.addEventListener("dragstart", () => {
    draggedItem = item;
  });
});

// DROPZONES
dropzones.forEach(zone => {
  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
    zone.classList.add("hover");
  });

  zone.addEventListener("dragleave", () => {
    zone.classList.remove("hover");
  });

  zone.addEventListener("drop", () => {
    zone.classList.remove("hover");
    zone.innerHTML = ""; 
    zone.appendChild(draggedItem);
  });
});

// VALIDATION
document.getElementById("validate").addEventListener("click", () => {
  let score = 0;

  dropzones.forEach(zone => {
    const correct = zone.getAttribute("data-accept");
    const inside = zone.querySelector(".draggable");

    if (inside && inside.getAttribute("data-match") === correct) {
      zone.classList.add("correct");
      zone.classList.remove("wrong");
      score++;
    } else {
      zone.classList.add("wrong");
      zone.classList.remove("correct");
    }
  });

  document.getElementById("result").textContent =
    score === dropzones.length
      ? "Bravo ! Waad haysaa 🎉"
      : `Score : ${score} / ${dropzones.length}`;
});


/*--------------------------------------------
types of AI and examples end
---------------------------------------------*/
// Accordion behavior
const accordions = document.querySelectorAll(".accordion");

accordions.forEach(acc => {
    const header = acc.querySelector(".accordion-header");
    const content = acc.querySelector(".accordion-content");
    const plus = acc.querySelector(".plus");

    header.addEventListener("click", () => {
        const isOpen = content.style.display === "block";

        // Close all
        document.querySelectorAll(".accordion-content").forEach(c => c.style.display = "none");
        document.querySelectorAll(".plus").forEach(p => p.textContent = "+");

        // Open only if it was closed
        if (!isOpen) {
            content.style.display = "block";
            plus.textContent = "-";
        }
    });
});

// Continue button (next page)
document.getElementById("continueBtn").addEventListener("click", () => {
    window.location.href = "nextpage.html"; // Change to your next file
});
/*-------------------------------------------
types of AI and examples end
--------------------------------------------*/
let selectedLeft = null;
let selectedRight = null;

// Correct answers (left → right)
const correctMatches = {
    generative: "image",
    predictive: "traffic",
    prescriptive: "gps"
};

// When clicking a LEFT card
document.querySelectorAll(".match-left").forEach(left => {
    left.addEventListener("click", () => {

        document.querySelectorAll(".match-left").forEach(l => l.classList.remove("selected"));
        left.classList.add("selected");
        selectedLeft = left;
    });
});

// When clicking a RIGHT card
document.querySelectorAll(".match-right").forEach(right => {
    right.addEventListener("click", () => {

        document.querySelectorAll(".match-right").forEach(r => r.classList.remove("selected"));
        right.classList.add("selected");
        selectedRight = right;

        if (!selectedLeft) return; // must select left first

        // Save the match
        selectedLeft.dataset.match = right.dataset.id;

        // Optional: style the matched pair
        selectedLeft.classList.add("matched");
        right.classList.add("matched");

        // Reset selection
        selectedLeft = null;
        selectedRight = null;
    });
});

// VALIDATION BUTTON
document.getElementById("validate").addEventListener("click", () => {
    let score = 0;

    document.querySelectorAll(".match-left").forEach(left => {
        const leftId = left.dataset.id;
        const matched = left.dataset.match;

        if (correctMatches[leftId] === matched) {
            left.style.borderColor = "#28c76f";  // green = correct
            score++;
        } else {
            left.style.borderColor = "#ff4444";  // red = wrong
        }
    });


});


    /* -----------------------------------------------------
       DRAG AND DROP CARD GAME 
    ----------------------------------------------------- */

    const cards = [
  { text: "Soo jeedin waddo kale si waqti u lumin", type: "prescriptive" },
  { text: "Saadaalinta cimilada berritoole", type: "predictive" },
  { text: "Sawir u bedelid qoraal qoran", type: "generative" },
  { text: "Talo bixin filim kugu haboon, isagoo eegaya waxaad daawatay", type: "predictive" },
  { text: "Abuurista qoraal si madax banaan", type: "generative" },
  { text: "La socoshada jadwalka basaska magaalada", type: "prescriptive" },
  { text: "Dhamaystiridda jumlad email ado qoraaya otomaatig ah", type: "predictive" },
  { text: "Sameynta muusig ama muuqaal ay IA abuurtay", type: "generative" },
  { text: "Soo jeedinta waqtiga ugu habboon ee bilaa samxadaa", type: "prescriptive" },
  { text: "Saadaalinta iibka dukaan toddobaadka soo socda", type: "predictive" },
  { text: "Curinta sheeko cusub oo buug ah", type: "generative" },
  { text: "Doorashada kala horreynta ugu ee gaadho xamuul u geynaaya", type: "prescriptive" }
];

    let cardIndex = 0;

    const cardEl = document.getElementById("card");
    const cardText = document.getElementById("cardText");
    const feedback = document.getElementById("feedback");

    function loadCard() {
        if (cardIndex >= cards.length) {
            cardEl.classList.add("hidden");
            feedback.textContent = "🎉 Hanbalyo, waad dhameysay kaadhadhka!";
            feedback.style.color = "green";
            return;
        }
        cardText.textContent = cards[cardIndex].text;
        cardEl.classList.remove("hidden");
        feedback.textContent = "";
    }

    loadCard();

    cardEl.addEventListener("dragstart", e => {
        e.dataTransfer.setData("type", cards[cardIndex].type);
    });

    const zones = document.querySelectorAll(".zone");

    zones.forEach(zone => {
        zone.addEventListener("dragover", e => {
            e.preventDefault();
            zone.classList.add("dragover");
        });

        zone.addEventListener("dragleave", () => {
            zone.classList.remove("dragover");
        });

        zone.addEventListener("drop", e => {
            zone.classList.remove("dragover");

            const given = e.dataTransfer.getData("type");
            const correct = zone.dataset.type;

            if (given === correct) {
                feedback.style.color = "green";
                feedback.textContent = "✔ Correct !";
                cardIndex++;
                loadCard();
            } else {
                feedback.style.color = "red";
                feedback.textContent = "✘ Incorrect";
            }
        });
    });

});
/* butonvalider IA*/document.addEventListener("DOMContentLoaded", function () {
  const leftItems = document.querySelectorAll(".match-left");
  const rightItems = document.querySelectorAll(".match-right");
  const validateBtn = document.getElementById("validate-ia"); // ✅ FIXED

  let selectedLeft = null;

  // Quand on clique à gauche
  leftItems.forEach(left => {
    left.addEventListener("click", () => {
      leftItems.forEach(l => l.classList.remove("selected"));
      left.classList.add("selected");
      selectedLeft = left;
    });
  });

  // Quand on clique à droite
  rightItems.forEach(right => {
    right.addEventListener("click", () => {
      if (!selectedLeft) return; // rien de sélectionné à gauche

      right.classList.add("paired");
      right.dataset.paired = selectedLeft.dataset.id; // on stocke l'IA choisie
    });
  });

  // Vérification au clic sur VALIDER
  validateBtn.addEventListener("click", () => {
    rightItems.forEach(right => {
      right.classList.remove("correct", "wrong");

      // bonnes réponses
      let correctLeftId = null;
      switch (right.dataset.id) {
        case "image":
          correctLeftId = "generative";
          break;
        case "traffic":
          correctLeftId = "predictive";
          break;
        case "gps":
          correctLeftId = "prescriptive";
          break;
      }

      const userLeftId = right.dataset.paired;

      if (userLeftId && userLeftId === correctLeftId) {
        right.classList.add("correct");
      } else {
        right.classList.add("wrong");
      }
    });
  });
});
/*-------------------------------------------misconceptions end
--------------------------------------------*/
document.addEventListener("DOMContentLoaded", () => {
  const misCards = document.querySelectorAll("#part5 .mis-card");

  misCards.forEach(card => {
    const inner = card.querySelector(".mis-inner");
    const icon = card.querySelector(".mis-icon");

    // Click anywhere on the card face
    inner.addEventListener("click", () => {
      card.classList.toggle("flip");
    });

    // Click on the 🔄 icon
    if (icon) {
      icon.addEventListener("click", (event) => {
        event.stopPropagation(); // Prevent double triggering
        card.classList.toggle("flip");
      });
    }
  });
});
/* -------------------------------------------adeegsga wacan iyo ka xun end   
--------------------------------------------*/  
// NEW flip cards for Part 5
document.querySelectorAll("#part5 .gp-card").forEach(card => {
    const icon = card.querySelector(".gp-icon");
    const inner = card.querySelector(".gp-inner");

    // Flip when the card is clicked
    inner.addEventListener("click", () => {
        card.classList.toggle("flip");
    });

    // Flip when the icon is clicked
    icon.addEventListener("click", (e) => {
        e.stopPropagation(); // Prevent double-trigger
        card.classList.toggle("flip");
    });
});



/*------------------------------------------- 
Ia and life qouetidien end
--------------------------------------------*/
// Slides content
const images = [
    "images/Qouetidien/maison.png",
    "images/Qouetidien/meteo.png",
"images/Qouetidien/commerce.png", 
    "images/Qouetidien/banque.png",
    "images/Qouetidien/espace-public.png",
    "images/Qouetidien/securite.png",
    "images/Qouetidien/transport-public.png",
    "images/Qouetidien/sante.png",
    "images/Qouetidien/logistique.png",
    "images/Qouetidien/finance.png",
    "images/Qouetidien/education.png",
    "images/Qouetidien/industrie.png",
    "images/Qouetidien/environnement.png"
];

const titles = [
    "maison",
    "Météo",
"commerce",
"Banque",
"Espace public",
"sécurité",
"Transport public",
    "Santé",
    "Transport",
    "Finance",
    "Éducation",
    "Industrie",
    "Environnement"
];

const descriptions = [
     "Netflex, Alexa, Yoto",
  "Saadaalinta hawada",
  "Soo jeedin iibsi iyo robot kula hadli kara",
  "Joojinta xatooyo ama adeegsi xaddhaaf ah",
  "Kala soocidda qashinka, u yeedhida gaadhiga qaada",
  "Kaamirooyin caqli leh, oo ilaaliya amniga",
  "La socoshada jadwalka gaadiidka dadweynaha",
  "Baadhitaan caafimaad, falanqaynta sawirrada Xray",
  "Baabuur is-wada, iyo la socoshada samxada iwm",
  "xallinta, xisaabinta iyo falanqaynta khataraha",
  "Soo koobid, leylisyo iyo fududeynta waxbarashada",
  "Robotyo, ka shaqeeya beeraha iyo warshadaha",
  "Mareynta iyo maamulka tamarta iyo cimilada"
];

let index = 0;

// Elements
const img = document.getElementById("slideImg");
const title = document.getElementById("slideTitle");
const desc = document.getElementById("slideDesc");

// Update slide
function updateSlide() {
    img.src = images[index];
    title.textContent = titles[index];
    desc.textContent = descriptions[index];

    // Update dots
    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

// Arrows
document.getElementById("next").addEventListener("click", () => {
    index = (index + 1) % images.length;
    updateSlide();
});

document.getElementById("prev").addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    updateSlide();
});
/*-------------------------------------------
sources list end
--------------------------------------------*/
// List of your 7 sources
const sources = [
  {
    name: "Digital Cleanup Day",
    url: "https://www.digitalcleanupday.org/",
    logo: "images/sources/digitalcleanupday.png"
  },
  {
    name: "Deuse",
    url: "https://www.deuse.be/",
    logo: "images/sources/deuse.png"
  },
  {
    name: "Digital Wallonia",
    url: "https://www.digitalwallonia.be/",
    logo: "images/sources/digitalwallonia.png"
  },
  {
    name: "123 Digit",
    url: "https://www.123digit.be/",
    logo: "images/sources/123digit.png"
  },
  {
    name: "Technofutur",
    url: "https://technofuturtic.be/",
    logo: "images/sources/technofutur.png"
  },
  {
    name: "Digital Lab",
    url: "https://www.digitallab.be/fr/",
    logo: "images/sources/digitallab.png"
  },
    {
    name: "digital city",
    url: "https://digitalcity.brussels/fr",
    logo: "images/sources/digitalcity.png"
  },
    {
    name: "Vaia",
    url: "https://www.vaia.be/nl/",
    logo: "images/sources/vaia.png"
    }
];

// Target the container
const listContainer = document.getElementById("sourcesList");

// Generate HTML with JS
sources.forEach(source => {
  const item = document.createElement("div");
  item.classList.add("source-item");

  item.innerHTML = `
    <img src="${source.logo}" alt="${source.name} Logo">
    <a href="${source.url}" target="_blank">${source.name}</a>
  `;

  listContainer.appendChild(item);
});
/*quez*/
