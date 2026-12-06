// Keshaw Sinha — portfolio interactions

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Reveal sections gently as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Subtle cursor glow on devices with a fine pointer.
const cursorGlow = document.querySelector(".cursor-glow");
if (window.matchMedia("(pointer: fine)").matches && cursorGlow) {
  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

// Project brief dialog. These are starter briefs, not claims of completed work.
const projectBriefs = {
  camera: {
    kicker: "01 / MECHANISM DESIGN",
    title: "Camera Motion Mechanism",
    description: "Develop a controlled camera support mechanism with planar translation and single-axis rotation. Document the design intent, constraints, motion study and the reasoning behind the chosen mechanism.",
    items: [
      "Define payload, travel range, rotation range and stability requirements.",
      "Show CAD parts, assembly, joints and key dimensions.",
      "Explain the kinematic model and MATLAB/Simulink approach.",
      "Add motion plots, limitations and next design iteration."
    ]
  },
  fea: {
    kicker: "02 / CAE",
    title: "Component Stress Analysis",
    description: "Use finite element analysis to study how a mechanical component responds to defined loading and support conditions. Compare simulation outputs with hand calculations wherever possible.",
    items: [
      "State material properties, geometry, loads and boundary conditions.",
      "Show mesh settings and a mesh-convergence check.",
      "Present stress and deformation plots with units.",
      "Compare against analytical estimates and discuss assumptions."
    ]
  },
  enclosure: {
    kicker: "03 / PRODUCT DESIGN",
    title: "Sheet Metal Enclosure",
    description: "Design a sheet-metal chassis and lid with manufacturability in mind. Explain how material thickness, bend allowance, fasteners and clearances influence the design.",
    items: [
      "Show the folded model, flat pattern and engineering drawing.",
      "Specify material, thickness, bend radius and tolerances.",
      "Explain fastening, access and assembly sequence.",
      "Include a bill of materials and manufacturing considerations."
    ]
  }
};

const dialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogKicker = document.querySelector("#dialog-kicker");
const dialogDescription = document.querySelector("#dialog-description");
const dialogList = document.querySelector("#dialog-list");

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const brief = projectBriefs[button.dataset.project];
    if (!brief || !dialog) return;
    dialogKicker.textContent = brief.kicker;
    dialogTitle.textContent = brief.title;
    dialogDescription.textContent = brief.description;
    dialogList.replaceChildren(...brief.items.map((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    }));
    dialog.showModal();
  });
});

document.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("#year").textContent = new Date().getFullYear();
