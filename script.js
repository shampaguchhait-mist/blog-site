let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

function saveBlogs() {
    localStorage.setItem("blogs", JSON.stringify(blogs));
}

if (document.getElementById("blog-list")) {
    const blogList = document.getElementById("blog-list");
    blogs.forEach((blog, index) => {
        const card = document.createElement("div");
        card.className = "blog-card";
        card.innerHTML = `<h3>${blog.title}</h3>`;
        card.addEventListener("click", () => {
            localStorage.setItem("currentBlog", index);
            window.location.href = "blog.html";
        });
        blogList.appendChild(card);
    });
}

if (document.getElementById("blog-title")) {
    const currentIndex = localStorage.getItem("currentBlog");
    const blog = blogs[currentIndex];
    if (blog) {
        document.getElementById("blog-title").textContent = blog.title;
        document.getElementById("blog-content").textContent = blog.content;
    }
}

if (document.getElementById("blogForm")) {
    document.getElementById("blogForm").addEventListener("submit", function(e) {
        e.preventDefault();
        const title = document.getElementById("title").value;
        const content = document.getElementById("content").value;
        blogs.push({ title, content });
        saveBlogs();
        window.location.href = "index.html";
    });
}

if (document.getElementById("subscribeForm")) {
    document.getElementById("subscribeForm").addEventListener("submit", function(e) {
        e.preventDefault();
        const email = document.getElementById("email").value;
        alert(`Thank you for subscribing, ${email}!`);
        document.getElementById("subscribeForm").reset();
    });
}
