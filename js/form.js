const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const uploadCancelButton = document.querySelector('.img-upload__cancel');
const submitButton = document.querySelector('.img-upload__submit');

const hashtagsField = uploadForm.querySelector('.text__hashtags');
const descriptionField = uploadForm.querySelector('.text__description');

const MAX_HASHTAGS_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'pristine-error',
});

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const isHashtagsCountValid = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.length <= MAX_HASHTAGS_COUNT;
};

const isHashtagLengthValid = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) => hashtag.length <= MAX_HASHTAG_LENGTH);
};

const isHashtagFormatValid = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) => /^#[a-zA-Z0-9]{1,19}$/.test(hashtag));
};

const areHashtagsUnique = (value) => {
  const hashtags = getHashtags(value).map((hashtag) => hashtag.toLowerCase());

  return new Set(hashtags).size === hashtags.length;
};

const isCommentLengthValid = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  hashtagsField,
  isHashtagsCountValid,
  'Нельзя указать больше пяти хештегов'
);

pristine.addValidator(
  hashtagsField,
  isHashtagLengthValid,
  'Длина хештега не должна превышать 20 символов'
);

pristine.addValidator(
  hashtagsField,
  isHashtagFormatValid,
  'Хештег должен начинаться с # и содержать только латинские буквы и цифры'
);

pristine.addValidator(
  hashtagsField,
  areHashtagsUnique,
  'Хештеги не должны повторяться'
);

pristine.addValidator(
  descriptionField,
  isCommentLengthValid,
  'Комментарий не должен превышать 140 символов'
);

const closeUploadOverlay = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  uploadInput.value = '';

  pristine.reset();
};

const openUploadOverlay = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const closeUploadMessage = () => {
  const message = document.querySelector('.success, .error');

  if (message) {
    message.remove();
  }
};

const showUploadMessage = (templateId) => {
  closeUploadMessage();

  const template = document.querySelector(`#${templateId}`);
  const message = template.content.cloneNode(true);

  document.body.append(message);

  const messageElement = document.querySelector(`.${templateId}`);
  const closeButton = messageElement.querySelector(`.${templateId}__button`);

  closeButton.addEventListener('click', closeUploadMessage);
};

const sendData = async (formData) => {
  submitButton.disabled = true;

  try {
    const response = await fetch(SERVER_URL, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }

    closeUploadOverlay();
    showUploadMessage('success');
  } catch (error) {
    // The error details are intentionally not shown to users.
    showUploadMessage('error');
  } finally {
    submitButton.disabled = false;
  }
};

uploadInput.addEventListener('change', () => {
  if (uploadInput.files.length > 0) {
    openUploadOverlay();
  }
});

uploadCancelButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeUploadOverlay();
});

document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape' && document.querySelector('.success, .error')) {
    evt.stopPropagation();
    closeUploadMessage();
    return;
  }

  if (evt.key === 'Escape' && !uploadOverlay.classList.contains('hidden')) {
    closeUploadOverlay();
  }
});

document.addEventListener('click', (evt) => {
  const message = document.querySelector('.success, .error');

  if (message && !evt.target.closest('.success__inner, .error__inner')) {
    closeUploadMessage();
  }
});

hashtagsField.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
});

descriptionField.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
});

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  const formData = new FormData(uploadForm);
  sendData(formData);
});
