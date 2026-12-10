(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion) {
    document.documentElement.classList.add("js-motion");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  }

  const navLinks = [...document.querySelectorAll(".nav-links a[href^='#']")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  const menuToggle = document.getElementById("menu-toggle");
  if (menuToggle) {
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => { menuToggle.checked = false; });
    });
  }

  const worlds = [
    {
      id: "aurelis",
      name: "Aurelis",
      title: "AURELIS",
      number: "01",
      label: "ARID · RUINED",
      kind: "LOST DESERT",
      description: "Golden dunes hide the capital of a vanished empire. The signal is strongest beneath the old city.",
      condition: "Dry / arid",
      anomaly: "Buried signal",
      href: "24-aurelis.html"
    },
    {
      id: "vydris",
      name: "Vydris",
      title: "VYDRIS",
      number: "02",
      label: "CRYOGENIC · OCEANIC",
      kind: "FROZEN OCEAN",
      description: "A frozen ocean world sealed beneath ancient ice. Something moves below the surface—and answers the signal.",
      condition: "Frozen / oceanic",
      anomaly: "Signal beneath ice",
      href: "24-vydris.html"
    },
    {
      id: "krypton",
      name: "Krypton",
      title: "KRYPTON",
      number: "03",
      label: "EXTREME · UNSTABLE",
      kind: "VOLCANIC FRONTIER",
      description: "Tectonic storms redraw this volcanic frontier every cycle. The newest tremors have uncovered something old.",
      condition: "Volcanic / unstable",
      anomaly: "Tectonic activity",
      href: "24-krypton.html"
    },
    {
      id: "elysium",
      name: "Elysium",
      title: "ELYSIUM",
      number: "04",
      label: "BIOSPHERE · UNCHARTED",
      kind: "OVERGROWN WILD",
      description: "An immense living biosphere reshapes itself around every visitor. Its oldest growth follows the signal.",
      condition: "Lush / uncharted",
      anomaly: "Responsive biosphere",
      href: "24-elysium.html"
    }
  ];

  function makeAtlas() {
    const section = document.createElement("section");
    section.className = "atlas-section destination-atlas-section section-pad";
    section.id = "world-atlas";
    section.setAttribute("aria-labelledby", "atlas-section-title");
    section.innerHTML = `
      <div class="section-shell">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="section-number">NEXT TRANSMISSION</span> Choose your landing</p>
            <h2 id="atlas-section-title">THE FRONTIER<br><span>IS YOURS.</span></h2>
          </div>
          <p class="section-intro">Four worlds. Four different ways to follow the signal. Select a destination to turn the globe and chart your next expedition.</p>
        </div>
        <div class="world-atlas" data-world-atlas data-world="aurelis">
          <div class="atlas-scene" aria-hidden="true">
            <div class="atlas-orbit atlas-orbit-one"></div>
            <div class="atlas-orbit atlas-orbit-two"></div>
            <div class="atlas-globe">
              <div class="atlas-globe-surface">
                <span class="atlas-world-image atlas-world-image-aurelis"></span>
                <span class="atlas-world-image atlas-world-image-vydris"></span>
                <span class="atlas-world-image atlas-world-image-krypton"></span>
                <span class="atlas-world-image atlas-world-image-elysium"></span>
              </div>
              <span class="atlas-globe-pin"></span>
              <span class="atlas-globe-shine"></span>
            </div>
            <span class="atlas-coordinate atlas-coordinate-top">SECTOR 09 / DEEP SPACE</span>
            <span class="atlas-coordinate atlas-coordinate-bottom">SIGNAL LOCKED <i></i> 09.84</span>
          </div>
          <div class="atlas-console">
            <div class="atlas-world-copy" aria-live="polite">
              <p class="atlas-world-kicker" data-atlas-kicker></p>
              <h3 data-atlas-name></h3>
              <p class="atlas-world-description" data-atlas-description></p>
              <div class="atlas-readouts">
                <div><span>CONDITIONS</span><strong data-atlas-condition></strong></div>
                <div><span>ANOMALY</span><strong data-atlas-anomaly></strong></div>
              </div>
              <a class="button button-primary atlas-land-button" data-atlas-link href="#">Land on this world <span aria-hidden="true">↗</span></a>
            </div>
            <div class="atlas-levels" role="group" aria-label="Choose a world">
              ${worlds.map((world) => `
                <button class="atlas-level" type="button" data-world-choice="${world.id}" aria-pressed="false">
                  <span>${world.number}</span><b>${world.name}</b><i>${world.kind}</i>
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `;
    return section;
  }

  if (document.body.classList.contains("destination-page")) {
    const main = document.querySelector(".destination-scene");
    if (main) main.after(makeAtlas());
  }

  const atlas = document.querySelector("[data-world-atlas]");
  if (!atlas) return;

  const choiceButtons = [...atlas.querySelectorAll("[data-world-choice]")];
  const name = atlas.querySelector("[data-atlas-name]");
  const kicker = atlas.querySelector("[data-atlas-kicker]");
  const description = atlas.querySelector("[data-atlas-description]");
  const condition = atlas.querySelector("[data-atlas-condition]");
  const anomaly = atlas.querySelector("[data-atlas-anomaly]");
  const link = atlas.querySelector("[data-atlas-link]");

  function findWorld(id) {
    return worlds.find((world) => world.id === id);
  }

  let selectedIndex = worlds.findIndex((world) => world.id === atlas.dataset.world);
  if (selectedIndex < 0) selectedIndex = 0;

  function selectWorld(id) {
    const nextIndex = worlds.findIndex((world) => world.id === id);
    if (nextIndex < 0) return;

    selectedIndex = nextIndex;

    const world = worlds[selectedIndex];
    atlas.dataset.world = world.id;
    kicker.textContent = `${world.number} / ${world.label}`;
    name.textContent = world.title;
    description.textContent = world.description;
    condition.textContent = world.condition;
    anomaly.textContent = world.anomaly;
    link.href = world.href;
    link.firstChild.textContent = `Land on ${world.name} `;
    choiceButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.worldChoice === world.id));
    });
  }

  const pathWorld = location.pathname.match(/24-(aurelis|vydris|krypton|elysium)\.html$/i);
  const currentWorld = pathWorld ? findWorld(pathWorld[1].toLowerCase()) : null;
  selectWorld(currentWorld ? currentWorld.id : atlas.dataset.world);

  choiceButtons.forEach((button) => {
    button.addEventListener("click", () => selectWorld(button.dataset.worldChoice));
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (selectedIndex + direction + worlds.length) % worlds.length;
      choiceButtons[nextIndex].focus();
      selectWorld(worlds[nextIndex].id);
    });
  });
})();
