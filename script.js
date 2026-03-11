let selectedMood = "";

let moodData = JSON.parse(localStorage.getItem("moods")) || [];

function setMood(mood){

selectedMood = mood;

alert("Selected mood: " + mood);

}

function saveMood(){

let note = document.getElementById("note").value;

if(selectedMood === ""){
alert("Please select a mood");
return;
}

let entry = {
mood: selectedMood,
note: note,
date: new Date().toLocaleDateString()
};

moodData.push(entry);

localStorage.setItem("moods", JSON.stringify(moodData));

document.getElementById("note").value = "";

displayHistory();
}

function displayHistory(){

let history = document.getElementById("history");

history.innerHTML="";

moodData.forEach(item => {

let li = document.createElement("li");

li.innerHTML =
item.date + " - " + item.mood + "<br>" + item.note;

history.appendChild(li);

});

}

function resetData(){

if(confirm("Are you sure you want to delete all mood entries?")){

localStorage.removeItem("moods");

moodData = [];

displayHistory();

}

}

displayHistory();