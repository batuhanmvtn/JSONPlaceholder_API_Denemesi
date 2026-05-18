let postContainer = document.getElementById("postContainer");
let searchInput = document.getElementById("searchInput");
let refreshBtn = document.getElementById("refreshBtn");
let errorMessage = document.getElementById("errorMessage");

let posts = [];

async function fetchPosts() {

  try {

    errorMessage.innerHTML = "";
    postContainer.innerHTML = "Yükleniyor...";

    let response = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
      throw new Error("Veriler alınamadı");
    }

    posts = await response.json();

    displayPosts(posts);

  } catch (error) {

    postContainer.innerHTML = "";
    errorMessage.innerHTML = error.message;

  }

}

function displayPosts(data) {

  postContainer.innerHTML = "";

  data.forEach(function(post) {

    let card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.body}</p>
    `;

    postContainer.appendChild(card);

  });

}

searchInput.addEventListener("input", function() {

  let value = searchInput.value;

  let filteredPosts = posts.filter(function(post) {

    return post.title.includes(value);

  });

  displayPosts(filteredPosts);

});

refreshBtn.addEventListener("click", function() {

  fetchPosts();

});

fetchPosts();