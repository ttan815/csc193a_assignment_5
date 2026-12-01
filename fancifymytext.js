
function makeTextBigger() {
    document.getElementById("textArea").style.fontSize = "24pt";
}
function changeTextStyle() {
    let textArea = document.getElementById("textArea");
    let fancy = document.getElementById("fancyShmancy");
    if (fancy.checked) {
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";
    } else {
        textArea.style.fontWeight = "normal";
        textArea.style.color = "black";
        textArea.style.textDecoration = "none";
    }
}
function moo() {
    let textArea = document.getElementById("textArea");

    let str = textArea.value.toUpperCase();
    let parts = str.split(".");
    str = parts.join("-Moo.");
    textArea.value = str;
}
