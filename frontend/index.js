var user=[
    { "name":"John Doe", 
        "gender":"MALE", 
        "image":"john.png" 
    },
    { "name":"Jane Doe", 
        "gender":"FEMALE", 
        "image":"jane.png" }
]

var curid=0;

function toggleUser(){
    curid=(curid+1)%user.length;
    var userName=document.getElementById("username");
    var userImage=document.getElementById("userimage");
    var userGender=document.getElementById("usergender");
    userName.innerHTML=user[curid].name;
    userImage.src=user[curid].image;
    userGender.innerHTML=user[curid].gender;
}

function randomUser(){

    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var userName=document.getElementById("username");
        var userImage=document.getElementById("userimage");
        var userGender=document.getElementById("usergender");
        userName.innerHTML=data.results[0].name.first + " " + data.results[0].name.last;
        userImage.src=data.results[0].picture.large;
        userGender.innerHTML=data.results[0].gender;
    })
    .catch(function(err){
        console.log(err);
    })
}

function myRandomUser(){
    fetch("http://localhost:5000/api/users/randomuser")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var userName=document.getElementById("username");
        var userImage=document.getElementById("userimage");
        var userGender=document.getElementById("usergender");
        userName.innerHTML=data.name;
        userImage.src=data.image;
        userGender.innerHTML=data.gender;
    })
    .catch(function(err){
        console.log(err);
    })
}
