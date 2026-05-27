const API_KEY = "55780203-b9342a3abc65fec10912162f5";
const BASE_URL = "https://pixabay.com/api/";

const form = document.querySelector("#search-form");
const pictureContainer = document.querySelector(".gallery");

const PER_PAGE = 12;

let query = "";
let page = 1;
let isLoading = false;

let simpleLightboxGallery;

//1 function fetchImages
//2 fun onSubmitForm
//3 fun markup

//4 create simpleLightboxGallery;
//5 fun loadNewCards
//6 fun createObserver
//7 add IziToast


async function fetchImages(params) {
     const response = await fetch(
   `${BASE_URL}?image_type=photo&orientation=horizontal&q=${query}&page=${page}&per_page=12&key=${API_KEY}`
  );
  const data = await response.json()
  return data
}

form.addEventListener("submit", onSubmitForm)

async function onSubmitForm(e) {
    e.preventDefault()
    const value = e.target.elements.query.value
    console.log(value);
    if (!value) {
        console.log("enter valid value");
        return
    }
    query = value
    const data = await fetchImages()
    console.log(data);
    const pictures = data.hits
    console.log(pictures);
    createPicturesMarkup(pictures)
}

function createPicturesMarkup(arrOfImages) {
    const markup = arrOfImages.map((img) => {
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
      </div>`
    }).join(" ")

    pictureContainer.insertAdjacentHTML("beforeend", markup)
}