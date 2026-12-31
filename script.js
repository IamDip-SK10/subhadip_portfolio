// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
}));

// Scroll spy + reveal animations
const sections = document.querySelectorAll('section[id]');
const spyLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 220) current = s.id;
  });
  spyLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) el.classList.add('active');
  });
});
window.dispatchEvent(new Event('scroll'));

// Certification accordion
document.querySelectorAll('.cert-btn').forEach(btn => {
  const activate = () => {
    const content = btn.nextElementSibling;
    const isOpen = content.style.maxHeight;
    document.querySelectorAll('.cert-content').forEach(c => c.style.maxHeight = null);
    document.querySelectorAll('.cert-btn').forEach(b => b.classList.remove('active'));
    if (!isOpen) {
      content.style.maxHeight = content.scrollHeight + 'px';
      btn.classList.add('active');
    }
  };
  btn.addEventListener('click', activate);
  btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
});

// Contact form -> mailto
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('cf-name').value;
  const email = document.getElementById('cf-email').value;
  const message = document.getElementById('cf-message').value;
  const subject = encodeURIComponent('Portfolio enquiry from ' + name);
  const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
  window.location.href = 'mailto:kumarsubhadip8@gmail.com?subject=' + subject + '&body=' + body;
});
