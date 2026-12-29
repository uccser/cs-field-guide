import $ from "jquery";
import { getUrlParameter } from "../support/parameters";

// shared by the functions below
let newText;

var words_file_location = "/static/interactives/password-strength-dict/passwords.txt";
newText = [];

$("#crackButton").click(function () {
    crack();
});

$("#psw").keypress(function (e) {
    if (e.which == 13) {
        e.preventDefault();
        crack();
    }
});

window.addEventListener("load", function () {
    var request = new XMLHttpRequest();
    request.open("get", words_file_location, "false");
    request.onreadystatechange = function () {
        if (request.readyState === 4) {
            if (request.status === 200 || request.status == 0) {
                var allText = request.responseText;
                newText = allText.split(/\r?\n/);
            }
        }
    };
    request.send(null);
    if (getUrlParameter("hide-link") == "true") {
        document.getElementById("linkToBrute").style.visibility = "hidden";
    }
});

function crack() {
    var input = document.getElementById("psw").value;
    if (input.length == 0) {
        document.getElementById("timeToCrack").innerHTML = "Nothing Entered";
    } else if (newText.includes(input)) {
        document.getElementById("timeToCrack").innerHTML = "Cracked";
    } else {
        document.getElementById("timeToCrack").innerHTML = "This password isn't in our dictionary";
    }
}
