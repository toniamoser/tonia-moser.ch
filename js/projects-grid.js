// Baut die vier Projektkacheln mit den bestehenden CSS-Klassen auf.
(() => {
  const grid = document.querySelector('#projects-grid');
  if (!grid || !Array.isArray(window.portfolioProjects)) return;
  grid.replaceChildren();
  window.portfolioProjects.forEach(project => {
    const link = document.createElement('a');
    link.className = 'project-tile';
    link.href = project.link;
    const img = document.createElement('img');
    img.className = 'project-tile__image';
    img.src = project.image;
    img.alt = project.title.replace(/<br\s*\/?\s*>/gi, ' ').replace(/<[^>]+>/g, '');
    const overlay = document.createElement('div');
    overlay.className = 'project-tile__overlay';
    const heading = document.createElement('h3');
    heading.className = 'project-tile__title';
    heading.innerHTML = project.title; // Die Projekttitel werden nur in projects.js gepflegt.
    overlay.append(heading);
    link.append(img, overlay);
    grid.append(link);
  });
})();