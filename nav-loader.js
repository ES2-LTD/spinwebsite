// Navigation loader - fetches and injects nav.html into pages
(function() {
  const navContainer = document.getElementById('nav-container');
  if (!navContainer) return;

  fetch('nav.html')
    .then(response => {
      if (!response.ok) throw new Error('Failed to load navigation');
      return response.text();
    })
    .then(html => {
      navContainer.innerHTML = html;
      
      // Set active link based on current page
      const currentPath = window.location.pathname;
      const links = navContainer.querySelectorAll('nav a');
      
      // Normalize current path (remove .html if present)
      const normalizedPath = currentPath.replace('.html', '');
      
      links.forEach(link => {
        const href = link.getAttribute('href');
        if (href) {
          // Remove existing active styles
          link.classList.remove('font-bold', 'text-[#aaff33]');
          link.classList.add('text-white/85');
          
          // Normalize href (remove .html if present)
          const normalizedHref = href.replace('.html', '');
          
          // Check if this link matches current page (handles both /about and /about.html)
          const isCurrentPage = 
            (currentPath === '/' && href === '/') ||
            (currentPath === '/index.html' && href === '/') ||
            (normalizedPath === normalizedHref) ||
            (currentPath === '/' + href) ||
            (currentPath === '/' + href + '.html');
          
          if (isCurrentPage) {
            link.classList.remove('text-white/85');
            link.classList.add('font-bold', 'text-[#aaff33]');
          }
        }
      });
      
      // Re-initialize mobile menu script after injection
      const scriptContent = navContainer.querySelector('script')?.textContent;
      if (scriptContent) {
        try {
          eval(scriptContent);
        } catch (e) {
          console.error('Error executing nav script:', e);
        }
      }
    })
    .catch(error => {
      console.error('Error loading navigation:', error);
      navContainer.innerHTML = '<div class="bg-red-500 text-white p-4 text-center">Navigation failed to load. Please refresh the page.</div>';
    });
})();
