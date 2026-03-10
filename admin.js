function login(){

let email = document.getElementById("email").value
let password = document.getElementById("password").value

firebase.auth().signInWithEmailAndPassword(email,password)
.then(()=>{
alert("Logged in")
})
.catch(err=>alert(err.message))
}

function addAnnouncement(){

let title = document.getElementById("announcement-title").value
let content = document.getElementById("announcement-content").value

firebase.firestore().collection("announcements").add({
title:title,
content:content,
date:new Date()
})
}

function addPost(){

let title = document.getElementById("post-title").value
let content = document.getElementById("post-content").value

firebase.firestore().collection("posts").add({
title:title,
content:content,
date:new Date()
})
}