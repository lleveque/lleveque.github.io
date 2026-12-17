const pagename = window.location.pathname.split("/").pop();
const day = pagename.substring(0,pagename.indexOf(".html")) || pagename;
const intDay = parseInt(day)
const lock = new Date((new Date('2026-12-' + day)).toDateString());
const square = document.getElementById("square-3d")
const playerDiv = document.getElementById("player")
const transport = document.getElementById("transport")
const previous = document.getElementById("previous")
const next = document.getElementById("next")
const date = document.getElementById("date")

const today = new Date()

/* TODO
User flow :
- First visit: only display present, animate on click + display player + store progress + play()
- Next visits: display puzzle only, play() on click
- On play : show controls, show jaquette ?
- On pause : hide controls, show puzzle piece ?
*/

let player
if(today >= lock)
{
  player = new GreenAudioPlayer('#player', {'showDownloadButton': true});
  player.player.addEventListener("ended", (event) => {window.location.href = './' + nextPage + '.html';})
  player.player.addEventListener("play", () => { square.classList.add("playing"); playerDiv.classList.add("playing"); })
  player.player.addEventListener("pause", () => { square.classList.remove("playing"); playerDiv.classList.remove("playing"); })

  square.style.display = "block";
  transport.style.visibility = "visible";

  date.innerHTML = '<a href="./index.html">' + day + '</a>';
  if(intDay > 1)
  {
    previousPage = (intDay-1).toString().padStart(2,'0')
    previous.style.visibility = "visible";
    previous.innerHTML = '<a href="' + previousPage + '.html">ᐊ</a>'
  }
  date.style.visibility = "visible"
  if ((today.getDate() > intDay || today > (new Date("2026-12-24")) ) && intDay < 24)
  {
    nextPage = (intDay+1).toString().padStart(2,'0')
    next.innerHTML = '<a href="./' + nextPage + '.html">ᐅ</a>'
    next.style.visibility = "visible";
    
    player.player.addEventListener("ended", (event) => {window.location.href = './' + nextPage + '.html';})
  }
}
else { for (p of document.querySelectorAll('#player audio')) { p.pause(); } }

function disco() { document.body.style = "background: linear-gradient(var(--gradient-angle), #d5fb81, #d7777d); animation: 3.86667s gradient-rotate linear infinite;" }