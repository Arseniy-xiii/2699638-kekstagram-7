
import { getData } from './api.js';
import { renderPictures } from './pictures.js';
import { openBigPicture } from './big-picture.js';
import { setFilters } from './filters.js';
import './form.js';

const picturesContainer = document.querySelector('.pictures');

let currentPhotos = [];

const onPicturesContainerClick = (evt) => {
  const pictureElement = evt.target.closest('.picture');

  if (!pictureElement || !picturesContainer.contains(pictureElement)) {
    return;
  }

  const pictureElements = picturesContainer.querySelectorAll('.picture');
  const pictureIndex = Array.from(pictureElements).indexOf(pictureElement);

  openBigPicture(currentPhotos[pictureIndex]);
};

const updatePictures = (photos) => {
  currentPhotos = photos;
  renderPictures(currentPhotos);
};

getData()
  .then((photos) => {
    updatePictures(photos);

    setFilters(photos, updatePictures);

    picturesContainer.addEventListener('click', onPicturesContainerClick);
  })
  .catch((error) => {
    if (error) {
      const template = document.querySelector('#error');
      const message = template.content.cloneNode(true);

      document.body.append(message);
    }
  });

