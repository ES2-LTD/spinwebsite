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

      // Initialize mobile menu toggle
      const menuBtn = navContainer.querySelector('#mobile-menu-button');
      const menuPanel = navContainer.querySelector('#mobile-menu');
      if (menuBtn && menuPanel) {
        // Add transition styles for smooth animation
        menuPanel.style.transition = 'max-height 0.3s ease-out, opacity 0.3s ease-out';
        menuPanel.style.maxHeight = '0';
        menuPanel.style.opacity = '0';
        menuPanel.style.overflow = 'hidden';

        menuBtn.addEventListener('click', () => {
          const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
          menuBtn.setAttribute('aria-expanded', String(!expanded));

          if (!expanded) {
            // Open menu
            menuPanel.classList.remove('hidden');
            menuPanel.style.maxHeight = menuPanel.scrollHeight + 'px';
            menuPanel.style.opacity = '1';
          } else {
            // Close menu
            menuPanel.style.maxHeight = '0';
            menuPanel.style.opacity = '0';
            setTimeout(() => menuPanel.classList.add('hidden'), 300);
          }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
          if (!menuPanel.contains(e.target) && !menuBtn.contains(e.target)) {
            const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
            if (expanded) {
              menuBtn.setAttribute('aria-expanded', 'false');
              menuPanel.style.maxHeight = '0';
              menuPanel.style.opacity = '0';
              setTimeout(() => menuPanel.classList.add('hidden'), 300);
            }
          }
        });
      }

      // Initialize search toggle
      const sInput = navContainer.querySelector('#search-input');
      const sToggle = navContainer.querySelector('#search-toggle');
      if (sInput && sToggle) {
        function expandSearch() {
          sInput.classList.remove('search-collapsed');
          sInput.classList.add('search-expanded');
          sToggle.setAttribute('aria-expanded', 'true');
          sToggle.setAttribute('aria-label', 'Close search');
          setTimeout(() => sInput.focus(), 150);
        }
        function collapseSearch() {
          if (sInput.value.trim() !== '') return;
          sInput.classList.remove('search-expanded');
          sInput.classList.add('search-collapsed');
          sToggle.setAttribute('aria-expanded', 'false');
          sToggle.setAttribute('aria-label', 'Open search');
        }
        sToggle.addEventListener('click', (e) => {
          e.preventDefault();
          if (sInput.classList.contains('search-collapsed')) {
            expandSearch();
          } else {
            collapseSearch();
          }
        });
        sInput.addEventListener('blur', collapseSearch);
        sInput.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            sInput.value = '';
            sInput.blur();
          }
        });
      }
    })
    .catch(error => {
      console.error('Error loading navigation:', error);
      navContainer.innerHTML = '<div class="bg-red-500 text-white p-4 text-center">Navigation failed to load. Please refresh the page.</div>';
    });
})();
