const btn = document.getElementById("toggleButton");

btn.textContent = "Toggle to Dark mode";

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")) {
        btn.textContent = "Toggle to Light mode";
    }
    else {
        btn.textContent = "Toggle to Dark mode";
    }
})
