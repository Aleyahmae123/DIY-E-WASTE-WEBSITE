// Modal logic
    const modal = document.getElementById("materialsModal");
    const closeBtn = document.querySelector(".close");
    const materialsList = document.getElementById("materialsList");

    document.querySelectorAll(".tutorial-card").forEach(card => {
      card.addEventListener("click", () => {
        const materials = card.getAttribute("data-materials").split(",");
        materialsList.innerHTML = "";
        materials.forEach(item => {
          let li = document.createElement("li");
          li.textContent = item.trim();
          materialsList.appendChild(li);
        });
        modal.style.display = "flex";
      });
    });

    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });