import { fetchImages } from './pixabay-api';
import { createMarkup } from './render-gallery';

const form = document.querySelector('#search-form');
const gallery = document.querySelector('.gallery');
const loadMoreBtn = document.querySelector('.load-more');

let page = 1;
let currentQuery = '';

form.addEventListener('submit', onSearch);
loadMoreBtn.addEventListener('click', onLoadMore);

async function onSearch(event) {
  event.preventDefault();

  try {
    currentQuery = event.currentTarget.elements.query.value.trim();

    if (!currentQuery) {
      return;
    }

    page = 1;
    gallery.innerHTML = '';

    const data = await fetchImages(currentQuery, page);

    gallery.innerHTML = createMarkup(data.hits);

    if (data.totalHits > 12) {
      loadMoreBtn.classList.remove('hidden');
    } else {
      loadMoreBtn.classList.add('hidden');
    }
  } catch (error) {
    console.error(error);
  }
}

async function onLoadMore() {
  try {
    page += 1;

    const data = await fetchImages(currentQuery, page);

    gallery.insertAdjacentHTML(
      'beforeend',
      createMarkup(data.hits)
    );

    gallery.lastElementChild.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });

    if (page * 12 >= data.totalHits) {
      loadMoreBtn.classList.add('hidden');
    }
  } catch (error) {
    console.error(error);
  }
}



