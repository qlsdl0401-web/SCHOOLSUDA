const params = new URLSearchParams(location.search);
const school = params.get("school");
document.getElementById("schoolTitle").innerText = school;

const postsDiv = document.getElementById("posts");
const form = document.getElementById("postForm");

let posts = JSON.parse(localStorage.getItem(school)) || [];

function render() {
  postsDiv.innerHTML = "";
  posts.forEach((p, i) => {
    const div = document.createElement("div");
    div.className = "post";
    div.innerHTML = `
      <p>${p.text}</p>
      ❤️ ${p.likes}
      <button onclick="like(${i})">좋아요</button>
    `;
    postsDiv.appendChild(div);
  });
}

function like(i) {
  if (posts[i].liked) return;
  posts[i].likes++;
  posts[i].liked = true;
  localStorage.setItem(school, JSON.stringify(posts));
  render();
}

form.onsubmit = e => {
  e.preventDefault();
  posts.unshift({ text: content.value, likes: 0, liked: false });
  localStorage.setItem(school, JSON.stringify(posts));
  content.value = "";
  render();
};

render();
