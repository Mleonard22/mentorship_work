const name = document.getElementById("name-save");

function savingName() {
    localStorage.setItem("userName", "Mwai")
}

const button = document.getElementById("darkMode"); 

button.addEventListener("click", () => {
    document.body.classList.toggle("dark")
})