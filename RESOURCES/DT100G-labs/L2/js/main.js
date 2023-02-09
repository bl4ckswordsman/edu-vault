
// noinspection SpellCheckingInspection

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

                document.getElementById("mainnavlist").innerHTML +=  "<li id='"+jsonData.channels[i].id+"' descr='"+jsonData.channels[i].tagline+"'>" +
                    "<img id='img_" + jsonData.channels[i].id + "' src='" + jsonData.channels[i].image + "'width='30' height='30'>"

                    +jsonData.channels[i].name+"</li>";




                document.getElementById("searchProgram").innerHTML += "<option value='"+jsonData.channels[i].id+"'>" +
                    ""+jsonData.channels[i].name+"</option>";
                //console.log("TAG:-"+jsonData.channels[0].image+"-");

            }
        })
        .catch(error => {
            console.log('There was an error '+error);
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
        let channelid;
        if (e.target.tagName=="LI") {
            channelid = e.target.id;
        } else if (e.target.tagName=="IMG"){        //If the click target is an image, remove the "img_" part
            let tempId = channelid = e.target.id;   // from the image id string
            channelid = tempId.slice(4);
        } else {
            return;         // ignore clicks on other irrelevant elements
        }
        var channelName = e.target.name;
        console.log("TYPE:::"+e.target.tagName);
        console.log("ID:::"+channelid);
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

        console.log("DESCR::::"+e.target.dl);
        console.log("DESCR222::::"+(e.target).getAttribute('descr'));

        var channelDescr;
        let url2 = baseURL + "channels/" + channelid + "?format=json";
        fetch(url2, {method: 'GET'})
            .then(response => response.text())
            .then(data => {
                var jsonData = JSON.parse( data );
                channelDescr = jsonData?.channel?.tagline;
                //console.log(JSON.stringify(channelDescr))
            })
            .catch(error => {
                console.log('There was an error: '+error);
            });


        let playSuffix = "playlists/rightnow?format=json&channelid=";
        let playURL = baseURL + playSuffix + channelid;
        fetch(playURL, {method: 'GET'})
            .then(response => response.text())
            .then(data => {
                var jsonData = JSON.parse( data );
                /*let obj = jsonData.playlist.previoussong.title;
                let obj2 = jsonData.playlist.channel.name;
                let obj3 = jsonData.playlist.channel.name;*/

                /*let nextSong = "";
                if (JSON.stringify(jsonData?.playlist?.song)==='{}'){
                    nextSong = "(Otillgänglig information)";
                    console.log("NOOOOOOOOO INFOOOOO");
                } else {
                    nextSong = jsonData?.playlist?.song?.title;
                }*/






                /*if (JSON.stringify(jsonData.playlist.song.title) == "undefined"){
                    nextSong = "Otillgänglig";
                } else {nextSong = jsonData.playlist.song.title; }*/

                //console.log("PREV:::"+JSON.stringify(obj));
                //console.log("NEXT:::"+JSON.stringify(obj2));
                //console.log("NEXT:::"+JSON.stringify(obj3));
                document.getElementById("info").innerHTML =  "<article <p><h2>"+jsonData.playlist.channel.name+"</h2><h1>"+(e.target).getAttribute('descr')+"</h1></p>  </article>" + "<p> Previous song:  "+jsonData?.playlist?.previoussong?.artist+" - "+jsonData?.playlist?.previoussong?.title+" " +
                    "<br> Next song:  "+jsonData?.playlist?.song?.artist+" - "+jsonData?.playlist?.song?.title+"</p>";
            })
            .catch(error => {
                console.log('There was an error: '+error);
            });


    })

})// End of DOM content loaded