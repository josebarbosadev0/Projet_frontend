let lastVille = "";

const citiesByEnvironnement = {
    plage: [
        { name: "Bali, Indonésie", rent: 450, depenses: 400, internet: "Moyen", communaute: "Énorme (Digital Nomads)", lat: -8.4095, lon: 115.1889, query: "Bali beach" },
        { name: "Lisbonne, Portugal", rent: 950, depenses: 600, internet: "Excellent (Fibre)", communaute: "Très importante", lat: 38.7223, lon: -9.1393, query: "Lisbon coast" },
        { name: "Phuket, Thaïlande", rent: 400, depenses: 350, internet: "Bon", communaute: "Moyenne", lat: 7.8804, lon: 98.3923, query: "Phuket beach" },
        { name: "Rio de Janeiro, Brésil", rent: 500, depenses: 400, internet: "Moyen", communaute: "Faible", lat: -22.9068, lon: -43.1729, query: "Rio de Janeiro beach" },
        { name: "Tulum, Mexique", rent: 800, depenses: 500, internet: "Correct", communaute: "Très active", lat: 20.2114, lon: -87.4654, query: "Tulum beach" },
        { name: "Mykonos, Grèce", rent: 1200, depenses: 800, internet: "Bon", communaute: "Faible", lat: 37.4415, lon: 25.3224, query: "Mykonos island" },
        { name: "Honolulu, Hawaï", rent: 2000, depenses: 1000, internet: "Excellent", communaute: "Moyenne", lat: 21.3069, lon: -157.8583, query: "Honolulu beach" },
        { name: "Le Cap, Afrique du Sud", rent: 600, depenses: 450, internet: "Correct (coupures possibles)", communaute: "En croissance", lat: -33.9249, lon: 18.4241, query: "Cape town beach" }
    ],
    montagne: [
        { name: "Innsbruck, Autriche", rent: 850, depenses: 700, internet: "Excellent", communaute: "Faible", lat: 47.2692, lon: 11.4041, query: "Innsbruck mountains" },
        { name: "Tbilissi, Géorgie", rent: 450, depenses: 400, internet: "Bon", communaute: "Très importante", lat: 41.7151, lon: 44.8271, query: "Tbilisi Georgia" },
        { name: "Almaty, Kazakhstan", rent: 400, depenses: 350, internet: "Correct", communaute: "Émergente", lat: 43.2220, lon: 76.8512, query: "Almaty mountains" },
        { name: "Medellín, Colombie", rent: 420, depenses: 350, internet: "Bon", communaute: "Énorme (Digital Nomads)", lat: 6.2442, lon: -75.5812, query: "Medellin Colombia" },
        { name: "Chamonix, France", rent: 1100, depenses: 800, internet: "Excellent", communaute: "Faible", lat: 45.9237, lon: 6.8694, query: "Chamonix mont blanc" },
        { name: "Queenstown, Nouvelle-Zélande", rent: 1200, depenses: 700, internet: "Bon", communaute: "Moyenne", lat: -45.0312, lon: 168.6626, query: "Queenstown mountains" },
        { name: "Katmandou, Népal", rent: 200, depenses: 200, internet: "Instable", communaute: "Faible", lat: 27.7172, lon: 85.3240, query: "Kathmandu nepal" }
    ],
    ville: [
        { name: "Tokyo, Japon", rent: 800, depenses: 600, internet: "Excellent (Fibre ultra-rapide)", communaute: "Moyenne", lat: 35.6762, lon: 139.6503, query: "Tokyo skyline" },
        { name: "New York, États-Unis", rent: 2200, depenses: 1200, internet: "Excellent", communaute: "Énorme", lat: 40.7128, lon: -74.0060, query: "New York skyline" },
        { name: "Londres, Royaume-Uni", rent: 1600, depenses: 900, internet: "Excellent", communaute: "Très importante", lat: 51.5072, lon: -0.1276, query: "London city" },
        { name: "Séoul, Corée du Sud", rent: 700, depenses: 550, internet: "Excellent (Meilleur au monde)", communaute: "En croissance", lat: 37.5665, lon: 126.9780, query: "Seoul city" },
        { name: "Berlin, Allemagne", rent: 1100, depenses: 700, internet: "Bon", communaute: "Très importante", lat: 52.5200, lon: 13.4050, query: "Berlin city" },
        { name: "Buenos Aires, Argentine", rent: 450, depenses: 350, internet: "Moyen", communaute: "Énorme (Digital Nomads)", lat: -34.6037, lon: -58.3816, query: "Buenos Aires skyline" },
        { name: "Dubaï, Émirats", rent: 1500, depenses: 900, internet: "Excellent", communaute: "Énorme", lat: 25.2048, lon: 55.2708, query: "Dubai skyline" }
    ]
};


const form = document.getElementById("formulaire");
const resultsSection = document.getElementById("resultat");

if (form) {
    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        const salaire = Number(document.getElementById('salary').value);
        const environnement = document.getElementById('environnement').value;

        const villesPossible = citiesByEnvironnement[environnement];

        let villeChoisie;
        do {

            const randomIndex = Math.floor(Math.random() * villesPossible.length);
            villeChoisie = villesPossible[randomIndex];
        } while (villeChoisie.name === lastVille && villesPossible.length > 1);

        lastVille = villeChoisie.name;

        const totalExpenses = villeChoisie.rent + villeChoisie.depenses;
        const savings = salaire - totalExpenses;

        const submitBtn = form.querySelector('.btn-submit');
        const originalBtnText = submitBtn.innerText;
        submitBtn.innerText = "Recherche en cours ⏳...";
        submitBtn.disabled = true;

        try {
            const urlMeteo = `https://api.open-meteo.com/v1/forecast?latitude=${villeChoisie.lat}&longitude=${villeChoisie.lon}&current_weather=true`;
            const meteoResponse = await axios.get(urlMeteo);
            const temperature = Math.round(meteoResponse.data.current_weather.temperature);

            const unsplashKey = "HwNQQdeOcvLyYgB68GO02IL2KI8Hq6mV89_ec1kTCVM";
            const unsplashUrl = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(villeChoisie.query)}&per_page=1&orientation=landscape&client_id=HwNQQdeOcvLyYgB68GO02IL2KI8Hq6mV89_ec1kTCVM`;
            const unsplashResponse = await axios.get(unsplashUrl);
            const photoUrl = unsplashResponse.data.results[0].urls.regular;

            let savingsHtml = "";

            if (savings >= 0) {
                savingsHtml = `
                <div class="savings-box">
                    <span>Potentiel d'épargne estimé :</span>
                    <span class="amount">+ ${savings} € / mois</span>
                </div>
            `;
            } else {
                savingsHtml = `
                <div class="savings-box negative">
                    <span>Alerte budget :</span>
                    <span class="amount">Budget insuffisant pour cette destination (${savings} € / mois). Tentez une autre ville !</span>
                </div>
            `;
            }

            resultsSection.innerHTML = `
            <article class="result-card">
                <img src="${photoUrl}" alt="Photo de ${villeChoisie.name}" class="result-image">
                <div class="result-content">
                    <div class="result-header">
                        <h2>${villeChoisie.name}</h2>
                        <span class="weather-badge">${temperature} °C actuellement</span>
                    </div>
                    
                    <div class="city-details">
                            <p>💰 <strong>Loyer moyen :</strong> ${villeChoisie.rent} € / mois</p>
                            <p>🛒 <strong>Vie courante :</strong> ${villeChoisie.depenses} € / mois</p>
                            <p>📶 <strong>Internet :</strong> ${villeChoisie.internet}</p>
                            <p>🤝 <strong>Communauté Digital Nomads :</strong> ${villeChoisie.communaute}</p>
                        </div>
                    
                    ${savingsHtml}
                    
                    <button type="button" id="btn-new-search" class="btn-secondary">
                        Modifier mes critères / Relancer
                    </button>
                </div>
            </article>
        `;

            resultsSection.classList.remove('hidden');
            resultsSection.scrollIntoView({ behavior: 'smooth' });

            const newSearchBtn = document.getElementById('btn-new-search');
            newSearchBtn.addEventListener('click', function () {
                form.scrollIntoView({ behavior: 'smooth' });
                document.getElementById('salary').focus();
            });

            console.log("Destination :", villeChoisie.name);
            console.log("Température actuelle :", temperature + " °C");
            console.log("Épargne estimée :", savings + " € / mois");
            console.log("Lien de la photo :", photoUrl);


        } catch (error) {
            console.log("Erreur API :", error);
            resultsSection.innerHTML = `
            <div class="savings-box negative">
                <span class="amount">Impossible de charger la destination. Vérifie ta connexion internet ou ta clé API Unsplash !</span>
            </div>
        `;
            resultsSection.classList.remove('hidden');
        } finally {
            submitBtn.innerText = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}