// Navbar toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('primary-navigation');

if(navToggle && navLinks){
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('show');
  });

  // Close menu when a link is clicked (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* Projects modal logic */
const projectsData = {
  1: {
    title: 'AI Hindu Ritual Recommendation System',
    desc: 'A Spring Boot based spiritual assistant that provides personalized ritual recommendations using Panchang data. Integrated an AI chatbot via Groq API with a fallback mechanism for continuous availability.',
    tech: 'Java • Spring Boot • MySQL • REST API • Groq API'
  },
  2: {
    title: 'AnimalSathi – Animal Rescue App',
    desc: 'Backend system for SOS alerts and animal rescue coordination. Implemented geolocation-based handling, volunteer coordination, and donation workflows with Firebase integration.',
    tech: 'Node.js • Express • Firebase • Firestore'
  },
  3: {
    title: 'MentorConnect – Mentor Directory Website',
    desc: 'Multi-page frontend website to connect students with tech mentors across DSA, Data Science, Full Stack and more domains.',
    tech: 'HTML • CSS • JavaScript'
  }
}

const projectCards = document.querySelectorAll('.project-card');
const modal = document.getElementById('project-modal');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');

projectCards.forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-id');
    const data = projectsData[id];
    if(!data) return;
    modalContent.innerHTML = `<h3>${data.title}</h3><p class="muted">${data.desc}</p><p style="margin-top:12px;"><strong>Tech:</strong> ${data.tech}</p>`;
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    modalClose.focus();
  });
});

if(modalClose){
  modalClose.addEventListener('click', closeModal);
}
if(modal){
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && modal.style.display === 'flex') closeModal();
});

function closeModal(){
  if(modal){
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
  }
}

// Animate skill bars when Skills section becomes visible (robust replacement)
(function animateSkillsOnScroll(){
  const skillsSection = document.getElementById('skills');
  const skillFills = document.querySelectorAll('.skill-fill');

  if (!skillFills.length || !skillsSection) return;

  // Initialize: set all fills to 0 if they are not already 0
  skillFills.forEach(el => {
    // store original target in data-width if inline style used
    const inlineWidth = el.getAttribute('style')?.match(/width\s*:\s*([^;"]+)/i);
    if (inlineWidth && !el.dataset.width) {
      el.dataset.width = inlineWidth[1].trim();
    }
    // set visible starting width to 0
    el.style.width = '0%';
  });

  function reveal() {
    skillFills.forEach(el => {
      const target = el.dataset.width || el.getAttribute('data-width') || '0%';
      // small timeout stagger for nicer effect
      const delay = [...skillFills].indexOf(el) * 80;
      setTimeout(() => { el.style.width = target; }, delay);
    });
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          reveal();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    obs.observe(skillsSection);
  } else {
    // fallback: reveal immediately
    reveal();
  }
})();

// Contact form handling (Formspree + graceful fallback)
(function contactFormHandler(){
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if(!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = ''; // clear last message

    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    // simple client-side validation
    if(!name || !email || !message){
      status.textContent = 'Please fill all fields.';
      return;
    }
    // basic email check
    if(!/^\S+@\S+\.\S+$/.test(email)){
      status.textContent = 'Please enter a valid email address.';
      return;
    }

    // If user didn't replace the Formspree ID, just fake success (so demo works offline)
    const action = form.getAttribute('action') || '';
    if(action.includes('formspree.io') && !action.includes('yourformid')){
      // send via fetch to Formspree
      try{
        const formData = new FormData(form);
        status.textContent = 'Sending...';
        const res = await fetch(action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        if(res.ok){
          status.textContent = 'Thanks — message sent! I will reply soon.';
          form.reset();
        } else {
          const data = await res.json().catch(()=>({}));
          status.textContent = data?.error || 'Oops — submission failed. Try emailing directly.';
        }
      } catch(err){
        status.textContent = 'Network error — please try again or email directly.';
      }
      return;
    }

    // Fallback/demo mode: show success without network
    status.textContent = 'Demo mode: message prepared. Replace form action with your Formspree endpoint to send real emails.';
    form.reset();
  });
})();




