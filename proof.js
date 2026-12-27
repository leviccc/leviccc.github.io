const rows = document.querySelectorAll('details[data-refs]');
function bindProofs(sources) {
  for (const row of rows) {
    const refs = row.dataset.refs.split(' ').map(key => sources[key]).filter(Boolean);
    if (!refs.length) {
      const line = document.createElement('div');
      line.className = 'regular';
      line.append(...row.querySelector('summary').children);
      row.replaceWith(line);
      continue;
    }
    row.classList.add('available');
    row.addEventListener('toggle', () => {
      const label = row.querySelector('.reveal span');
      label.textContent = row.open ? '收起佐证' : '查看佐证';
      if (!row.open) {
        row.querySelector('.proof')?.remove();
        return;
      }
      if (row.querySelector('.proof')) return;
      const panel = document.createElement('div');
      panel.className = 'proof';
      for (const [path, pageImage, page] of refs) {
        const link = document.createElement('a');
        link.href = path + (page ? '#page=' + page : '');
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        const caption = document.createElement('span');
        caption.textContent = path.split('/').pop().replace(/\.[^.]+$/, '') +
          (page ? ' · PDF 第 ' + page + ' 页' : '') + ' ↗';
        const image = new Image();
        image.alt = caption.textContent;
        image.onerror = () => image.remove();
        image.src = pageImage ? pageImage : link.href;
        link.append(caption, image);
        panel.append(link);
      }
      row.append(panel);
    });
  }
}
bindProofs(window.publicProofs || {});
