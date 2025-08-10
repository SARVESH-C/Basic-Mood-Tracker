const dateInput = document.getElementById("date");
const moodSelect = document.getElementById("mood");
const notesInput = document.getElementById("notes")
const saveBtn = document.getElementById("saveMood")
const tableBody = document.getElementById("moodTableBody")

let moodList = []; 

dateInput.value = new Date().toISOString().split("T")[0];

window.onload = () =>{
    moodList = loadMoodsFromStorage();
    displayMoods();
};

saveBtn.addEventListener("click",()=> {
    const date = dateInput.value;
    const mood = moodSelect.value;
    const notes= notesInput.value.trim();

    if(!date || !mood ){
        alert("Please fill in all fields.");
        return;
    }
    moodList.push({date,mood,notes});
    saveMoodToStorage(moodList);
    displayMoods();

    notesInput.value = "";
});

function saveMoodToStorage(moods) {
    localStorage.setItem("moods", JSON.stringify(moods));
}    
function loadMoodsFromStorage(){
    return JSON.parse(localStorage.getItem("moods")) || [];
}

function displayMoods(){
    tableBody.innerHTML = "";
    moodList.forEach((mood, index) => {
        const row = document.createElement("tr");

        row.classList.add(`mood-${mood.mood.toLowerCase()}`);

        row.innerHTML =`
        <td>${mood.date}</td>
        <td>${mood.mood}</td>
        <td>${mood.notes || "-"}</td>
        <td><button onclick="deleteMood(${index})">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });

}
function deleteMood(index){
    if(confirm("Are you sure you want to delete this entry? ")){
        moodList.splice(index,1);
        saveMoodToStorage(moodList);
        displayMoods();
    }
}