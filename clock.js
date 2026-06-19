function updateClock() {
    let now = new Date();
    
    // 1. Handle Time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let timeString = `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;
    document.getElementById('time').textContent = timeString;

    // 2. Handle Date (DD/MM/YYYY)
    let day = now.getDate();
    let month = now.getMonth() + 1; // Months are 0-indexed
    let year = now.getFullYear();

    let dateString = `Date: ${padZero(day)}/${padZero(month)}/${year}`;
    document.getElementById('date').textContent = dateString;
}

// Helper function to add leading zeros
function padZero(num) {
    return num < 10 ? '0' + num : num;
}

// Run the clock immediately on load, then update every second
updateClock();
setInterval(updateClock, 1000);