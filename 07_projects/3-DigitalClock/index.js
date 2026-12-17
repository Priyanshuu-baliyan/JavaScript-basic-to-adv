// const clock = document.getElementById('clock')

// setInterval(function () {
//     let date = new Date();
//     // console.log(date.toLocaleTimeString())
//     clock.innerHTML = date.toLocaleTimeString()
// }, 1000)

const clock = document.getElementById('clock');

function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString('en-IN'); // e.g., 11:31:05 AM
    const date = now.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    }); // e.g., Thu, 17 Dec 2026

    clock.textContent = `${time}\n${date}`;
}

updateClock();
setInterval(updateClock, 1000);