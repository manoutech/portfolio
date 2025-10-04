   // Effet machine à écrire
      
  const texts = ["je suis Ngos Manuella", "Développeur web", "Basée à Douala"];
  let index = 0;
  let charIndex = 0;
  const typingElement = document.getElementById("typing");

  function type() {
    if (charIndex < texts[index].length) {
      typingElement.textContent += texts[index].charAt(charIndex);
      charIndex++;
      setTimeout(type, 150);
    } else {
      setTimeout(erase, 2000);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typingElement.textContent = texts[index].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, 100);
    } else {
      index = (index + 1) % texts.length;
      setTimeout(type, 500);
    }
  }

  window.onload = type;

  // Met l'année courante automatiquement
      document.getElementById('year').textContent = new Date().getFullYear();

    // Menu burger
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');

  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });


