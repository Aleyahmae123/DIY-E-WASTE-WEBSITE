const circle = document.querySelector('.circle');

document.addEventListener('mousemove', (e) => {
  circle.style.left = `${e.clientX}px`;
  circle.style.top = `${e.clientY}px`;
});

 document.addEventListener("DOMContentLoaded", () => {
    // When navigating away
    document.querySelectorAll("a").forEach(link => {
      if (link.hostname === window.location.hostname && link.getAttribute("href")) {
        link.addEventListener("click", e => {
          e.preventDefault();
          const href = link.getAttribute("href");
          document.body.classList.add("fade-out");
          setTimeout(() => {
            window.location = href;
          }, 500); // match CSS transition time
        });
      }
    });
  });