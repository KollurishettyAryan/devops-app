function randomUsage() {
    document.getElementById("cpu").innerHTML = Math.floor(Math.random() * 100) + "%";
    document.getElementById("memory").innerHTML = Math.floor(Math.random() * 100) + "%";
    document.getElementById("disk").innerHTML = Math.floor(Math.random() * 100) + "%";
}

setInterval(randomUsage, 3000);

