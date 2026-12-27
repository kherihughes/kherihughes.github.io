const galleries = {
  dataset: {
    title: 'RoboCap-10k hand tracking',
    firstCell: 7,
    frames: [
      'Textiles: cutting', 'Car repair', 'Pastry kitchen',
      'Woodworking: edging', 'Pharmacy: dispensing', 'Electronics: circuit boards',
      'Candy packing', 'Engine repair', 'Carpentry: cutting',
    ],
  },
  platform: {
    title: 'RoboCap platform',
    frames: ['Camera assembly', 'Six synchronized views', '3D hand reconstruction'],
    images: ['cap.jpg', 'views.jpg', 'hands.jpg'],
  },
};

const gallery = document.querySelector('dialog');
const stage = gallery.querySelector('.stage');
const caption = gallery.querySelector('.controls p');
const [previous, next] = gallery.querySelectorAll('.controls button');
let collection;
let index;

function showFrame(position) {
  const count = collection.frames.length;
  index = (position + count) % count;
  const image = new Image();
  const cell = (index + (collection.firstCell ?? 0)) % count;
  image.alt = collection.frames[cell];
  stage.classList.toggle('frame', !collection.images);
  if (collection.images) {
    image.src = 'assets/' + collection.images[cell];
  } else {
    // Offset one cell of the published 3x3 figure, clipping its thin dividers.
    image.src = 'assets/10k.jpg';
    image.style.left = (-.34 - (cell % 3) * 100.67) + '%';
    image.style.top = (-.34 - Math.floor(cell / 3) * 100.67) + '%';
  }
  stage.replaceChildren(image);
  caption.textContent = image.alt + ' (' + (index + 1) + ' of ' + count + ')';
}

for (const button of document.querySelectorAll('[data-gallery]')) {
  button.addEventListener('click', () => {
    collection = galleries[button.dataset.gallery];
    gallery.querySelector('h2').textContent = collection.title;
    showFrame(0);
    gallery.showModal();
  });
}

previous.addEventListener('click', () => showFrame(index - 1));
next.addEventListener('click', () => showFrame(index + 1));
gallery.querySelector('.dismiss').addEventListener('click', () => gallery.close());
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') showFrame(index + 1);
  if (event.key === 'ArrowLeft') showFrame(index - 1);
});
gallery.addEventListener('click', event => {
  if (event.target !== gallery) return;
  const { left, top, right, bottom } = gallery.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    gallery.close();
  }
});
