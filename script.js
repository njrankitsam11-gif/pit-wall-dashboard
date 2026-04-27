// script.js

// 1. Date & Ticker Setup
document.getElementById('current-date').textContent = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }).toUpperCase();

// 2. Countdown Timer
const miamiGPDate = new Date("May 3, 2026 15:00:00").getTime();

const countdownFn = setInterval(() => {
    const now = new Date().getTime();
    const distance = miamiGPDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("cd-days").textContent = days.toString().padStart(2, '0');
    document.getElementById("cd-hours").textContent = hours.toString().padStart(2, '0');
    document.getElementById("cd-mins").textContent = minutes.toString().padStart(2, '0');
    document.getElementById("cd-secs").textContent = seconds.toString().padStart(2, '0');

    if (distance < 0) {
        clearInterval(countdownFn);
        document.getElementById("countdown").innerHTML = "<h3>RACE HAS STARTED</h3>";
    }
}, 1000);

// 3. Data Population

const driversStandings = [
    { pos: 1, name: "Andrea Kimi Antonelli", pts: 97, team: "mercedes", tag: "MER", flag: "🇮🇹", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Kimi_Antonelli_at_the_2025_US_Grand_Prix_in_Austin%2C_TX_%28cropped%29.jpg/500px-Kimi_Antonelli_at_the_2025_US_Grand_Prix_in_Austin%2C_TX_%28cropped%29.jpg" },
    { pos: 2, name: "George Russell", pts: 84, team: "mercedes", tag: "MER", flag: "🇬🇧", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/KingsLeonSilverstne040724_%2828_of_112%29_%2853838006028%29_%28cropped%29.jpg/500px-KingsLeonSilverstne040724_%2828_of_112%29_%2853838006028%29_%28cropped%29.jpg" },
    { pos: 3, name: "Charles Leclerc", pts: 68, team: "ferrari", tag: "FER", flag: "🇲🇨", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3978_by_Stepro_%28cropped2%29.jpg/500px-2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3978_by_Stepro_%28cropped2%29.jpg" },
    { pos: 4, name: "Lewis Hamilton", pts: 59, team: "ferrari", tag: "FER", flag: "🇬🇧", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Prime_Minister_Keir_Starmer_meets_Sir_Lewis_Hamilton_%2854566928382%29_%28cropped%29.jpg/500px-Prime_Minister_Keir_Starmer_meets_Sir_Lewis_Hamilton_%2854566928382%29_%28cropped%29.jpg" },
    { pos: 5, name: "Max Verstappen", pts: 52, team: "redbull", tag: "RBR", flag: "🇳🇱", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3973_by_Stepro_%28medium_crop%29.jpg/500px-2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3973_by_Stepro_%28medium_crop%29.jpg" },
    { pos: 6, name: "Lando Norris", pts: 48, team: "mclaren", tag: "MCL", flag: "🇬🇧", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3968_by_Stepro_%28cropped2%29.jpg/500px-2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3968_by_Stepro_%28cropped2%29.jpg" },
    { pos: 7, name: "Oscar Piastri", pts: 35, team: "mclaren", tag: "MCL", flag: "🇦🇺", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/2026_Chinese_GP_-_Oscar_Piastri_%28cropped%29_%28cropped%29.jpg/500px-2026_Chinese_GP_-_Oscar_Piastri_%28cropped%29_%28cropped%29.jpg" },
    { pos: 8, name: "Fernando Alonso", pts: 22, team: "aston", tag: "AMR", flag: "🇪🇸", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Alonso-68_%2824710447098%29.jpg/500px-Alonso-68_%2824710447098%29.jpg" }
];

const constructorsStandings = [
    { pos: 1, name: "Mercedes", pts: 181, team: "mercedes", tag: "MER", flag: "🇩🇪", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/2024-08-24_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3434_by_Stepro.jpg/500px-2024-08-24_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3434_by_Stepro.jpg" },
    { pos: 2, name: "Ferrari", pts: 127, team: "ferrari", tag: "FER", flag: "🇮🇹", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Carlos_Sainz_Chinese_GP_2024.jpg/500px-Carlos_Sainz_Chinese_GP_2024.jpg" },
    { pos: 3, name: "McLaren", pts: 83, team: "mclaren", tag: "MCL", flag: "🇬🇧", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3805_by_Stepro.jpg/500px-2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3805_by_Stepro.jpg" },
    { pos: 4, name: "Red Bull Racing", pts: 65, team: "redbull", tag: "RBR", flag: "🇦🇹", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Max_Verstappen_2024_Chinese_GP.jpg/500px-Max_Verstappen_2024_Chinese_GP.jpg" },
    { pos: 5, name: "Aston Martin", pts: 31, team: "aston", tag: "AMR", flag: "🇬🇧", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/2024-08-24_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3318_by_Stepro.jpg/500px-2024-08-24_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3318_by_Stepro.jpg" }
];

const calendar2026 = [
    { rnd: 1, name: "Bahrain Grand Prix", date: "Feb 28 - Mar 2", completed: true },
    { rnd: 2, name: "Saudi Arabian Grand Prix", date: "Mar 6 - 8", completed: true },
    { rnd: 3, name: "Australian Grand Prix", date: "Mar 20 - 22", completed: true },
    { rnd: 4, name: "Japanese Grand Prix", date: "Apr 3 - 5", completed: true },
    { rnd: 5, name: "Chinese Grand Prix", date: "Apr 17 - 19", completed: true },
    { rnd: 6, name: "Miami Grand Prix", date: "May 1 - 3", next: true },
    { rnd: 7, name: "Emilia Romagna Grand Prix", date: "May 15 - 17" },
    { rnd: 8, name: "Monaco Grand Prix", date: "May 22 - 24" },
    { rnd: 9, name: "Canadian Grand Prix", date: "Jun 5 - 7" },
    { rnd: 10, name: "Spanish Grand Prix", date: "Jun 19 - 21" }
];

// Populate Standings
function renderStandings(containerId, data, inlineImage = false) {
    const list = document.querySelector(`#${containerId} .standings-list`);
    let html = '';
    data.forEach(item => {
        let nameHtml = `<span style="margin-right:8px;">${item.flag}</span>${item.name}`;
        if (inlineImage && item.img) {
            nameHtml += ` <img src="${item.img}" alt="car" style="height:24px; width:auto; margin-left:10px; border-radius:2px; vertical-align:middle;">`;
        }
        
        html += `
            <li class="standing-row" ${!inlineImage ? `data-img="${item.img || ''}"` : ''}>
                <span class="standing-pos">${item.pos}</span>
                <span class="standing-name">${nameHtml} <span class="team-tag ${item.team}">${item.tag}</span></span>
                <span class="standing-pts">${item.pts} PTS</span>
            </li>
        `;
    });
    list.innerHTML = html;
}

renderStandings('drivers-standings', driversStandings, false);
renderStandings('constructors-standings', constructorsStandings, true);

// Populate Calendar
const calList = document.getElementById('calendar-list');
let calHtml = '';
calendar2026.forEach(race => {
    let classes = 'calendar-item';
    if(race.completed) classes += ' completed';
    if(race.next) classes += ' next';
    
    calHtml += `
        <li class="${classes}">
            <div>
                <div class="race-name">Round ${race.rnd}: ${race.name}</div>
                ${race.next ? '<div class="race-date" style="color:var(--accent-color); font-weight:bold; margin-top:5px;">NEXT RACE</div>' : ''}
            </div>
            <div class="race-date">${race.date}</div>
        </li>
    `;
});
calList.innerHTML = calHtml;

// Tab Switching logic
window.switchTab = function(tabName) {
    // Buttons
    document.querySelectorAll('.tab').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Content
    document.querySelectorAll('.standings-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`${tabName}-standings`).classList.add('active');
};

// Hover Preview Logic
const hoverPreview = document.getElementById('hover-preview');
const hoverImg = document.getElementById('hover-img');

document.addEventListener('mousemove', (e) => {
    // Offset the image slightly above the cursor
    if (hoverPreview.classList.contains('show')) {
        hoverPreview.style.left = e.clientX + 'px';
        hoverPreview.style.top = e.clientY - 20 + 'px';
    }
});

document.querySelectorAll('.standing-row').forEach(row => {
    row.addEventListener('mouseenter', (e) => {
        const imgSrc = row.getAttribute('data-img');
        if (imgSrc) {
            hoverImg.src = imgSrc;
            hoverPreview.classList.add('show');
            hoverPreview.style.left = e.clientX + 'px';
            hoverPreview.style.top = e.clientY - 20 + 'px';
        }
    });

    row.addEventListener('mouseleave', () => {
        hoverPreview.classList.remove('show');
    });
});
