
  const tabs = document.querySelectorAll(".tab");
  const contents = document.querySelectorAll(".content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      contents.forEach(c => c.classList.remove("active"));

      tab.classList.add("active");
      document.getElementById(tab.dataset.tab).classList.add("active");
    });

    tab.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        tab.click();
      }
    });
  });

const button = document.querySelector(".ask button");
const banner = document.getElementById("corner-banner");

button.addEventListener("click", () => {
  banner.classList.add("show");

  setTimeout(() => {
    banner.classList.remove("show");
  }, 3000); // disappears after 3s
});
