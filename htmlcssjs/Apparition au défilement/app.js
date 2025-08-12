window.onload = () => {
  // On charge la page, on ajoute un écouteur d'événement pour le scroll
  let sections = document.querySelectorAll("section");
  // on va chercher la div scroll-icons
  let icons = document.querySelector(".scroll-icons");
  //
  let observer = new IntersectionObserver(
    (observables) => {
      for (let observable of observables) {
        if (observable.intersectionRatio > 0.5) {
          let circles = document.querySelectorAll(".scroll-icons .circle");

          // On enlève la classe active de toutes les icônes
          for (let circle of circles) {
            circle.classList.remove("active");
          }
          // On ajoute la classe active à l'icône correspondant à la section visible
          let circle = document.querySelector(`
            [data-id="${observable.target.id}"]`);
          console.log(circle);
          circle.classList.add("active");
        }
      }
    },
    {
      threshold: [0.5], // On déclenche l'événement quand 50% de la section est visible
    }
  );

  sections.forEach((section, index) => {
    // On crée une icône pour chaque section
    // On crée un élément div pour l'icône
    let icon = document.createElement("div");
    // On ajoute une classe à l'icône

    icon.classList.add("circle");
    // On ajoute un attribut data-id à l'icône pour stocker l'index de la section
    if (index === 0) {
      icon.classList.add("active");
    }
    icon.dataset.id = section.id; // On stocke l'index de la section dans l'icône

    icons.appendChild(icon); // On ajoute l'icône à la div scroll-icons

    observer.observe(section); // On observe la section avec l'observer
  });
};
