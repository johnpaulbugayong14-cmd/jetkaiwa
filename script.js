const announcementList = document.getElementById("announcement-list")

firebase.firestore().collection("announcements")
.orderBy("date","desc")
.onSnapshot(snapshot=>{

announcementList.innerHTML=""

snapshot.forEach(doc=>{

let data = doc.data()

announcementList.innerHTML += `
<div class="post">
<h3>${data.title}</h3>
<p>${data.content}</p>
</div>
`

})

})

const postList = document.getElementById("post-list")

firebase.firestore().collection("posts")
.orderBy("date","desc")
.onSnapshot(snapshot=>{

postList.innerHTML=""

snapshot.forEach(doc=>{

let data = doc.data()

postList.innerHTML += `
<div class="post">
<h3>${data.title}</h3>
<p>${data.content}</p>
</div>
`

})

})