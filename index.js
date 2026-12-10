const content = document.getElementById("content");

window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 10) {

        const newLine = document.createElement("p");
        newLine.textContent = "Testing\n";

        content.appendChild(newLine);
    }
});
