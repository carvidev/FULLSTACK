let miDiv = document.querySelector("#miId")
miDiv.addEventListener("dblclick", cambiaColor)

function cambiaColor() {
    miDiv.style.color = "blue"
    miDiv.style.backgroundColor = "yellow"
}

miDiv.addEventListener("mouseout", vuelveOriginal)
function vuelveOriginal() {
    miDiv.style.color = "black"
    miDiv.style.backgroundColor = "white"
}
