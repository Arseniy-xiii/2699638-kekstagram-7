
const GET_DATA_URL = 'https://29.javascript.htmlacademy.pro/kekstagram/data';
const SEND_DATA_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const checkResponse = (response) => {
  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }

  return response;
};

const getData = async () => {
  const response = await fetch(GET_DATA_URL);
  return checkResponse(response).json();
};

const sendData = async (formData) => {
  const response = await fetch(SEND_DATA_URL, {
    method: 'POST',
    body: formData,
  });

  return checkResponse(response);
};

export { getData, sendData };
