const workouts = [
    { id: 1, title: "Ранкова руханка", time: 7, level: "Легкий", video: "Nwii6_GplzU", desc: "Короткий комплекс для пробудження тіла." },
    { id: 2, title: "Йога: Гнучкість", time: 8, level: "Легкий", video: "4Yx1C90yVeA", desc: "Вправи на розтяжку та глибоке дихання." },
    { id: 3, title: "Пілатес: Сила", time: 10, level: "Середній", video: "-z_s81UnxOA", desc: "Зміцнення м'язів-стабілізаторів." },
    { id: 4, title: "Силовий комплекс", time: 12, level: "Високий", video: "JlshQl_-gp4", desc: "Інтенсивне тренування для спалювання калорій." },
    { id: 5, title: "Глибока розтяжка", time: 10, level: "Середній", video: "gTTnXn6IPyU", desc: "Відновлення м'язів та зняття втоми." },
    { id: 6, title: "Зарядка на кожен день", time: 5, level: "Легкий", video: "v7BitcNNEhk", desc: "Універсальні вправи для тонусу." }
];

const params = new URLSearchParams(window.location.search);
const workoutId = parseInt(params.get('id'));

const workout = workouts.find(w => w.id === workoutId);

const container = document.getElementById('details-content');

if (workout) {
    container.innerHTML = `
        <h2>${workout.title}: Повний опис</h2>
        
        <div class="full-video">
            <iframe src="https://www.youtube.com/embed/${workout.video}" frameborder="0" allowfullscreen></iframe>
        </div>

        <div class="stats-bar">
            <span><strong>⏱ Час:</strong> ${workout.time} хвилин</span>
            <span><strong>📊 Складність:</strong> ${workout.level}</span>
        </div>

        <h3>Про це тренування</h3>
        <p>${workout.desc}</p>
        
        <div class="tips-box" style="background: #f0f0f0; padding: 15px; border-radius: 10px; margin: 20px 0;">
            <h3>Поради:</h3>
            <ul>
                <li>Дихайте рівномірно під час виконання.</li>
                <li>Тримайте поруч воду.</li>
                <li>Припиніть вправи, якщо відчуваєте біль.</li>
            </ul>
        </div>

        <!-- Твоя нова кнопка -->
        <button id="start-now-btn" class="done-btn" style="width: 100%; font-size: 1.2rem;">Почати тренування</button>
    `;


    const mainBtn = document.getElementById('start-now-btn');

    mainBtn.addEventListener('click', function() {
        if (this.innerText === "Почати тренування") {
            this.innerText = "В процесі...";
            this.style.backgroundColor = "#ffa000";
        } 
        else if (this.innerText === "В процесі...") {
            this.innerText = "Завершено! Чудова робота!";
            this.style.backgroundColor = "#4caf50";
            
            setTimeout(() => {
                this.innerText = "Почати тренування";
                this.style.backgroundColor = ""; 
            }, 3000);
        }
    });
}