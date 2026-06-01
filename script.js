const API_KEY = "55780203-b9342a3abc65fec10912162f5";
const BASE_URL = "https://pixabay.com/api/";

const form = document.querySelector("#search-form");
const pictureContainer = document.querySelector(".gallery");

const PER_PAGE = 12;

let query = "";
let page = 1;
let isLoading = false;

let simpleLightboxGallery;

const makeToast = (message, method = "info", title = "Info") => {
  if (typeof iziToast[method] !== "function") {
    method = "info";
  }
  iziToast[method]({
    title: title,
    message: message,
    position: "topRight",
  });
};

//1 function fetchImages
//2 fun onSubmitForm
//3 fun markup
//4 create simpleLightboxGallery;
//5 fun loadNewCards
//6 fun createObserver
//7 add IziToast

//done

async function fetchImages() {
  const response = await fetch(
    `${BASE_URL}?image_type=photo&orientation=horizontal&q=${query}&page=${page}&per_page=12&key=${API_KEY}`,
  );
  const data = await response.json();
  return data;
}

form.addEventListener("submit", onSubmitForm);

async function onSubmitForm(e) {
  e.preventDefault();
  if (isLoading) {
    return;
  }
  const value = e.target.elements.query.value;
  console.log(value);
  if (!value) {
    makeToast("Enter valid value", "error", "Error");
    return;
  }
  query = value;
  try {
    page = 1;
    isLoading = true;
    const data = await fetchImages();
    isLoading = false;
    console.log(data);
    const pictures = data.hits;
    if (pictures.length === 0) {
  makeToast(
    "There are no images matching your search query. Please try again!",
    "warning",
    "Oops"
  );
  return;
}
    console.log(pictures);
    pictureContainer.innerHTML = "";
    createPicturesMarkup(pictures);
    // create modal
    simpleLightboxGallery = new SimpleLightbox(".gallery a");
    // add observer
    const lastCard = document.querySelector(".photo-card:last-child");
    if (lastCard) {
      observer.observe(lastCard);
    }
  } catch (error) {
    makeToast(
  "Something went wrong. Please try again later.",
  "error",
  "Error"
);
  }
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      console.log("!!!!");
      observer.unobserve(entry.target);
      loadNewPictures();
    }
  });
});

async function loadNewPictures(params) {
  try {
    page += 1;
    isLoading = true;
    const data = await fetchImages();
    isLoading = false;
    console.log(data);
const countOfPages = Math.ceil(data.totalHits / PER_PAGE);
if (page >= countOfPages) {
  makeToast(
    "You've reached the end of search results.",
    "info",
    "Info"
  );
  return;
}
    const pictures = data.hits;
    console.log(pictures);
    createPicturesMarkup(pictures);
    // update modal
    simpleLightboxGallery.refresh();
    // add observer
    const lastCard = document.querySelector(".photo-card:last-child");
    if (lastCard) {
      observer.observe(lastCard);
    }
  } catch (error) {
    makeToast(error.message, "error", "Oops");
  }
}

function createPicturesMarkup(arrOfImages) {
  const markup = arrOfImages
    .map((img) => {
      return `<div class="photo-card">
        <a class="gallery-link" href=${img.largeImageURL}>
          <img src=${img.webformatURL} alt="" class="gallery-image"/>
        </a>
        <div class="stats">
          <p class="stats-item">
            <i class="material-icons">thumb_up</i>
            ${img.likes}
          </p>
          <p class="stats-item">
            <i class="material-icons">visibility</i>
            ${img.views}
          </p>
          <p class="stats-item">
            <i class="material-icons">comment</i>
            ${img.comments}
          </p>
          <p class="stats-item">
            <i class="material-icons">cloud_download</i>
            ${img.downloads}
          </p>
        </div>
      </div>`;
    })
    .join(" ");

  pictureContainer.insertAdjacentHTML("beforeend", markup);
}
