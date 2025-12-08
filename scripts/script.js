//we are going to make an event listner.. it will trigger woth DOM is loaded (aka upon vising webpage)
addEventListener("DOMContentLoaded", async function () {
  const response = await fetch("http://localhost:3000/api/songs");
  const songs = await response.json();

  let html = "";
  for (let song of songs) {
    let songID = song._id
    html += `<li>${song.title} - ${song.artist} - <a href="details.html?id=${songID}">Details</a> -</li>`
  }

  document.querySelector("#list_of_songs").innerHTML = html;
});
