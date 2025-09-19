// Simple Google-like search
document.getElementById('searchForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const query = document.getElementById('searchInput').value.trim();
  if (query) {
    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
  }
});

// "I'm Feeling Lucky" -> open the top search result
document.getElementById('feelingLucky').addEventListener('click', () => {
  const query = document.getElementById('searchInput').value.trim();
  if (query) {
    window.open(`https://www.google.com/search?btnI=1&q=${encodeURIComponent(query)}`, '_blank');
  }
});

// Light / Dark theme toggle
const toggleBtn = document.getElementById('themeToggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});
