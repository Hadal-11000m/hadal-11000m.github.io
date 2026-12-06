import Webamp from "https://unpkg.com/webamp@^2";

const webamp = new Webamp({
    initialSkin: {
    url: "./skins/Sno-Amp_2.wsz"
    },
    initialTracks: [
      {
        metaData: { artist: "Artiste", title: "Titre" },
        url: "musique/morceau.mp3",
        duration: 215   // en secondes, évite à Webamp de lire le fichier pour la trouver
      }
    ]
});

let images=[];

function clock() {
    let time=new Date();

    let hours=time.getHours();
    let array_h=hours.toString().split("");

    let minutes=time.getMinutes();
    let array_m=minutes.toString().split("");

    let seconds=time.getSeconds();
    let array_s=seconds.toString().split("");

    document.getElementById("H1").innerText=array_h[0];
    document.getElementById("H2").innerText=array_h[1];
    document.getElementById("M1").innerText=array_m[0];
    document.getElementById("M2").innerText=array_m[1];
    document.getElementById("S1").innerText=array_s[0];
    document.getElementById("S2").innerText=array_s[1];
}


clock();
setInterval(clock,1000);
webamp.renderWhenReady(document.getElementById("app"));