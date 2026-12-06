// Mobile navigation: keep the expanded state in sync with the visible menu.
const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.querySelector('.sr-only').textContent = isExpanded
    ? 'Open navigation menu'
    : 'Close navigation menu';
  primaryNav.classList.toggle('is-open', !isExpanded);
});

// Close the mobile menu after a visitor follows one of its links.
primaryNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.querySelector('.sr-only').textContent = 'Open navigation menu';
    primaryNav.classList.remove('is-open');
  }
});

// Filter the example phone picks and expose the selected state to assistive tech.
const filterButtons = document.querySelectorAll('.filter-button');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle('is-active', isSelected);
      item.setAttribute('aria-pressed', String(isSelected));
    });
    productCards.forEach((card) => {
      card.hidden = selectedFilter !== 'all' && card.dataset.category !== selectedFilter;
    });
  });
});

// Keep the copyright year current without a build step.
document.querySelector('#year').textContent = new Date().getFullYear();
