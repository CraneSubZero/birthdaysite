const imageCount = 10;
const gallery = document.getElementById('polaroidGrid');

if (gallery) {
  for (let i = 1; i <= imageCount; i += 1) {
    const figure = document.createElement('figure');
    figure.className = 'polaroid';
    figure.style.setProperty('--angle', `${(i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 2)}deg`);

    const img = document.createElement('img');
    img.src = `images/${i}.jpg`;
    img.alt = `Domarj birthday memory ${i}`;
    img.loading = 'lazy';

    const caption = document.createElement('figcaption');
    caption.textContent = `Memory ${i}`;

    figure.appendChild(img);
    figure.appendChild(caption);
    gallery.appendChild(figure);
  }
}
