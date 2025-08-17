document.addEventListener('DOMContentLoaded', () => {

  // --- Theme (Dark/Light Mode) Toggler ---
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  themeToggle.textContent = currentTheme === 'light' ? '🌙' : '☀️';

  themeToggle.addEventListener('click', () => {
    let newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.textContent = newTheme === 'light' ? '🌙' : '☀️';
  });

  // --- Smooth Scrolling for Nav Links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // --- Animate Sections on Scroll ---
  const sections = document.querySelectorAll('.content-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(section => {
    observer.observe(section);
  });
  
  // --- Simulated Search Functionality ---
  const searchButton = document.getElementById('searchButton');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  
  searchButton.addEventListener('click', () => {
    const query = searchInput.value.trim().toLowerCase();
    
    // This simulates an API call to a backend like your Python script.
    if (query === 'aspirin') {
      searchResults.innerHTML = `
        <h3>Information for Aspirin</h3>
        <p><strong>Primary Uses:</strong> Used to reduce fever and relieve mild to moderate pain from conditions such as muscle aches, toothaches, common cold, and headaches. It may also be used to reduce pain and swelling in conditions such as arthritis.</p>
        <p><strong>Common Side Effects:</strong> Upset stomach, heartburn. Severe side effects can include unusual bleeding, hearing loss, or kidney problems.</p>
        <small><i>Note: This is simulated data. Consult a healthcare professional for medical advice.</i></small>
      `;
    } else {
        searchResults.innerHTML = `<p>No information found for "${searchInput.value}". Please try "Aspirin".</p>`;
    }
  });

});