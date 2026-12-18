
import { getData } from './api.js';
import { renderPictures } from './pictures.js';
import { openBigPicture } from './big-picture.js';
import './form.js';

const picturesContainer = document.querySelector('.pictures');

const onPicturesContainerClick = (photos, evt) => {
  const pictureElement = evt.target.closest('.picture');

  if (!pictureElement || !picturesContainer.contains(pictureElement)) {
    return;
  }

  const pictureElements = picturesContainer.querySelectorAll('.picture');
  const pictureIndex = Array.from(pictureElements).indexOf(pictureElement);

  openBigPicture(photos[pictureIndex]);
};

getData()
  .then((photos) => {
    renderPictures(photos);

    picturesContainer.addEventListener('click', (evt) => {
      onPicturesContainerClick(photos, evt);
    });
  })
  .catch((error) => {
    if (error) {
      const template = document.querySelector('#error');
      const message = template.content.cloneNode(true);

      document.body.append(message);
    }
  });
