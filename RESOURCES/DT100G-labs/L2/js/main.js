
"use strict";

var baseURL = "https://api.sr.se/api/v2/";

//
// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function(){
    //
    let audio = new Audio;          // create audio without src
    let audioIsPlaying = false;

// Read SR channels and dynamically create list of channels
    let url = baseURL + "channels?size=100&format=json";
    fetch(url, {method: 'GET'})
        .then(response => response.text())
        .then(data => {
            var jsonData = JSON.parse( data );
            for(var i=0; i < jsonData.channels.length; i++){

                document.getElementById("mainnavlist").innerHTML +=  "<li id='"+jsonData.channels[i].id+"'>" +
                    "<img id='img_" + jsonData.channels[i].id + "' src='" + jsonData.channels[i].image + "'width='30' height='30'>"
                    +jsonData.channels[i].name+"</li>";


                document.getElementById("searchProgram").innerHTML += "<option value='"+jsonData.channels[i].id+"'>"+jsonData.channels[i].name+"</option>";
                //console.log("TAG:-"+jsonData.channels[0].image+"-");

            }
        })
        .catch(error => {
            alert('There was an error '+error);
        });


    function getValue(element, new_element){  //get value from @param element and assign it to @new_element
        document.getElementById(new_element).innerHTML += document.getElementById(element).value;
    }

    //
    // Create eventlistener for click on search program
    document.getElementById('searchbutton').addEventListener("click", function(e){
        //alert("You clicked: "+document.getElementById("searchProgram").value);
        //document.getElementById("right").className = "BIG";
        var channelid = document.getElementById("searchProgram").value;
        document.getElementById("info").innerHTML = "<h1>TEST</h1><article "+channelid+" </article> " ;
        //getValue("right","searchProgram");
    })

    function play(audioObj, url) {
        return new Promise(function(resolve, reject) { // return a promise
            //var audio = new Audio();
            audioObj.preload = "auto";                      // intend to play through
            audioObj.autoplay = true;                       // autoplay when .src is loaded
            audioObj.onerror = reject;                      // on error, reject
            audioObj.src = url;
        }).catch(error=>{
            alert('Error playing audio stream: '+error);
        });
    }

    //
    // Create eventlistener for clicks on dynamically created list of channels in mainnavlist
    document.getElementById('mainnavlist').addEventListener("click", function(e){
        var channelid = e.target.id;
        var channelName = e.target.name;
        var audioBaseURL = "http://sverigesradio.se/topsy/direkt/srapi/";
        //var audioURL = "audiourltemplates/liveaudiotypes/";
        var audioFormat = ".mp3";

        console.log("Audio content:¤"+audio+"¤");
        var url = audioBaseURL + channelid + audioFormat;
        //var url2 = baseURL + audioURL + audioFormat;
        if (!audio.paused){
            audio.pause();
            audioIsPlaying=false;
        }
        play(audio,url).then(function() {
            alert("Live audio ended!");
        })
        audioIsPlaying = true;






    })

})// End of DOM content loaded