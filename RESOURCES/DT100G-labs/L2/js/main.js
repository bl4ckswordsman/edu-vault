/* Author: Author - DT100G MiUn */
// noinspection SpellCheckingInspection

"use strict";

var baseURL = "https://api.sr.se/api/v2/";
//
// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function () {
    //
    // Read SR channels and dynamically create list of channels
    let url = baseURL + "channels?size=100&format=json";
    fetch(url, {method: 'GET'})
        .then(response => response.text())
        .then(data => {
            var jsonData = JSON.parse(data);
            for (var i = 0; i < jsonData.channels.length; i++) {
                // Add channel id, description/tagline, image and name to a li element, and add that element to
                //  mainavlist's innerHTML
                document.getElementById("mainnavlist").innerHTML += "<li id='" + jsonData?.channels[i]?.id +
                    "' descr='" + jsonData?.channels[i]?.tagline + "'>" + "<img id='img_" + jsonData?.channels[i]?.id +
                    "' descr='" + jsonData?.channels[i]?.tagline + "' src='" + jsonData?.channels[i]?.image + "'width='30' height='30'>"
                    + jsonData?.channels[i]?.name + "</li>";

                // Add channel id and name to an option in searchProgram
                document.getElementById("searchProgram").innerHTML += "<option value='" + jsonData?.channels[i]?.id + "'>" +
                    "" + jsonData?.channels[i]?.name + "</option>";
            }
        })
        .catch(error => {
            alert("There was an error " + error);
        });

    //
    // Create eventlistener for click on search program
    document.getElementById('searchbutton').addEventListener("click", function (e) {
        var channelid = document.getElementById("searchProgram").value;

        let tableauSuffix = "scheduledepisodes?format=json&channelid=";
        let playURL = baseURL + tableauSuffix + channelid;
        // Empty the info innerHTML
        document.getElementById("info").innerHTML = "";
        fetch(playURL, {method: 'GET'})
            .then(response => response.text())
            .then(data => {
                var jsonData = JSON.parse(data);
                for (var i = 0; i < jsonData.schedule.length; i++) {
                    // Reformat the starttimeutc JSON data
                    var jsonDate = jsonData?.schedule[i]?.starttimeutc;
                    var timeInMs = jsonDate?.match(/\d+/)[0];
                    var date = new Date(parseInt(timeInMs));


                    // Add title, description and start time to an arcticle element and add that element to "info"
                    document.getElementById("info").innerHTML += "<article <p><h2>" + jsonData?.schedule[i]?.title +
                        "</h2><h1>" + jsonData?.schedule[i]?.description + "</h1></p> <p> " + date + "</p> </article>";
                }
            })
            .catch(error => {
                alert("There was an error: " + error);
            });
    })

    let audio = new Audio;          // create audio without src
    let audioIsPlaying = false;

    function play(audioObj, url) {
        return new Promise(function (resolve, reject) { // return a promise
            audioObj.preload = "auto";                      // intend to play through
            audioObj.autoplay = true;                       // autoplay when .src is loaded
            audioObj.onerror = reject;                      // on error, reject
            audioObj.src = url;
        }).catch(error => {
            alert("Error playing audio stream: " + error);
        });
    }

    //
    // Create eventlistener for clicks on dynamically created list of channels in mainnavlist
    document.getElementById('mainnavlist').addEventListener("click", function (e) {
        let channelid;
        if (e.target.tagName == "LI") {
            channelid = e.target.id;
        } else if (e.target.tagName == "IMG") {         // If the click target is an image, remove the "img_" part
            let tempId = channelid = e.target.id;       //  from the image id string so that audio playback succeeds as
            channelid = tempId.slice(4);                //  it would if the click target was a li element
        } else {
            return;         // ignore clicks on other irrelevant elements
        }

        var audioBaseURL = "http://sverigesradio.se/topsy/direkt/srapi/";
        var audioFormat = ".mp3";
        var url = audioBaseURL + channelid + audioFormat;

        if (!audio.paused) {                    // Check if audio is already playing
            audio.pause();
            audioIsPlaying = false;
        }
        play(audio, url).then(function () {     // Alert if the audio stream gets interrupted
            alert("Live audio ended!");
        })
        audioIsPlaying = true;

        let playSuffix = "playlists/rightnow?format=json&channelid=";
        let playURL = baseURL + playSuffix + channelid;
        fetch(playURL, {method: 'GET'})
            .then(response => response.text())
            .then(data => {
                var jsonData = JSON.parse(data);

                // Add playlist data to info's innerHTML
                document.getElementById("info").innerHTML = "<article <p><h2>" + jsonData.playlist.channel.name +
                    "</h2><h1>" + (e.target).getAttribute('descr') + "</h1></p>  </article>" + "<p> Previous song:  " +
                    jsonData?.playlist?.previoussong?.artist + " - " + jsonData?.playlist?.previoussong?.title + " " +
                    "<br> Next song:  " +
                    jsonData?.playlist?.song?.artist + " - " +
                    jsonData?.playlist?.song?.title + "</p>";
            })
            .catch(error => {
                alert("There was an error: " + error);
            });
    })

})// End of DOM content loaded