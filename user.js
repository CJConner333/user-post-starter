// user.js code goes in here
const postListEl = document.querySelector(".post-list");
const searchInputEl = document.querySelector(".post__search--input");
const params = new URLSearchParams(window.location.search);
const id = params.get("userId") || localStorage.getItem("id") || "1";

searchInputEl.value = id;
localStorage.setItem("id", id);

async function onSearchChange(event) {
  const selectedId = event.target.value.trim();
  if (!selectedId) {
    return;
  }

  localStorage.setItem("id", selectedId);
  renderPosts(selectedId);
}

async function renderPosts(id) {
  postListEl.innerHTML = "<p>Loading posts...</p>";

  try {
    const posts = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${encodeURIComponent(id)}`);
    if (!posts.ok) {
      throw new Error(`Unable to load posts (${posts.status})`);
    }

    const postsData = await posts.json();
    postListEl.innerHTML = postsData.length
      ? postsData.map((post) => postHTML(post)).join("")
      : "<p>No posts found for this user ID.</p>";
  } catch (error) {
    postListEl.innerHTML = "<p>Unable to load posts. Please try again.</p>";
    console.error(error);
  }
}

function postHTML(post) {
  return `
      <div class="post">
        <h3>${post.title}</h3>
        <p>${post.body}</p>
      </div>
      `;
}

let searchTimeout;
searchInputEl.addEventListener("input", (event) => {
  const selectedId = event.target.value;
  window.clearTimeout(searchTimeout);
  searchTimeout = window.setTimeout(() => {
    onSearchChange({ target: { value: selectedId } });
  }, 300);
});
renderPosts(id);