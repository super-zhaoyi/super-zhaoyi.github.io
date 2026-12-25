const html = document.documentElement;
// Keep the article fragment when jumping to the top of a blog post.
if (document.querySelector('.blog-heading') && document.querySelectorAll('main').length === 1) {
  const blogTitle = document.title;
  function updatePostTitle() {
    const title = document.querySelector('.post:target h2, .post.reading h2');
    document.title = title ? title.textContent + ' · Zhaoyi An' : blogTitle;
  }
  window.addEventListener('hashchange', updatePostTitle);
  updatePostTitle();
  for (const link of document.querySelectorAll('.skip, footer a[href="#top"]')) {
    link.addEventListener('click', event => {
      const article = document.querySelector('.post:target, .post.reading');
      if (!article) return;
      event.preventDefault();
      const target = link.matches('.skip') ? article : document.querySelector('.name');
      target.tabIndex = link.matches('.skip') ? -1 : 0;
      target.focus({preventScroll:true});
      scrollTo(0,0);
    });
  }
}
const toggle = document.querySelector('#theme');
homepageTheme.apply();
toggle.hidden = false;
toggle.addEventListener('click', () => {
  homepageTheme.select(html.dataset.theme === 'dark' ? 'light' : 'dark');
});

const density = document.querySelector('[data-density]');
if (density) {
  density.hidden = false;
  density.addEventListener('click', () => {
    const compact = document.getElementById('papers').classList.toggle('compact');
    density.setAttribute('aria-pressed', String(compact));
    density.querySelector('span').textContent = compact ? 'Show summaries' : 'Hide summaries';
  });
}

for (const link of document.querySelectorAll('[data-cite]')) {
  const dialog = document.getElementById(link.dataset.cite);
  if (!dialog.showModal) continue;
  link.addEventListener('click', event => {
    event.preventDefault();
    dialog.showModal();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

for (const button of document.querySelectorAll('[data-copy]')) {
  button.hidden = false;
  const source = document.getElementById(button.dataset.copy);
  const label = button.querySelector('span');
  const original = label.textContent;
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      label.textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren(source);
      label.textContent = 'Selected for copying';
    }
    timer = setTimeout(() => { label.textContent = original; }, 2400);
  });
}
