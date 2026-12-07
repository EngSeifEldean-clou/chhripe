/*
guest-name
name-initial
guest-fullName
editBtn
userName
*/

function getFirstName(name) {
    return name.slice(0, name.indexOf(" "));
}

function getInitials(name) {
    return (
        name.charAt(0).toUpperCase() +
        name.charAt(name.indexOf(" ") + 1).toUpperCase()
    );
}

function editBtn() {
    let name = prompt("Enter your full name (first and last):");
    if (name.indexOf(" ") == -1) {
        alert("Please enter your first AND last name.");
    } else {
        document.getElementById("guest-name").innerHTML =
            "Hi, " + getFirstName(name) + " !";
        document.getElementById("name-initial").innerHTML = getInitials(name);
        document.getElementById("guest-fullName").innerHTML = name;
    }
}

function setUserName() {
    let username = prompt("Choose a username (3-12 characters, no spaces):");
    if (username.length < 3 || username.length > 12) {
        alert("Username must be 3-12 characters.");
    } else if (username.includes(" ")) {
        alert("No spaces allowed");
    } else {
        document.getElementById("userName").innerHTML = "@" + username;
    }
}


function emailChecker() {
    let email = prompt("Enter an email address:");
    let result = document.getElementById("check-email");
    if (email.includes("@") && email.includes(".")) {
        result.innerHTML =
            "Looks valid. Domain: " + email.substring(email.indexOf("@") + 1);
        result.style.color = "#059669";
    } else {
        result.innerHTML =
            "Not a Valid Email."
        result.style.color = "#e11d48";
    }
}


function creatPost() {
    let text = prompt("What is happening?");
    if (text.length === 0) {
        alert("Your post is empty!");
    } else {
        let posts = document.getElementById("posts");
        posts.innerHTML =
            '<article class="flex gap-3 bg-cloud p-4 rounded-2xl shadow-sm mt-4">' +
            '<img src="images/avatar-2.svg" class="w-12 h-12 rounded-full" alt="avatar-2">' +
            "<div>" +
            '<h5 class="font-bold">' +
            document.getElementById("guest-fullName").innerHTML +
            ' <span class="text-gray-500 font-normal">' +
            document.getElementById("userName").innerHTML +
            "  .Just Now </span> </h5>" +
            "<p>" +
            text +
            "</p>" +
            "</div>" +
            "</article>" +
            posts.innerHTML;
            document.getElementById("post-count").innerHTML = 
             Number(document.getElementById("post-count").innerHTML) + 1;
    }
}