// API 1: "https://jsonplaceholder.typicode.com/users"
// API 2: "https://jsonplaceholder.typicode.com/posts?userId=:id"

const userListEl = document.querySelector(".user-list");

async function main() {
  try {
    const users = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!users.ok) {
      throw new Error(`Unable to load users (${users.status})`);
    }

    const usersData = await users.json();
    userListEl.innerHTML = usersData.map((user) => userHTML(user)).join("");
  } catch (error) {
    userListEl.innerHTML = `<p class="error">Unable to load users. Please try again.</p>`;
    console.error(error);
  }
}

main();

function showUserPosts(id) {
  localStorage.setItem("id", id);
  window.location.href = `./user.html?userId=${encodeURIComponent(id)}`;
}

function userHTML(user) {
  return `<div class="user">
    <div class="user-card" onclick="showUserPosts(${user.id})">
      <div class="user-card__container">
        <h3>${user.name}</h3>
        <p><b>Email:</b> ${user.email}</p>
        <p><b>Phone:</b> ${user.phone}</p>
        <p><b>Website:</b> <a href="https://${user.website}" target="_blank">${user.website}</a></p>
      </div>
    </div>
  </div>`;
}