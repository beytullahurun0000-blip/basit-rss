document.getElementById("rssForm").addEventListener("submit", function (e) {
  e.preventDefault();
  
  const url = document.getElementById("rssUrl").value;
  const feedContainer = document.getElementById("rssFeed");

  fetch("fetch_rss.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "url=" + encodeURIComponent(url),
  })
  .then(response => response.json())
  .then(data => {
    feedContainer.innerHTML = "";

    if (data.error) {
      feedContainer.innerHTML = `<li>Hata: ${data.error}</li>`;
    } else {
      data.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `<a href="${item.link}" target="_blank">${item.title}</a>`;
        feedContainer.appendChild(li);
      });
    }
  })
  .catch(err => {
    feedContainer.innerHTML = `<li>Bir hata oluştu: ${err}</li>`;
  });
});
