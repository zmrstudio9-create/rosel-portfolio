// CASE STUDIES DATA
    const CASE_STUDIES = {
      nexus: {
        title: "Nexus Generative Brand System",
        category: "Generative Brand Identity",
        client: "Nexus Machine Cognition (Tokyo / Berlin)",
        year: "2025 (8 Months)",
        role: "Visual Director & Lead Type Designer",
        disciplines: "3D Typography, Identity System, Motion",
        challenge: "Nexus needed to break away from sterile, repetitive AI tropes (blue gradients and synthetic nodes) and create an authoritative visual language capturing their breakthrough in quantum probabilistic neural networks.",
        solution: "We built an algorithmic visual identity anchored by a proprietary 3D monospace variable typeface that dynamically alters its kerning and dimensional extrusion based on system computational load. The visual language evokes brutalist architecture meets ethereal mathematical precision.",
        colors: [
          { hex: "#0b0b0d", name: "Obsidian Core" },
          { hex: "#d9ff00", name: "Electric Lime" },
          { hex: "#1e2410", name: "Deep Viridian" },
          { hex: "#f3f3f3", name: "Pure Signal" }
        ],
        deliverables: [
          "Proprietary 3D Generative Typeface with 6 variable axes",
          "Comprehensive 180-page Brand Guidelines & Digital Token Library",
          "Procedural web animations and interactive WebGL canvas modules",
          "Physical launch collateral on custom-milled carbon fiber substrates"
        ],
        artworkSvg: `
          <svg viewBox="0 0 600 380" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="mNexus" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#d9ff00"/>
                <stop offset="100%" stop-color="#00ffff" stop-opacity="0.2"/>
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="#0d0f0c"/>
            <circle cx="300" cy="190" r="130" fill="none" stroke="url(#mNexus)" stroke-width="2" stroke-dasharray="12 6"/>
            <ellipse cx="300" cy="190" rx="200" ry="80" fill="none" stroke="#d9ff00" stroke-width="1.5" stroke-opacity="0.4" transform="rotate(-25 300 190)"/>
            <text x="300" y="200" font-family="'Syne', sans-serif" font-size="46" font-weight="800" fill="#f3f3f3" text-anchor="middle" letter-spacing="8">NEXUS</text>
            <text x="300" y="240" font-family="'Space Grotesk', monospace" font-size="12" fill="#d9ff00" text-anchor="middle" letter-spacing="4">ALGORITHMIC IDENTITY SUITE</text>
          </svg>
        `
      },
      aura: {
        title: "Aura Tactile Packaging Architecture",
        category: "Luxury Packaging Redesign",
        client: "Aura Botanical Labs (Stockholm)",
        year: "2024 (6 Months)",
        role: "Senior Packaging & Identity Director",
        disciplines: "Structural Packaging, Material Sourcing, Typography",
        challenge: "Aura is a high-altitude Nordic botanical skincare atelier whose legacy packaging failed to convey their extreme ingredient purity and architectural laboratory rigor.",
        solution: "Engineered an unboxing ritual centered on raw tactile finishes: custom fluted amber apothecary glass, blind-embossed recycled mycelium pulp cartons, and an austere typographic grid pairing a high-contrast serif with Swiss modernist numerals.",
        colors: [
          { hex: "#14110f", name: "Peat Soil" },
          { hex: "#e8c89b", name: "Nordic Amber" },
          { hex: "#f5ede3", name: "Raw Cotton" },
          { hex: "#52463d", name: "Bark Umber" }
        ],
        deliverables: [
          "Custom dieline specifications for 14 primary and secondary vessels",
          "Tactile foil stamping and blind debossing print toolings",
          "FSC-certified sustainable substrate specification ledger",
          "Flagship boutique visual merchandising guidelines"
        ],
        artworkSvg: `
          <svg viewBox="0 0 500 380" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#14110f"/>
            <rect x="180" y="90" width="140" height="220" rx="14" fill="#2a231d" stroke="#e8c89b" stroke-width="1"/>
            <rect x="200" y="140" width="100" height="120" fill="#f5ede3" rx="2"/>
            <text x="250" y="175" font-family="'Syne', serif" font-size="16" font-weight="800" fill="#14110f" text-anchor="middle" letter-spacing="3">AURA</text>
            <text x="250" y="200" font-family="'Space Grotesk', monospace" font-size="7" fill="#52463d" text-anchor="middle" letter-spacing="2">APOTHECARY 50ML</text>
          </svg>
        `
      },
      obsidian: {
        title: "Obsidian Spatial Audio Brand System",
        category: "Hardware & Sound Identity",
        client: "Obsidian Acoustic Labs (London)",
        year: "2024 (5 Months)",
        role: "Creative Director",
        disciplines: "Hardware UI/UX, Identity, Sound Branding",
        challenge: "Introducing a revolutionary spatial audio transducer to audiophiles and studio mix engineers required a brand language that felt physical, acoustically exact, and uncompromisingly dark.",
        solution: "Crafted a sonic and visual identity rooted in soundwave propagation patterns and brutalist tactile controls. The icon system and hardware laser etchings were calibrated with mathematical fidelity to sonic resonance chambers.",
        colors: [
          { hex: "#08080a", name: "Obsidian Matte" },
          { hex: "#d9ff00", name: "Sonar Frequency" },
          { hex: "#1f1f2a", name: "Acoustic Foam" },
          { hex: "#9ea3ae", name: "Beryllium Silver" }
        ],
        deliverables: [
          "Hardware chassis laser-etch typography guidelines",
          "Digital spatial audio application interface system (Mac/iOS)",
          "120-second cinematic product reveal film direction",
          "Audio mnemonic sonic branding system"
        ],
        artworkSvg: `
          <svg viewBox="0 0 500 380" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#08080a"/>
            <circle cx="250" cy="190" r="110" fill="none" stroke="#d9ff00" stroke-width="1.5" stroke-dasharray="4 4"/>
            <circle cx="250" cy="190" r="50" fill="#171720" stroke="#f3f3f3" stroke-width="2"/>
            <text x="250" y="197" font-family="'Syne', sans-serif" font-size="18" font-weight="800" fill="#ffffff" text-anchor="middle" letter-spacing="4">OBSIDIAN</text>
          </svg>
        `
      },
      vogue: {
        title: "Vogue Noir: Editorial Monograph",
        category: "Editorial Art Direction",
        client: "Vogue Noir Editions (Paris / NYC)",
        year: "2023 (4 Months)",
        role: "Editorial Art Director & Typographer",
        disciplines: "Publication Design, Art Direction, Print Craft",
        challenge: "Designing a limited-edition 300-page hardcover monograph showcasing avant-garde couture designers who use shadow as their primary medium.",
        solution: "Established a radical asymmetric layout system that inverts standard margin conventions, employing custom dramatic display type with razor-sharp serifs, paired with deep carbon black printing and metallic silver silk screening.",
        colors: [
          { hex: "#0a0708", name: "Carbon Noir" },
          { hex: "#ff5500", name: "Vivid Cadmium" },
          { hex: "#f3f3f3", name: "Chalk White" },
          { hex: "#221a1d", name: "Velvet Shadow" }
        ],
        deliverables: [
          "Complete 300-page editorial monograph pagination and grid design",
          "Custom editorial headline typeface 'Noir Brut'",
          "Hardcover fabric binding with hot foil silver stamped spine",
          "Exhibition catalog and launch poster series"
        ],
        artworkSvg: `
          <svg viewBox="0 0 600 380" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#0a0708"/>
            <rect x="50" y="40" width="500" height="300" fill="none" stroke="#ff5500" stroke-width="1"/>
            <text x="90" y="110" font-family="'Syne', serif" font-size="44" font-weight="800" fill="#f3f3f3">VOGUE NOIR</text>
            <text x="90" y="150" font-family="'Space Grotesk', monospace" font-size="12" fill="#ff5500" letter-spacing="3">ISSUE XLVIII • THE MONOLITHIC HORIZON</text>
          </svg>
        `
      },
      monolith: {
        title: "Monolith Spatial Wayfinding & Signage",
        category: "Spatial Branding & Wayfinding",
        client: "Monolith Architecture Group (Zurich)",
        year: "2024 (7 Months)",
        role: "Visual Director & Environmental Designer",
        disciplines: "Spatial Wayfinding, Monolithic Signage, Identity",
        challenge: "Monolith's new 45,000 sq meter concrete headquarters required a wayfinding and environmental graphics program that complemented raw architectural concrete without cluttering the spatial silence.",
        solution: "Formulated a subterranean coordinate system embedded directly into board-formed concrete walls using sandblasted typographic reliefs and CNC-milled matte black anodized aluminum plates.",
        colors: [
          { hex: "#0e1017", name: "Basalt Dark" },
          { hex: "#d9ff00", name: "Accent Signal" },
          { hex: "#8e9bb0", name: "Concrete Slate" },
          { hex: "#2a303f", name: "Monolith Steel" }
        ],
        deliverables: [
          "Complete environmental wayfinding master plan for 5 building wings",
          "350+ sign schedules, material fabrication drawings, and tactile icons",
          "Interactive digital kiosk layout and wayfinding application",
          "Architectural monograph documenting the construction and identity"
        ],
        artworkSvg: `
          <svg viewBox="0 0 600 380" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#0e1017"/>
            <polygon points="300,70 420,140 420,300 300,230" fill="#1e232e" stroke="#d9ff00" stroke-width="1.5"/>
            <polygon points="300,70 180,140 180,300 300,230" fill="#141720" stroke="rgba(255,255,255,0.2)"/>
            <text x="300" y="340" font-family="'Syne', sans-serif" font-size="28" font-weight="800" fill="#ffffff" text-anchor="middle" letter-spacing="4">MONOLITH</text>
          </svg>
        `
      }
    };

    // DOM ELEMENTS
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    const siteHeader = document.getElementById('siteHeader');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const workCards = document.querySelectorAll('.work-card');
    const emailCopyBtn = document.getElementById('emailCopyBtn');
    const emailDisplay = document.getElementById('emailDisplay');
    const copyBtnText = document.getElementById('copyBtnText');
    const heroEmailPill = document.getElementById('heroEmailPill');
    const heroEmailText = document.getElementById('heroEmailText');
    const heroCopyTag = document.getElementById('heroCopyTag');
    const toastNotice = document.getElementById('toastNotice');
    const toastMessage = document.getElementById('toastMessage');
    const caseStudyModal = document.getElementById('caseStudyModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const localTimeDisplay = document.getElementById('localTimeDisplay');

    // 1. CUSTOM MOUSE CURSOR
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorDot) {
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
      }
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      if (cursorRing) {
        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;
      }
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    // Hover effect on interactive elements
    const hoverables = document.querySelectorAll('a, button, .work-card, .skill-card-item, .profile-avatar-wrap, .profile-email-badge');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });

    // 2. HEADER SCROLL STATE
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    });

    // 3. MOBILE DRAWER TOGGLE
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenuBtn.classList.toggle('open');
      mobileDrawer.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-drawer-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('open');
        mobileDrawer.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // 4. WORK CATEGORY FILTERING
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');

        workCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filterValue === 'all' || (category && category.includes(filterValue))) {
            card.style.display = 'flex';
            card.style.opacity = '0';
            setTimeout(() => {
              card.style.transition = 'opacity 0.35s ease';
              card.style.opacity = '1';
            }, 30);
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // 5. COPY EMAIL TO CLIPBOARD WITH TOAST
    function showToast(msg) {
      toastMessage.textContent = msg;
      toastNotice.classList.add('show');
      setTimeout(() => {
        toastNotice.classList.remove('show');
      }, 3200);
    }

    function copyToClipboard(emailStr, targetLabel) {
      navigator.clipboard.writeText(emailStr).then(() => {
        if (targetLabel) targetLabel.textContent = "Copied!";
        showToast(`Copied "${emailStr}" to clipboard.`);
        setTimeout(() => {
          if (targetLabel) targetLabel.textContent = "Copy";
        }, 2500);
      }).catch(() => {
        showToast(`Email: ${emailStr}`);
      });
    }

    if (emailCopyBtn) {
      emailCopyBtn.addEventListener('click', () => {
        copyToClipboard('rozelpo@gmail.com', copyBtnText);
      });
    }

    if (heroEmailPill) {
      heroEmailPill.addEventListener('click', () => {
        copyToClipboard('rozelpo@gmail.com', heroCopyTag);
      });
    }

    // 6. CASE STUDY MODAL DRAWER
    function openCaseStudy(projectId) {
      const project = CASE_STUDIES[projectId];
      if (!project) return;

      document.getElementById('modalCategoryPill').textContent = project.category;
      document.getElementById('modalProjectTitle').textContent = project.title;
      document.getElementById('modalClient').textContent = project.client;
      document.getElementById('modalYear').textContent = project.year;
      document.getElementById('modalRole').textContent = project.role;
      document.getElementById('modalDisciplines').textContent = project.disciplines;
      document.getElementById('modalChallenge').textContent = project.challenge;
      document.getElementById('modalSolution').textContent = project.solution;

      document.getElementById('modalArtworkContainer').innerHTML = project.artworkSvg;

      const paletteContainer = document.getElementById('modalPalette');
      paletteContainer.innerHTML = project.colors.map(c => `
        <div class="swatch-item">
          <div class="swatch-color" style="background-color: ${c.hex}"></div>
          <span class="swatch-label">${c.name}</span>
          <span class="swatch-label" style="opacity: 0.6;">${c.hex}</span>
        </div>
      `).join('');

      const deliverablesContainer = document.getElementById('modalDeliverables');
      deliverablesContainer.innerHTML = project.deliverables.map(item => `
        <li style="margin-bottom: 0.5rem;">${item}</li>
      `).join('');

      caseStudyModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeCaseStudy() {
      caseStudyModal.classList.remove('active');
      document.body.style.overflow = '';
    }

    modalCloseBtn.addEventListener('click', closeCaseStudy);
    caseStudyModal.addEventListener('click', (e) => {
      if (e.target === caseStudyModal) {
        closeCaseStudy();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && caseStudyModal.classList.contains('active')) {
        closeCaseStudy();
      }
    });

    // 7. REAL-TIME CLOCK (GMT+7)
    function updateClock() {
      try {
        const now = new Date();
        const options = { 
          timeZone: 'Asia/Bangkok', 
          hour: '2-digit', 
          minute: '2-digit', 
          second: '2-digit', 
          hour12: false 
        };
        const timeString = new Intl.DateTimeFormat([], options).format(now);
        if (localTimeDisplay) {
          localTimeDisplay.innerHTML = `<span class="pulse-dot"></span> LOCAL TIME: ${timeString} (GMT+7)`;
        }
      } catch (err) {
        // Fallback
      }
    }
    setInterval(updateClock, 1000);
    updateClock();

    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // Proficiency bar animation on scroll
    const profBars = document.querySelectorAll('.skill-prof-fill');
    const profObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          profObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    profBars.forEach(bar => profObserver.observe(bar));
