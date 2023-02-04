
"use strict";

var baseURL = "https://api.sr.se/api/v2/";

//
// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function(){
    //
    // Read SR channels and dynamically create list of channels
    let url = baseURL + "channels?size=100&format=json";
    fetch(url, {method: 'GET'})
        .then(response => response.text())
        .then(data => {
            var jsonData = JSON.parse( data );
            for(var i=0; i < jsonData.channels.length; i++){
                document.getElementById("mainnavlist").innerHTML += "<li id='"+jsonData.channels[i].id+"'>"+jsonData.channels[i].name+"</li>";
                document.getElementById("searchProgram").innerHTML += "<option value='"+jsonData.channels[i].id+"'>"+jsonData.channels[i].name+"</option>";
            }
        })
        .catch(error => {
            alert('There was an error '+error);
        });

    //
    // Create eventlistener for click on search program
    document.getElementById('searchbutton').addEventListener("click", function(e){
        alert("You clicked: "+document.getElementById("searchProgram").value);
    })

    function play(url) {
        return new Promise(function(resolve, reject) { // return a promise
            //var audio = new Audio();                     // create audio wo/ src
            audio.preload = "auto";                      // intend to play through
            audio.autoplay = true;                       // autoplay when loaded
            audio.onerror = reject;                      // on error, reject
            //audio.onended = resolve;                     // when done, resolve
            audio.src = url
        }).catch(error=>{
            alert('Error playing audio stream: '+error);
        });
    }

    var audio = new Audio;
    let audioIsPlaying = false;
    //
    // Create eventlistener for clicks on dynamically created list of channels in mainnavlist
    document.getElementById('mainnavlist').addEventListener("click", function(e){
        var channelid = e.target.id;
        var audioBaseURL = "http://sverigesradio.se/topsy/direkt/srapi/";
        var audioURL = "audiourltemplates/liveaudiotypes/";
        var audioFormat = ".mp3";
        /*if (!audio.paused){
            //audio.pause();
            //audio.currentTime=0;
            audio=null;
        }*/
        console.log("Audio content:¤"+audio+"¤");
        var url = audioBaseURL + channelid + audioFormat;
        var url2 = baseURL + audioURL + audioFormat;
        if (!audio.paused){
            audio.pause();
            audioIsPlaying=false;
        }
        play(url).then(function() {
            alert("Live audio ended!");
        })
        audioIsPlaying = true;
        /*audio = new Audio(audioBaseURL + channelid + audioFormat);

        console.log(audioBaseURL + channelid + audioFormat);
        audio.load()
        audio.play().then(r => );*/

    })

})// End of DOM content loaded