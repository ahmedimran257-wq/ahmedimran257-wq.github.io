(() => {
  const box = document.querySelector('.search');
  const input = box.querySelector('input');
  const groups = [...document.querySelectorAll('.categories details')];
  const items = groups.map(g => [...g.querySelectorAll('li')]);
  const status = document.querySelector('.result');
  const clear = document.querySelector('.clear');
  const simplify = s => s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const searchWords = groups.map((group,i) => items[i].map(el =>
    simplify(group.querySelector('.name').textContent + ' ' + el.querySelector('b').textContent +
      ' ' + el.querySelector('span').textContent + ' ' + el.dataset.keywords)));
  let previous = null;
  function filter() {
    const query = simplify(input.value);
    const terms = query.split(' ');
    const searching = !!input.value.trim();
    if (searching && !previous) previous = groups.map(g => g.open);
    let total = 0;
    groups.forEach((group,i) => {
      let count = 0;
      items[i].forEach((entry,k) => {
        const match = !searching || (query && terms.every(t => searchWords[i][k].includes(t)));
        entry.hidden = !match;
        if (match) count++;
      });
      total += count;
      group.hidden = !count;
      group.querySelector('.count').textContent = count;
      if (searching) group.open = count > 0;
      else if (previous) group.open = previous[i];
    });
    if (!searching) previous = null;
    status.textContent = !searching ? '' : total ? total + (total === 1 ? ' tool found' : ' tools found') :
      'No matching tools. Try “PDF”, “resize” or “QR”.';
    clear.hidden = !searching;
  }
  box.hidden = false;
  input.addEventListener('input',filter);
  clear.addEventListener('click', () => {input.value = ''; filter(); input.focus();});
  window.addEventListener('pageshow',filter);
})();
