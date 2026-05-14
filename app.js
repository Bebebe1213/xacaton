// Данные для карты (парковки + офферы)
const demoSpots = [
    { lat: 42.8746, lng: 74.5698, name: "Sierra Coffee", offer: "Промокод PARK50 — скидка 50 сомов на кофе", icon: "☕" },
    { lat: 42.8821, lng: 74.5823, name: "BarberShop №1", offer: "Скидка 15% на стрижку по коду PARK15", icon: "✂️" },
    { lat: 42.8612, lng: 74.6035, name: "Народная аптека", offer: "Скидка 10% на первый заказ по коду PARK10", icon: "💊" },
    { lat: 42.8905, lng: 74.6088, name: "Coffee Boom", offer: "Американо в подарок при парковке", icon: "☕" }
];

let map;
let markers = [];
let currentOfferTimeout;

function initDemoMap() {
    map = L.map('demoMap').setView([42.8746, 74.5698], 14);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap'
    }).addTo(map);
    demoSpots.forEach(spot => {
        const customIcon = L.divIcon({
            html: `<div style="background:#00FF94; width:24px; height:24px; border-radius:50%; box-shadow:0 0 12px #00FF94; display:flex; align-items:center; justify-content:center; font-size:14px;">${spot.icon}</div>`,
            iconSize: [28,28]
        });
        const marker = L.marker([spot.lat, spot.lng], { icon: customIcon }).addTo(map);
        marker.on('click', () => showDemoOffer(spot));
        markers.push(marker);
    });
}

function showDemoOffer(spot) {
    const card = document.getElementById('demoOfferCard');
    document.getElementById('offerBizName').innerText = spot.name;
    document.getElementById('offerDesc').innerText = spot.offer;
    document.getElementById('offerIcon').innerText = spot.icon;
    card.classList.remove('hidden');
    if (currentOfferTimeout) clearTimeout(currentOfferTimeout);
    currentOfferTimeout = setTimeout(() => {
        card.classList.add('hidden');
    }, 8000);
    document.getElementById('demoUseOffer').onclick = () => {
        showGlobalModal("Промокод активирован", `Покажите промокод в ${spot.name} и получите скидку.`, "🎁");
        card.classList.add('hidden');
    };
}

// Тепловая карта (рисование canvas)
function drawHeatmapDemo() {
    const canvas = document.getElementById('heatmapCanvas');
    const ctx = canvas.getContext('2d');
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = w;
    canvas.height = h;
    ctx.clearRect(0, 0, w, h);
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#00FF94');
    grad.addColorStop(0.4, '#FFD966');
    grad.addColorStop(1, '#FF2E63');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 15 + Math.random() * 30, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 46, 99, ${0.3 + Math.random() * 0.5})`;
        ctx.fill();
    }
    ctx.fillStyle = 'white';
    ctx.font = '12px Inter';
    ctx.fillText("Киевская", w*0.2, h*0.3);
    ctx.fillText("Токтогула", w*0.5, h*0.5);
    ctx.fillText("Московская", w*0.7, h*0.7);
}

function showGlobalModal(title, message, icon = "✅") {
    const modal = document.getElementById('globalModal');
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalMessage').innerText = message;
    document.getElementById('modalIcon').innerHTML = icon;
    modal.classList.remove('hidden');
    document.getElementById('closeModalBtn').onclick = () => modal.classList.add('hidden');
}

// Обработка формы
document.getElementById('partnerForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showGlobalModal("Заявка отправлена", "Наш менеджер свяжется с вами в течение часа. Добро пожаловать в Bishkek Spotter!", "📩");
    e.target.reset();
});

// Кнопки-триггеры
document.getElementById('partnerBtn')?.addEventListener('click', () => {
    document.querySelector('.contact-form').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('demoBtn')?.addEventListener('click', () => {
    document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('contactSales')?.addEventListener('click', () => {
    document.querySelector('.contact-form').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('analyticsReportBtn')?.addEventListener('click', () => {
    showGlobalModal("Пример отчёта", "В демо-версии: PDF с тепловой картой и аналитикой загруженности. В реальном продукте — полноценный дашборд.", "📊");
});

// Тарифные кнопки
document.querySelectorAll('.pricing-card .btn-primary, .pricing-card .btn-outline').forEach(btn => {
    btn.addEventListener('click', () => {
        showGlobalModal("Подключение тарифа", "В ближайшее время менеджер свяжется для настройки. Спасибо за интерес к Bishkek Spotter!", "🚀");
    });
});

// Инициализация
initDemoMap();
drawHeatmapDemo();
lucide.createIcons();
// Адаптация карты при ресайзе
window.addEventListener('resize', () => { if (map) map.invalidateSize(); });