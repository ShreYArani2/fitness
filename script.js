 function addWorkout() {
    const name = document.getElementById("workoutName").value;
    const duration = document.getElementById("duration").value;

    if (!name || !duration) {
        alert("Please enter workout details");
        return;
    }

    const li = document.createElement("li");
    li.textContent = `${name} - ${duration} mins`;

    document.getElementById("workoutList").appendChild(li);

    document.getElementById("workoutName").value = "";
    document.getElementById("duration").value = "";
}
function updateCalories() {
    let value = Number(document.getElementById("caloriesInput").value);
    let current = Number(document.getElementById("calories").innerText);
    document.getElementById("calories").innerText = current + value;
}

function updateSteps() {
    let value = Number(document.getElementById("stepsInput").value);
    let current = Number(document.getElementById("steps").innerText);
    document.getElementById("steps").innerText = current + value;
}

function updateWater() {
    let value = Number(document.getElementById("waterInput").value);
    let current = Number(document.getElementById("water").innerText);
    document.getElementById("water").innerText = (current + value).toFixed(1);
}

function updateWorkouts() {
    let value = Number(document.getElementById("workoutInput").value);
    let current = Number(document.getElementById("workouts").innerText);
    document.getElementById("workouts").innerText = current + value;
}
