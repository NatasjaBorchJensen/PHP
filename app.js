window.addEventListener("scroll", () => {
    const dog = document.getElementById("dog");
    const bowl = document.querySelector(".bowl");

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = scrollTop / docHeight;

    const screenWidth = window.innerWidth;

    // start helt til højre
    const start = screenWidth - 150;

    // slut ved skålen
    const bowlPosition = bowl.getBoundingClientRect().left;

    // bevæg fra højre → venstre
    const moveX = start - (start - bowlPosition - 80) * scrollPercent;

    dog.style.left = moveX + "px";
});