(function () {
  // ---------- CERTIFICATES ARRAY (DATA) ----------
  const certificatesData = [
    {
      title: "Javascript Specialist",
      issuer: "Certiport",
      year: "December 2025",
      image: "./assets/images/certiport.jpeg", 
      alt: "JavaScript certification",
    },
    {
      title: "Mern Stack Developer",
      issuer: "Corvit Networking Lahore",
      year: "December 2025",
      image:
        "assets/images/corvit.jpeg", 
      placeholder: true,
    },
    {
      title: "Automate Everything With Python",
      issuer: "Udemy",
      year: "August 2024",
      image:
        "assets/images/automate_everything_with_python.jpg", 
      placeholder: true,
    },
    {
      title: "Intro to Programming",
      issuer: "Kaggle",
      year: "March 2024",
      image:
        "assets/images/intro_to_programming.png", 
      placeholder: true,
    },
    {
      title: "Pandas",
      issuer: "Kaggle",
      year: "March 2024",
      image:
        "assets/images/pandas.png", 
      placeholder: true,
    },
    {
      title: "Front End Development - HTML",
      issuer: "Great Learning",
      year: "Feburary 2024",
      image:
        "assets/images/frontend_html.jpg", 
      placeholder: true,
    },
    {
      title: "HTML Attribute and Tags",
      issuer: "Great Learning",
      year: "Feb 2024",
      image:
        "assets/images/html_attribute_and_tags.jpg",
      placeholder: true,
    },
    {
      title: "Basic of Python data wrangling",
      issuer: "Great Learning",
      year: "January 2024",
      image:
        "assets/images/basics_of_python_data wrangling.jpg",
      placeholder: true,
    },
    
  ];

  // Helper: generate placeholder SVG as data URI
  function generatePlaceholderSVG(titleHint = "certificate") {
    const short =
      titleHint.length > 20 ? titleHint.substring(0, 18) + "…" : titleHint;
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 70'%3E%3Crect width='100' height='70' fill='%23dbe8fc' rx='6' ry='6'/%3E%3Ctext x='12' y='38' font-family='system-ui, sans-serif' font-size='9' fill='%231e3f66' font-weight='500'%3E📄 ${short}%3C/text%3E%3Ctext x='12' y='52' font-family='system-ui' font-size='7' fill='%233b6bb0'%3Eclick to view%3C/text%3E%3C/svg%3E`;
  }

  const gridContainer = document.getElementById("certGridContainer");
  const counterSpan = document.getElementById("certCounter");
  const inlineCountSpan = document.getElementById("inlineCount");

  // We'll store each certificate's data on the card element for lightbox
  let cardsHTML = "";

  certificatesData.forEach((cert, index) => {
    let imgSrc = "";
    const imgAlt = cert.alt || cert.title;

    if (cert.image) {
      imgSrc = cert.image;
    } else {
      imgSrc = generatePlaceholderSVG(cert.title);
    }

    // Use data attributes to pass info to lightbox
    cardsHTML += `
        <div class="cert-card" data-index="${index}" data-img="${imgSrc}" data-title="${cert.title}" data-issuer="${cert.issuer}" data-year="${cert.year}">
          <div class="cert-image">
            <img src="${imgSrc}" alt="${imgAlt}" class="placeholder-img" style="background:white; max-width:100%; max-height:100%; object-fit:contain;">
          </div>
          <div class="cert-info">
            <div class="cert-title">${cert.title}</div>
            <div class="cert-meta">
              <i>${cert.issuer}</i>
              <span>${cert.year}</span>
            </div>
          </div>
        </div>
      `;
  });

  gridContainer.innerHTML = cardsHTML;

  // update counters
  const count = certificatesData.length;
  counterSpan.textContent = count + " items";
  inlineCountSpan.textContent = count;

  // ---------- LIGHTBOX LOGIC ----------
  const lightboxOverlay = document.getElementById("lightboxOverlay");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxMeta = document.getElementById("lightboxMeta");

  // Attach click listeners to all cards
  document.querySelectorAll(".cert-card").forEach((card) => {
    card.addEventListener("click", function (e) {
      // Get data from attributes
      const imgSrc = this.dataset.img;
      const title = this.dataset.title;
      const issuer = this.dataset.issuer;
      const year = this.dataset.year;

      if (imgSrc) {
        lightboxImg.src = imgSrc;
        lightboxTitle.textContent = title;
        lightboxMeta.textContent = `${issuer} · ${year}`;
        lightboxOverlay.style.display = "flex";
      }
    });
  });

  // Make close function global (used by onclick)
  window.closeLightbox = function (event) {
    if (
      event.target === lightboxOverlay ||
      event.target.classList.contains("lightbox-close")
    ) {
      lightboxOverlay.style.display = "none";
    }
  };

  // Optional: close with Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightboxOverlay.style.display === "flex") {
      lightboxOverlay.style.display = "none";
    }
  });
})();
