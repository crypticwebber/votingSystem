const yes = document.getElementById("yesBtn");
const no = document.getElementById("noBtn");
const ctn = document.getElementById("CTN");

document.getElementById("yesBtn").onclick = () => {
    ctn.style.display = "block";

}
document.getElementById("noBtn").onclick = () => {
    document.getElementById("content").textContent = "Please get your PVC";
}