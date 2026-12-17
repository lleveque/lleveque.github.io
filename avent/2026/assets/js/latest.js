const square = document.getElementById("square-3d")
const playerDiv = document.getElementById("player")

fetch('calendar.json')
    .then(response => response.json()) // Parse JSON
    .then(data => buildLatestPlayer(data)) // Work with JSON data
    .catch(error => console.error('Error fetching JSON:', error));

let player

function buildLatestPlayer(calendar)
{
  const today = new Date()

  let upperBound = (today <= new Date("2026-12-24")) ? today.getDate() : 24;
  dayString = upperBound.toString().padStart(2,'0');

  let thumbnail = document.createElement("img");
  thumbnail.setAttribute("src", "assets/png/" + dayString + "-" + calendar.songs[upperBound-1].shortName + "-thumbnail.png");
  // thumbnail.setAttribute("src", "assets/png/present.png");
  document.getElementById("square").appendChild(thumbnail);

  if(today > new Date("2026-11-30"))
  {
    let audioPlayer = document.createElement("audio");
    let audioSource = document.createElement("source");
    audioSource.setAttribute("src", "assets/mp3/" + dayString + "-" + calendar.songs[upperBound-1].shortName + ".mp3");
    audioSource.setAttribute("type", "audio/mp3");
    audioPlayer.appendChild(audioSource);
    playerDiv.appendChild(audioPlayer);

    player = new GreenAudioPlayer('#player', {'showDownloadButton': true});
    player.player.addEventListener("play", () => { square.classList.add("playing"); playerDiv.classList.add("playing"); })
    player.player.addEventListener("pause", () => { square.classList.remove("playing"); playerDiv.classList.remove("playing"); })

    square.style.display = "block";
    transport.style.visibility = "visible";

    date.innerHTML = '<a href="./index.html">' + dayString + '</a>';

    if(upperBound > 1)
    {
      previousPage = (upperBound-1).toString().padStart(2,'0')
      previous.style.visibility = "visible";
      previous.innerHTML = '<a href="' + previousPage + '.html">ᐊ</a>'
    }

    date.style.visibility = "visible"
  }
}