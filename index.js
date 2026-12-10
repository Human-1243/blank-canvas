const content = document.getElementById("content");

let lineCount = 1;

window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 10) {
        lineCount++;

        const newLine = document.createElement("p");
        newLine.textContent = "Line " + lineCount;

        content.appendChild(newLine);
    }
});
