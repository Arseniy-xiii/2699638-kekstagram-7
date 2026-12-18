
const RERENDER_DELAY = 500;
const RANDOM_PHOTOS_COUNT = 10;

const filtersContainer = document.querySelector('.img-filters');
const filterButtons = filtersContainer.querySelectorAll('.img-filters__button');

// Получение случайных фотографий без повторений
const getRandomPhotos = (photos) => {
  const shuffledPhotos = [...photos];

  for (let i = shuffledPhotos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledPhotos[i], shuffledPhotos[j]] = [shuffledPhotos[j], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, RANDOM_PHOTOS_COUNT);
};

// Сортировка по количеству комментариев
const getDiscussedPhotos = (photos) => [...photos].sort(
  (firstPhoto, secondPhoto) =>
    secondPhoto.comments.length - firstPhoto.comments.length
);

// Устранение дребезга
const debounce = (callback, timeoutDelay) => {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      callback(...rest);
    }, timeoutDelay);
  };
};

// Обновление фотографий с задержкой
const updatePictures = debounce((photos, renderCallback, filterId) => {
  let filteredPhotos = [...photos];

  if (filterId === 'filter-random') {
    filteredPhotos = getRandomPhotos(photos);
  }

  if (filterId === 'filter-discussed') {
    filteredPhotos = getDiscussedPhotos(photos);
  }

  renderCallback(filteredPhotos);
}, RERENDER_DELAY);

// Обработчики фильтров
const setFilters = (photos, renderCallback) => {
  filtersContainer.classList.remove('img-filters--inactive');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.classList.contains('img-filters__button--active')) {
        return;
      }

      filterButtons.forEach((filterButton) => {
        filterButton.classList.remove('img-filters__button--active');
      });

      button.classList.add('img-filters__button--active');

      updatePictures(photos, renderCallback, button.id);
    });
  });
};

export { setFilters };
