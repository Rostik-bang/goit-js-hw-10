import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const formEl = document.querySelector('.form');
const inputEl = document.querySelector('input');

formEl.addEventListener('submit', function (event) {
  event.preventDefault();
  const delay = Number(inputEl.value);
  const state = document.querySelector('input[name="state"]:checked').value;
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (state === 'fulfilled') {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
  promise
    .then(delay =>
      iziToast.success({ message: ` Fulfilled promise in ${delay}ms` })
    )
    .catch(delay =>
      iziToast.error({ message: ` Rejected promise in ${delay}ms` })
    );
});
