const lessonText = {
  1: {
    title: "Pierwszy dzień",
    text: "Rozejrzyj się po świecie. Zbierz drewno i przygotuj schronienie."
  },
  2: {
    title: "Budowanie domu",
    text: "Wybierz miejsce i zbuduj ściany, dach, drzwi oraz okna."
  },
  3: {
    title: "Surowce",
    text: "Poznaj drewno, kamień, żelazo i diamenty."
  },
  4: {
    title: "Uprawy",
    text: "Przygotuj ziemię i posadź nasiona."
  },
  5: {
    title: "Zwierzęta",
    text: "Poznaj zwierzęta i zbuduj dla nich zagrodę."
  }
};

function startMinecraftLessons() {
  const content = document.getElementById("lessonContent");
  const buttons = document.querySelectorAll("[data-lesson]");
  if (!content || buttons.length === 0) return;

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const lesson = lessonText[button.dataset.lesson];
      if (!lesson) return;

      const heading = document.createElement("h2");
      heading.textContent = lesson.title;
      const paragraph = document.createElement("p");
      paragraph.textContent = lesson.text;
      content.replaceChildren(heading, paragraph);
    });
  });
}

document.addEventListener("DOMContentLoaded", startMinecraftLessons);
