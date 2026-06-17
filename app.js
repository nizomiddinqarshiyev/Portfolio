// Custom Cursor
const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.custom-cursor-dot');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top = e.clientY + 'px';
});

document.addEventListener('mousedown', () => {
  cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
});

document.addEventListener('mouseup', () => {
  cursor.style.transform = 'translate(-50%, -50%) scale(1)';
});

// Cursor Hover Effects on Interactive Elements
const interactiveElements = document.querySelectorAll('a, button, input, textarea, .shortcut-btn, .simulate-btn');
interactiveElements.forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});

// Scroll Effects (Header and Fade In on Scroll)
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Scroll Reveal with Intersection Observer
const revealElements = document.querySelectorAll('.fade-in, .fade-in-up');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('appear');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// Active Link Highlighting on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= (sectionTop - 200)) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Mobile Navigation Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navCenter = document.querySelector('.navbar-center');

mobileToggle.addEventListener('click', () => {
  mobileToggle.classList.toggle('active');
  // Simple toggle for mobile navbar overlay
  if (navCenter.style.display === 'flex') {
    navCenter.style.display = 'none';
  } else {
    navCenter.style.display = 'flex';
    navCenter.style.flexDirection = 'column';
    navCenter.style.position = 'absolute';
    navCenter.style.top = 'var(--navbar-height)';
    navCenter.style.left = '0';
    navCenter.style.width = '100%';
    navCenter.style.backgroundColor = 'rgba(11, 15, 25, 0.95)';
    navCenter.style.padding = '20px';
    navCenter.style.borderBottom = '1px solid var(--border-color)';
    navCenter.style.gap = '20px';
  }
});

// Auto-update footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Formspree Contact Form Submission Handling
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('form-success');
const submitBtn = contactForm.querySelector('.submit-btn');
const loader = submitBtn.querySelector('.loader');
const btnText = submitBtn.querySelector('span');

contactForm.addEventListener('submit', async function(e) {
  e.preventDefault();
  
  // Show Loading Spinner
  loader.style.display = 'block';
  btnText.textContent = 'Sending...';
  submitBtn.disabled = true;

  const data = new FormData(contactForm);
  const action = contactForm.action;
  
  try {
    const response = await fetch(action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });
    
    if (response.ok) {
      contactForm.style.display = 'none';
      formSuccess.style.display = 'block';
    } else {
      throw new Error('Form submission failure');
    }
  } catch (error) {
    alert('There was a problem sending your message. Please try again or reach out on Telegram.');
  } finally {
    loader.style.display = 'none';
    btnText.textContent = 'Send Message';
    submitBtn.disabled = false;
  }
});

// Project API Simulation Outputs
const projectAPIs = {
  freshshop: {
    status: 200,
    headers: { "Content-Type": "application/json" },
    data: {
      items_in_catalog: 320,
      active_carts: 14,
      last_order_id: "ORD-94821",
      payment_gateway: "Stripe",
      caching_efficiency: "98.2% hit rate"
    }
  },
  careerai: {
    status: 200,
    headers: { "Content-Type": "application/json" },
    data: {
      vector_database: "Qdrant",
      active_embedding_model: "text-embedding-004",
      average_match_time_ms: 180,
      monthly_resume_parses: 4200,
      pipeline_status: "HEALTHY"
    }
  },
  tahlilchi: {
    status: 200,
    headers: { "Content-Type": "application/json" },
    data: {
      forecast_metrics: {
        RMSE: 0.12,
        R_squared: 0.94,
        confidence_interval: "95%"
      },
      warehouse_optimization: {
        surplus_detected_items: 28,
        recommended_buffer_reduction: "12.5%"
      },
      status: "COMPLETED"
    }
  }
};

document.querySelectorAll('.simulate-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const project = this.getAttribute('data-project');
    const outputDiv = document.getElementById(`sim-${project}`);
    
    if (outputDiv.style.display === 'block') {
      outputDiv.style.display = 'none';
      this.textContent = 'Simulate API Response';
    } else {
      this.textContent = 'Hide API Response';
      outputDiv.style.display = 'block';
      outputDiv.textContent = 'HTTP/1.1 200 OK\n' + JSON.stringify(projectAPIs[project], null, 2);
    }
  });
});

// Interactive Portfolio Terminal Logic
const terminalInput = document.getElementById('terminal-input');
const playgroundBody = document.getElementById('playground-body');

const commands = {
  help: `Available commands:<br>
  - <span class="text-accent">about</span>: Details about Nizomjon's background<br>
  - <span class="text-accent">projects</span>: View completed development projects<br>
  - <span class="text-accent">skills</span>: List technical languages and frameworks<br>
  - <span class="text-accent">experience</span>: Professional career journey<br>
  - <span class="text-accent">contact</span>: Connection parameters (Email, Telegram)<br>
  - <span class="text-accent">clear</span>: Flush console logs`,
  
  about: `Nizomjon Qarshiyev is a passionate Python Backend Developer. He designs, builds, and deploys high-concurrency systems, specializing in FastAPI, Django, PostgreSQL database architectures, and containerized cloud setups using Docker.`,
  
  projects: `[1] Freshshop: Grocery platform backend built on Django, Postgres, Redis caching, Celery.<br>
  [2] CareerAI: Smart AI consultant leveraging FastAPI & Gemini APIs for resume matching.<br>
  [3] Tahlilchi AI: Predictive data science engine forecasting warehouse stock & sales parameters.`,
  
  skills: `Languages: Python, REST, GraphQL, SQL<br>
  Frameworks: Django, FastAPI, Pandas, TelegramBot<br>
  Infrastructure: Docker, Celery, Redis, PostgreSQL, MySQL, Linux, CI/CD`,
  
  experience: `- Python Backend Developer at MAAB Academy (March 2024 - August 2024). Microservices, REST APIs, CI/CD automated deployments.<br>
  - Software Engineer Intern at Sector Technology (June 2025 - September 2025). Analytics endpoints, docker environments, agile teamwork.`,
  
  contact: `Email: qarshiyevnizomiddin75@gmail.com<br>
  Telegram: https://t.me/fullstackdeev<br>
  GitHub: https://github.com/nizomiddinqarshiyev<br>
  LinkedIn: https://www.linkedin.com/in/nizomiddin-qarshiyev-717347292/`
};

function writeLine(text, isCommand = false) {
  const line = document.createElement('div');
  line.className = 'line';
  if (isCommand) {
    line.innerHTML = `<span class="prompt">guest@nizomjon-dev:~$</span> ${text}`;
  } else {
    line.innerHTML = text;
  }
  playgroundBody.appendChild(line);
  playgroundBody.scrollTop = playgroundBody.scrollHeight;
}

terminalInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const inputVal = this.value.trim().toLowerCase();
    this.value = '';
    
    if (inputVal === '') return;
    
    writeLine(inputVal, true);
    
    setTimeout(() => {
      if (inputVal === 'clear') {
        playgroundBody.innerHTML = '';
      } else if (commands[inputVal]) {
        writeLine(commands[inputVal]);
      } else if (inputVal === 'python' || inputVal === 'django' || inputVal === 'fastapi') {
        writeLine(`Running background environment check...<br><span class="text-success">System: Detected ${inputVal.toUpperCase()} libraries running optimally! 🚀</span>`);
      } else {
        writeLine(`Command not found: <span class="text-danger">${inputVal}</span>. Type <span class="text-accent">help</span> for a list of valid actions.`);
      }
    }, 100);
  }
});

// Handle Shortcut Button Clicks
document.querySelectorAll('.shortcut-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const cmd = this.getAttribute('data-cmd');
    writeLine(cmd, true);
    setTimeout(() => {
      if (cmd === 'clear') {
        playgroundBody.innerHTML = '';
      } else if (commands[cmd]) {
        writeLine(commands[cmd]);
      }
    }, 100);
  });
});
