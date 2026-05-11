// AOS
AOS.init({
  duration: 800,
  once: true
});

// Typed Text
function loadTyped() {

  const script = document.createElement('script');

  script.src =
    'https://cdn.jsdelivr.net/npm/typed.js@2.1.0/dist/typed.umd.js';

  script.onload = () => {

    new Typed('#typed-text', {

      strings: [
        'Responsive Websites.',
        'Modern UI Designs.',
        'Creative Web Apps.',
        'Beautiful Interfaces.'
      ],

      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 1800,
      loop: true,
      showCursor: false

    });

  };

  document.head.appendChild(script);

}

loadTyped();

// Navbar Scroll
const nav = document.getElementById('mainNav');

window.addEventListener('scroll', () => {

  if(window.scrollY > 50){
    nav.classList.add('scrolled');
  }else{
    nav.classList.remove('scrolled');
  }

});

// Skill Bars Animation
function animateSkills(){

  const bars = document.querySelectorAll('.progress-bar');

  bars.forEach(bar => {

    const width = bar.getAttribute('data-width');

    bar.style.width = width + '%';

  });

}

const skills = document.getElementById('skills');

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){
      animateSkills();
    }

  });

});

observer.observe(skills);

// Back To Top
const backBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {

  if(window.scrollY > 300){
    backBtn.classList.add('visible');
  }else{
    backBtn.classList.remove('visible');
  }

});

backBtn.addEventListener('click', () => {

  window.scrollTo({
    top:0,
    behavior:'smooth'
  });

});