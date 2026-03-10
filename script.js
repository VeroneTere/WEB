const extraRecipes = [
    { type: "Сніданок", name: "Вівсянка з ягодами", cal: 280, ingredients: "Вівсяні пластівці, лохина, мед." },
    { type: "Сніданок", name: "Сирники з джемом", cal: 350, ingredients: "Кисломолочний сир, яйце, борошно." },
    { type: "Обід", name: "Гречка з телятиною", cal: 420, ingredients: "Гречка, нежирна телятина, морква." },
    { type: "Обід", name: "Крем-суп з гарбуза", cal: 310, ingredients: "Гарбуз, вершки, насіння." },
    { type: "Вечеря", name: "Запечена скумбрія", cal: 400, ingredients: "Скумбрія, лимон, трави." },
    { type: "Вечеря", name: "Овочеве рагу", cal: 250, ingredients: "Кабачок, баклажан, перець." }
];

const workouts = [
    { id: 1, title: "Ранкова руханка", time: 7, level: "Легкий", video: "Nwii6_GplzU", desc: "Короткий комплекс для пробудження тіла." },
    { id: 2, title: "Йога: Гнучкість", time: 8, level: "Легкий", video: "4Yx1C90yVeA", desc: "Вправи на розтяжку та дихання." },
    { id: 3, title: "Пілатес: Сила", time: 10, level: "Середній", video: "-z_s81UnxOA", desc: "Зміцнення м'язів-стабілізаторів." },
    { id: 4, title: "Силовий комплекс", time: 12, level: "Високий", video: "JlshQl_-gp4", desc: "Інтенсивне спалювання калорій." },
    { id: 5, title: "Глибока розтяжка", time: 10, level: "Середній", video: "gTTnXn6IPyU", desc: "Відновлення м'язів та зняття втоми." },
    { id: 6, title: "Зарядка на кожен день", time: 5, level: "Легкий", video: "v7BitcNNEhk", desc: "Універсальні вправи для тонусу." }
];

// Функція для додавання будь-якого запису в історію
function addItemToHistory(content) {
    const historyList = document.getElementById('history-list');
    
    // Додаємо повзунок
    historyList.style.maxHeight = "400px";
    historyList.style.overflowY = "auto";
    historyList.style.paddingRight = "10px";

    const emptyMsg = historyList.querySelector('.empty-msg');
    if (emptyMsg) emptyMsg.remove();

    const li = document.createElement('li');
    li.style.listStyle = "none";
    li.style.marginBottom = "15px";
    li.innerHTML = content;
    
    historyList.prepend(li);
}

function renderWorkouts() {
    const container = document.getElementById('workout-container');
    if (!container) return;
    container.innerHTML = ""; 

    for (let i = 0; i < workouts.length; i++) {
        const w = workouts[i];
        const card = document.createElement('article');
        card.className = 'workout-card';
        card.innerHTML = `
            <div class="video-container">
                <iframe src="https://www.youtube.com/embed/${w.video}" frameborder="0" allowfullscreen></iframe>
            </div>
            <h3><a href="workout-details.html?id=${w.id}" class="workout-link">${w.title}</a></h3>
            <div class="exercise-description">
                <p>${w.desc}</p>
                <ul><li>Тривалість: ${w.time} хв</li><li>Рівень: ${w.level}</li></ul>
            </div>
            <button class="start-btn done-btn" data-id="${w.id}">Почати тренування</button>
        `;
        container.appendChild(card);
    }
}

function setupWorkoutEvents() {
    document.addEventListener('click', function(e) {
        if (e.target && e.target.classList.contains('start-btn')) {
            const btn = e.target;
            const workoutId = btn.getAttribute('data-id');
            const workout = workouts.find(w => w.id == workoutId);

            if (btn.innerText === "Почати тренування") {
                btn.innerText = "В процесі...";
                btn.style.backgroundColor = "#ffa000";
            } else if (btn.innerText === "В процесі...") {
                btn.innerText = "Завершено ✓";
                btn.style.backgroundColor = "#4caf50";
                
                const now = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                addItemToHistory(`
                    <div style="background: #e8f5e9; border-left: 1px solid #4caf50; padding: 10px; border-radius: 8px;">
                        <small>${now}</small>
                        <p style="margin: 5px 0;"><b>💪 Тренування виконано:</b> ${workout.title}</p>
                    </div>
                `);

                setTimeout(() => {
                    btn.innerText = "Почати тренування";
                    btn.style.backgroundColor = ""; 
                }, 3000);
            }
        }
    });
}

function setupProgressForm() {
    const form = document.getElementById('progress-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const date = document.getElementById('input-date').value;
            const steps = document.getElementById('input-steps').value;
            const weight = document.getElementById('input-weight').value;

            if (!date || !steps || !weight) {
                alert("Заповніть усі поля!");
                return;
            }

            addItemToHistory(`
                <div style="background: white; border-left: 5px solid var(--primary); padding: 15px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                    <strong style="color: var(--primary);">${date}</strong>
                    <table style="width: 100%; margin-top: 10px; font-size: 0.9rem;">
                        <tr><td>👟 Кроки: <b>${steps}</b></td><td style="text-align:right">⚖️ Вага: <b>${weight} кг</b></td></tr>
                    </table>
                </div>
            `);
            form.reset();
        });
    }
}


function setupDietLogic() {
    const dietTable = document.getElementById('diet-table-body');
    const addMealForm = document.getElementById('add-meal-form');
    const totalDisplay = document.getElementById('total-calories-display');

    // Функція підрахунку підсумку
    function updateTotalCalories() {
        let total = 0;
        const rows = dietTable.querySelectorAll('tr');
        rows.forEach(row => {
            const calCell = row.cells[2].innerText; 
            const calories = parseInt(calCell.replace(/\D/g, "")) || 0;
            total += calories;
        });
        
        if (totalDisplay) {
            totalDisplay.innerText = `${total} ккал`;
            totalDisplay.style.color = total > 2000 ? "#ff5252" : "var(--primary)";
        }
    }

    function addRowToDiet(time, name, cal) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${time}</td>
            <td>${name}</td>
            <td>${cal} ккал</td>
            <td><button class="delete-meal" style="background:none; border:none; color:red; cursor:pointer;">❌</button></td>
        `;
        dietTable.appendChild(row);

        updateTotalCalories();

        row.querySelector('.delete-meal').addEventListener('click', () => {
            row.remove();
            updateTotalCalories();
        });
    }

    if (addMealForm) {
        addMealForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const time = document.getElementById('meal-time-select').value;
            const name = document.getElementById('meal-name-input').value;
            const cal = document.getElementById('meal-cal-input').value;
            addRowToDiet(time, name, cal);
            addMealForm.reset();
        });
    }

    document.querySelectorAll('.select-meal-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.recipe-card');
            const type = card.querySelector('.recipe-tag').innerText;
            const name = card.querySelector('h3').innerText;
            const cal = card.querySelector('.cal-info').innerText.replace(/\D/g, "");
            addRowToDiet(type, name, cal);
            this.innerText = "Додано!";
            setTimeout(() => this.innerText = "Вибрати", 1500);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderWorkouts();
    setupWorkoutEvents();
    setupProgressForm();
    setupDietLogic();
});