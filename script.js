// 🔥 ოფიციალური და სტაბილური PNG ლოგოების ბაზა საფეხბურთო სერვერიდან
function getShield(teamName) {
    const logos = {
        "Real Madrid": "https://media.api-sports.io/football/teams/541.png",
        "Manchester City": "https://media.api-sports.io/football/teams/50.png",
        "Bayern Munich": "https://media.api-sports.io/football/teams/157.png",
        "Barcelona": "https://media.api-sports.io/football/teams/529.png",
        "Liverpool": "https://media.api-sports.io/football/teams/40.png",
        "Inter Milan": "https://media.api-sports.io/football/teams/505.png",
        "Arsenal": "https://media.api-sports.io/football/teams/42.png",
        "PSG": "https://media.api-sports.io/football/teams/85.png",
        "Dortmund": "https://media.api-sports.io/football/teams/165.png",
        "Juventus": "https://media.api-sports.io/football/teams/496.png",
        "Atletico": "https://media.api-sports.io/football/teams/530.png",
        "Leverkusen": "https://media.api-sports.io/football/teams/168.png",
        "AC Milan": "https://media.api-sports.io/football/teams/489.png",
        "Aston Villa": "https://media.api-sports.io/football/teams/66.png",
        "Atalanta": "https://media.api-sports.io/football/teams/499.png",
        "Benfica": "https://media.api-sports.io/football/teams/211.png",
        "Sporting": "https://media.api-sports.io/football/teams/228.png",
        "PSV": "https://media.api-sports.io/football/teams/224.png",
        "Feyenoord": "https://media.api-sports.io/football/teams/222.png",
        "Celtic": "https://media.api-sports.io/football/teams/247.png",
        "Brugge": "https://media.api-sports.io/football/teams/569.png",
        "Monaco": "https://media.api-sports.io/football/teams/91.png",
        "Lille": "https://media.api-sports.io/football/teams/79.png",
        "Stuttgart": "https://media.api-sports.io/football/teams/172.png"
    };

    if (logos[teamName]) {
        return `<img src="${logos[teamName]}" alt="${teamName}" class="fs-shield-icon">`;
    }
    return `<svg class="fs-shield-icon" viewBox="0 0 24 24" style="fill: #566573;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7s0 6 8 10z"/></svg>`;
}

// 24 კლუბის უნიკალური 11-კაციანი შემადგენლობები (Lineups)
const playersData = {
    "Real Madrid": ["Courtois", "Carvajal", "Militao", "Rüdiger", "Mendy", "Valverde", "Tchouameni", "Bellingham", "Rodrygo", "Mbappé", "Vinícius Jr."],
    "Manchester City": ["Ederson", "Walker", "Dias", "Akanji", "Gvardiol", "Rodri", "De Bruyne", "Bernardo", "Foden", "Grealish", "Haaland"],
    "Bayern Munich": ["Neuer", "Kimmich", "Upamecano", "Kim", "Davies", "Pavlovic", "Musiala", "Olise", "Gnabry", "Müller", "Harry Kane"],
    "Barcelona": ["Ter Stegen", "Koundé", "Cubarsí", "Martinez", "Balde", "Casadó", "Pedri", "Dani Olmo", "Yamal", "Raphinha", "Lewandowski"],
    "Liverpool": ["Alisson", "Alexander-Arnold", "Konaté", "Van Dijk", "Robertson", "Gravenberch", "Mac Allister", "Szoboszlai", "Salah", "Luis Díaz", "Núñez"],
    "Inter Milan": ["Sommer", "Pavard", "Acerbi", "Bastoni", "Dumfries", "Barella", "Çalhanoğlu", "Mkhitaryan", "Dimarco", "Thuram", "Lautaro"],
    "Arsenal": ["Raya", "White", "Saliba", "Gabriel", "Timber", "Partey", "Rice", "Ødegaard", "Saka", "Martinelli", "Havertz"],
    "PSG": ["Donnarumma", "Hakimi", "Marquinhos", "Pacho", "Mendes", "Zaïre-Emery", "Vitinha", "Neves", "Dembélé", "Barcola", "Kolo Muani"],
    "Dortmund": ["Kobel", "Ryerson", "Anton", "Schlotterbeck", "Bensebaini", "Can", "Sabitzer", "Brandt", "Malen", "Gittens", "Guirassy"],
    "Juventus": ["Di Gregorio", "Savona", "Gatti", "Kalulu", "Cambiaso", "Locatelli", "Thuram", "Koopmeiners", "Conceição", "Yildiz", "Vlahović"],
    "Atletico": ["Oblak", "Molina", "Giménez", "Le Normand", "Galán", "De Paul", "Koke", "Gallagher", "Griezmann", "Alvarez", "Sorloth"],
    "Leverkusen": ["Hradecky", "Tapsoba", "Tah", "Hincapié", "Frimpong", "Xhaka", "Andrich", "Grimaldo", "Wirtz", "Terrier", "Schick"],
    "AC Milan": ["Maignan", "Emerson", "Tomori", "Gabbia", "Hernández", "Fofana", "Reijnders", "Pulisic", "Loftus-Cheek", "Leão", "Morata"],
    "Aston Villa": ["Martínez", "Konsa", "Carlos", "Torres", "Digne", "Onana", "Tielemans", "McGinn", "Rogers", "Bailey", "Watkins"],
    "Atalanta": ["Carnesecchi", "Djimsiti", "Hien", "Kolašinac", "Bellanova", "de Roon", "Ederson", "Ruggeri", "Pasalić", "Lookman", "Retegui"],
    "Benfica": ["Trubin", "Bah", "Araújo", "Otamendi", "Carreras", "Florentino", "Aursnes", "Di María", "Kökçü", "Aktürkoğlu", "Pavlidis"],
    "Sporting": ["Israel", "Debast", "Diomande", "Inácio", "Quenda", "Hjulmand", "Bragança", "Araújo", "Trincão", "Pedro G.", "Gyökeres"],
    "PSV": ["Benítez", "Karsdorp", "Flamingo", "Boscagli", "Dams", "Schouten", "Veerman", "Til", "Bakayoko", "Lang", "De Jong"],
    "Feyenoord": ["Wellenreuther", "Lotomba", "Beelen", "Hancko", "Bueno", "Hwang", "Timber", "Stengs", "Paixão", "Osman", "Giménez"],
    "Celtic": ["Schmeichel", "Johnston", "Carter-Vickers", "Scales", "Taylor", "McGregor", "Engels", "Hatate", "Kühn", "Maeda", "Kyogo"],
    "Brugge": ["Mignolet", "Seys", "Ordóñez", "Mechele", "De Cuyper", "Onyedika", "Vanaken", "Jashari", "Skov Olsen", "Tzolis", "Nilsson"],
    "Monaco": ["Majecki", "Vanderson", "Kehrer", "Salisu", "Caio Henrique", "Camara", "Zakaria", "Akliouche", "Minamino", "Golovin", "Embolo"],
    "Lille": ["Chevalier", "Santos", "Diakité", "Alexsandro", "Gudmundsson", "André", "Gomes", "Zhegrova", "Cabella", "Sahraoui", "David"],
    "Stuttgart": ["Nübel", "Stenzel", "Rouault", "Chabot", "Mittelstädt", "Karazor", "Stiller", "Millot", "Enzo Millot", "Führich", "Undav"]
};

// 1. ბაზის მომზადება
const allClubs = Object.keys(playersData).map((name, idx) => {
    return {
        name: name,
        p: 18 - (idx % 5) * 3, 
        b: `${15 - (idx%4)}:${6 + (idx%3)}`,
        playersList: playersData[name]
    };
});

// 2. მატჩების მასივი
const matchesData = [];
const matchScoresPreset = [
    { hScore: 2, aScore: 2 },
    { hScore: 1, aScore: 0 },
    { hScore: 3, aScore: 2 },
    { hScore: 2, aScore: 2 },
    { hScore: 2, aScore: 1 },
    { hScore: 0, aScore: 2 },
    { hScore: 1, aScore: 1 },
    { hScore: 3, aScore: 0 },
    { hScore: 2, aScore: 2 },
    { hScore: 4, aScore: 1 },
    { hScore: 0, aScore: 0 },
    { hScore: 1, aScore: 2 }
];

for (let i = 0; i < allClubs.length; i += 2) {
    let homeClub = allClubs[i];
    let awayClub = allClubs[i+1];
    let preset = matchScoresPreset[i/2];

    let homeScorers = [];
    for(let g = 0; g < preset.hScore; g++) {
        let pName = homeClub.playersList[9 - g] || homeClub.playersList[0];
        homeScorers.push({ name: pName, minute: `${20 + g*31}'` });
    }

    let awayScorers = [];
    for(let g = 0; g < preset.aScore; g++) {
        let pName = awayClub.playersList[10 - g] || awayClub.playersList[1];
        awayScorers.push({ name: pName, minute: `${14 + g*42}'` });
    }

    matchesData.push({
        home: homeClub,
        away: awayClub,
        homeScore: preset.hScore,
        awayScore: preset.aScore,
        homeScorers: homeScorers,
        awayScorers: awayScorers,
        status: i === 0 ? "14'" : "დასრულდა",
        isLive: i === 0
    });
}

// 3. მომდევნო თამაშების განრიგი
const calendarData = [
    { home: allClubs[0], away: allClubs[2], time: "16.06 23:00" },
    { home: allClubs[1], away: allClubs[3], time: "16.06 23:00" },
    { home: allClubs[4], away: allClubs[6], time: "17.06 23:00" },
    { home: allClubs[5], away: allClubs[7], time: "17.06 23:00" },
    { home: allClubs[8], away: allClubs[10], time: "18.06 21:45" },
    { home: allClubs[9], away: allClubs[11], time: "18.06 21:45" },
    { home: allClubs[12], away: allClubs[14], time: "18.06 23:00" },
    { home: allClubs[13], away: allClubs[15], time: "18.06 23:00" },
    { home: allClubs[16], away: allClubs[18], time: "19.06 23:00" },
    { home: allClubs[17], away: allClubs[19], time: "19.06 23:00" },
    { home: allClubs[20], away: allClubs[22], time: "20.06 23:00" },
    { home: allClubs[21], away: allClubs[23], time: "20.06 23:00" }
];

// 🔥 მთავარი ლოგიკა, რომელიც ელოდება HTML-ის სრულად ჩატვირთვას
window.onload = function() {
    
    // ტაბების გადართვის ივენთები
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    tabLinks.forEach(link => link.addEventListener('click', (e) => {
        tabLinks.forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');
        tabContents.forEach(c => c.id === 'tab-' + e.target.dataset.tab ? c.classList.remove('hidden') : c.classList.add('hidden'));
    }));

    // ფილტრების ფუნქციონალი
    document.getElementById('filterAll').onclick = () => renderMatches(false);
    document.getElementById('filterLive').onclick = () => renderMatches(true);

    // უკან დაბრუნების ღილაკები
    document.getElementById('backBtn').onclick = () => document.querySelector('[data-tab="matches"]').click();
    document.getElementById('backToTeamsBtn').onclick = () => document.querySelector('[data-tab="teams"]').click();

    // მატჩების გამოტანა
    function renderMatches(onlyLive = false) {
        const matchesList = document.getElementById('matchesList');
        matchesList.innerHTML = "";
        matchesData.forEach(m => {
            if (onlyLive && !m.isLive) return;
            const row = document.createElement('div');
            row.className = `match-row ${m.isLive ? 'is-live' : ''}`;
            row.innerHTML = `
                <div class="match-status">${m.status}</div>
                <div class="match-teams-block">
                    <div class="team-item">${getShield(m.home.name)} <span>${m.home.name}</span></div>
                    <div class="team-item">${getShield(m.away.name)} <span>${m.away.name}</span></div>
                </div>
                <div class="match-scores-block">
                    <div class="${m.isLive ? 'score-live' : ''}">${m.homeScore}</div>
                    <div class="${m.isLive ? 'score-live' : ''}">${m.awayScore}</div>
                </div>
            `;
            row.onclick = () => openDetails(m);
            matchesList.appendChild(row);
        });
    }

    // კალენდრის გამოტანა
    function renderCalendar() {
        const calendarList = document.getElementById('calendarList');
        calendarList.innerHTML = "";
        calendarData.forEach(c => {
            const row = document.createElement('div');
            row.className = "match-row";
            row.innerHTML = `
                <div class="match-status" style="width:90px; font-size:0.75rem; color:var(--fs-accent);">${c.time}</div>
                <div class="match-teams-block">
                    <div class="team-item">${getShield(c.home.name)} <span>${c.home.name}</span></div>
                    <div class="team-item">${getShield(c.away.name)} <span>${c.away.name}</span></div>
                </div>
                <div class="match-scores-block" style="color:var(--fs-text-muted); font-size:0.85rem;">-</div>
            `;
            calendarList.appendChild(row);
        });
    }

    // მატჩის დეტალების გვერდი
    window.openDetails = function(match) {
        tabContents.forEach(c => c.classList.add('hidden'));
        
        document.getElementById('detHomeName').innerText = match.home.name;
        document.getElementById('detAwayName').innerText = match.away.name;
        document.getElementById('detScore').innerText = `${match.homeScore} - ${match.awayScore}`;
        document.getElementById('detTime').innerText = match.status;
        
        document.getElementById('detHomeLogo').innerHTML = getShield(match.home.name);
        document.getElementById('detAwayLogo').innerHTML = getShield(match.away.name);

        const lineupUl = document.getElementById('detLineup');
        lineupUl.innerHTML = `<div class="lineup-section-title">${getShield(match.home.name)} ${match.home.name}</div>`;
        match.home.playersList.forEach((pName, index) => {
            let hasGoal = match.homeScorers.find(s => s.name === pName);
            let goalIcon = hasGoal ? `⚽ ${hasGoal.minute}` : `⚽ 0`;
            let cardIcon = index === 1 ? "🟨 41'" : "❌";
            lineupUl.innerHTML += `<li class="player-row"><span>🏃 ${pName}</span><span class="player-stats">${goalIcon} | ${cardIcon}</span></li>`;
        });

        lineupUl.innerHTML += `<div class="lineup-section-title">${getShield(match.away.name)} ${match.away.name}</div>`;
        match.away.playersList.forEach((pName, index) => {
            let hasGoal = match.awayScorers.find(s => s.name === pName);
            let goalIcon = hasGoal ? `⚽ ${hasGoal.minute}` : `⚽ 0`;
            let cardIcon = index === 1 ? "🟨 41'" : "❌";
            lineupUl.innerHTML += `<li class="player-row"><span>🏃 ${pName}</span><span class="player-stats">${goalIcon} | ${cardIcon}</span></li>`;
        });

        const statsUl = document.getElementById('detStats');
        statsUl.innerHTML = `<li><b>${match.home.name}</b>-ის გოლები:</li>`;
        if (match.homeScorers.length === 0) statsUl.innerHTML += `<li>გოლი არ გაუტანიათ</li>`;
        else match.homeScorers.forEach(s => statsUl.innerHTML += `<li>🎯 ${s.name} (${s.minute})</li>`);

        statsUl.innerHTML += `<li style="margin-top:15px; border-top:1px solid var(--fs-border); padding-top:8px;"><b>${match.away.name}</b>-ის გოლები:</li>`;
        if (match.awayScorers.length === 0) statsUl.innerHTML += `<li>გოლი არ გაუტანიათ</li>`;
        else match.awayScorers.forEach(s => statsUl.innerHTML += `<li>🎯 ${s.name} (${s.minute})</li>`);

        document.getElementById('tab-details').classList.remove('hidden');
    }

    // კლუბის პროფილი
    window.openTeamProfile = function(clubIndex) {
        const club = allClubs[clubIndex];
        tabContents.forEach(c => c.classList.add('hidden'));
        
        document.getElementById('profTeamName').innerText = club.name;
        document.getElementById('profTeamLogo').innerHTML = getShield(club.name);
        
        const profList = document.getElementById('profPlayersList');
        profList.innerHTML = "";
        
        club.playersList.forEach(pName => {
            profList.innerHTML += `
                <li class="player-row" style="padding: 12px 6px;">
                    <span style="font-weight: bold; color: #fff;">🏃 ${pName}</span>
                    <span class="player-stats">პოზიცია: ძირითადი | სტატუსი: აქტიური</span>
                </li>`;
        });
        
        document.getElementById('tab-team-profile').classList.remove('hidden');
    }

    // ცხრილისა და გუნდების ბადის შევსება
    const tableBody = document.querySelector('#fsLeagueTable tbody');
    const teamsGrid = document.getElementById('fsTeamsGrid');

    allClubs.sort((a,b) => b.p - a.p).forEach((c, idx) => {
        tableBody.innerHTML += `
            <tr onclick="openTeamProfile(${idx})">
                <td>${idx+1}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        ${getShield(c.name)} <b>${c.name}</b>
                    </div>
                </td>
                <td>6</td>
                <td>${c.b}</td>
                <td><b>${c.p}</b></td>
            </tr>`;

        teamsGrid.innerHTML += `
            <div class="team-card" onclick="openTeamProfile(${idx})">
                ${getShield(c.name)}
                <div style="margin-top:8px; font-weight: bold;">${c.name}</div>
            </div>`;
    });

    // საწყისი ფუნქციების გაშვება
    renderMatches();
    renderCalendar();
};