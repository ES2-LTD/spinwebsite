// Footer loader - fetches and injects footer.html into pages
(function() {
  const footerContainer = document.getElementById('footer-container');
  if (!footerContainer) return;

  fetch('footer.html')
    .then(response => {
      if (!response.ok) throw new Error('Failed to load footer');
      return response.text();
    })
    .then(html => {
      footerContainer.innerHTML = html;
    })
    .catch(error => {
      console.error('Error loading footer:', error);
      footerContainer.innerHTML = '<div class="bg-gray-900 text-white p-4 text-center">Footer failed to load. Please refresh the page.</div>';
    });
})();
