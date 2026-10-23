// js/more-projects.js
gsap.registerPlugin(ScrollTrigger);

(() => {
  const section = document.querySelector("#more-projects");
  if (!section) return;

  const cards   = [ ...section.querySelectorAll(".mp-card--left, .mp-card--right") ];
  const sticker = section.querySelector(".more-projects__sticker");

  // Projekt-IDs stehen am <section>-Element als data-projects="id1,id2".
  const selected = (section.dataset.projects || '').split(',').map(id => id.trim());
  const allProjects = window.portfolioProjects || [];
  cards.forEach((card, index) => {
    const project = allProjects.find(item => item.id === selected[index]);
    if (!project) return;
    card.href = project.link;
    const image = card.querySelector('.mp-card__media img');
    const label = card.querySelector('.mp-card__label');
    const plainTitle = project.title.replace(/<br\s*\/?\s*>/gi, ' ').replace(/<[^>]+>/g, '');
    card.setAttribute('aria-label', plainTitle);
    if (image) { image.src = project.image; image.alt = plainTitle; }
    if (label) label.innerHTML = project.title;
  });


  // Cards pop-in
  gsap.fromTo(
    cards,
    { y: 80, opacity: 0, scale: 0.92 },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      stagger: 0.18,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section,
        start: "top 70%",   // ✅ später → erst sichtbar & dann pop
        once: true
      }
    }
  );

  // Sticker nur leicht „poppen“, aber Sichtbarkeit kommt aus CSS
if (sticker) {
  gsap.from(
    sticker,
    {
      scale: 0.7,
      y: 12,
      duration: 0.9,
      delay: 0.25,
      ease: "back.out(1.9)",
      scrollTrigger: {
        trigger: section,
        start: "top 70%",   // ungefähr wie die Karten
        once: true
      }
    }
  );
}
})();