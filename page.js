const button = document.getElementById("still");
button.addEventListener("click", () => {
  const still = document.getElementById("page").classList.toggle("still");
  button.textContent = still ? "Start the movement" : "Stop the movement";
});
