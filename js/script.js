document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       BOTÓN LIKE
    ========================== */
    document.querySelectorAll(".like-btn").forEach(btn => {
        const count = btn.querySelector(".like-count");
        const text = btn.querySelector(".like-text");
        let liked = false;

        btn.addEventListener("click", () => {
            liked = !liked;
            btn.classList.toggle("liked");

            let num = parseInt(count.textContent);
            count.textContent = liked ? num + 1 : num - 1;

            text.textContent = liked ? "Te gusta" : "Like";
        });
    });



    /* =========================
       MENÚ HAMBURGUESA
    ========================== */
   const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
    nav.classList.toggle("show");
});


});
