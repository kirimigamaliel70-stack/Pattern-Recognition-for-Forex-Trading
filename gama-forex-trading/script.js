const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });
}

function handleFormSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();

  if (!name || !email) {
    alert('Please enter your name and email to continue.');
    return;
  }

  alert(`Thanks, ${name}! Your message has been received. Our support team will contact ${email} shortly.`);
  form.reset();
}
