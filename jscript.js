// ЛАБОРАТОРНАЯ РАБОТА №5
// ВАРИАНТ 19
// ТЕМА: ИСТОРИК И РЕКОНСТРУКТОР

// ==========================================
// ЧАСТЬ 1. АНАЛИЗ ВОЗРАСТА АРТЕФАКТОВ
// ==========================================

// 1. Запрос имени пользователя и приветствие
let userName = prompt("Добро пожаловать в архив историка! Как вас зовут?");
if (!userName || userName.trim() === "") {
    userName = "Гость";
} else {
    userName = userName.trim();
}
alert(`Привет, ${userName}! Начинаем анализ музейных артефактов.`);

// 2. Массив из 6 чисел — возрастов артефактов (в годах)
const artifactAges = new Array(3200, 1850, 1100, 650, 280, 120);


// 3. Функция поиска максимального возраста
function getMaxAge(ages) {
    let max = ages[0];
    for (let i = 1; i < ages.length; i++) {
        if (ages[i] > max) {
            max = ages[i];
        }
    }
    return max;
}

// 4. Функция фильтрации древних артефактов (возраст > 1000 лет)
function filterAncientArtifacts(ages) {
    const ancient = [];
    for (let i = 0; i < ages.length; i++) {
        if (ages[i] > 1000) {
            ancient.push(ages[i]);
        }
    }
    return ancient;
}

// 5. Функция вычисления суммы возрастов
function getTotalAge(ages) {
    let sum = 0;
    for (let i = 0; i < ages.length; i++) {
        sum += ages[i];
    }
    return sum;
}

// Вычисления по функциям
const maxAge = getMaxAge(artifactAges);
const ancientArtifacts = filterAncientArtifacts(artifactAges);
const totalAge = getTotalAge(artifactAges);
const averageAge = Math.round(totalAge / artifactAges.length);

// 6. Подсчёт молодых артефактов (<= 300 лет) циклом и вычисление их доли
let youngCount = 0;
for (let i = 0; i < artifactAges.length; i++) {
    if (artifactAges[i] <= 300) {
        youngCount++;
    }
}
const youngSharePercent = ((youngCount / artifactAges.length) * 100).toFixed(1);

// 7. Вывод результатов в консоль
console.log("=== РЕЗУЛЬТАТЫ АНАЛИЗА АРТЕФАКТОВ ===");
console.log("Возрасты всех артефактов (лет):", artifactAges);
console.log("Максимальный возраст артефакта:", maxAge, "лет");
console.log("Древние артефакты (> 1000 лет):", ancientArtifacts);
console.log("Количество древних артефактов:", ancientArtifacts.length);
console.log("Суммарный возраст всех артефактов:", totalAge, "лет");
console.log("Средний возраст артефакта:", averageAge, "лет");
console.log(`Молодые артефакты (<= 300 лет): ${youngCount} шт. (доля: ${youngSharePercent}%)`);

// 8. Условие проверки максимального возраста > 3000 лет
if (maxAge > 3000) {
    console.log("В коллекции обнаружен уникальный древнейший артефакт возрастом более 3000 лет!");
} else {
    console.log("Артефактов старше 3000 лет в коллекции нет.");
}

// 9. Итоговый alert со средним возрастом и количеством древних артефактов
alert(
    `${userName}, анализ завершён!\n` +
    `Средний возраст артефактов: ${averageAge} лет.\n` +
    `Количество древних артефактов (> 1000 лет): ${ancientArtifacts.length} шт.`
);


// ==========================================
// ЧАСТЬ 2. ИНТЕРАКТИВНАЯ ХРОНОЛОГИЯ И ТЕМА
// ==========================================

// 1. ПОИСК ЭЛЕМЕНТОВ DOM
const addEventBtn = document.getElementById("addEventBtn");
const toggleTimelineBtn = document.getElementById("toggleTimelineBtn");
const themeBtn = document.getElementById("themeBtn");
const timelineContainer = document.querySelector("#timelineContainer");

// 2. ПРОВЕРКА НАЛИЧИЯ ЭЛЕМЕНТОВ
if (!addEventBtn || !toggleTimelineBtn || !themeBtn || !timelineContainer) {
    console.error("Ошибка: необходимый HTML-элемент не найден.");
} else {
    // 3. ПОЛУЧЕНИЕ НАЧАЛЬНЫХ СОБЫТИЙ ИЗ HTML
    const initialCards = document.querySelectorAll(".event-card");
    let events = [];

    // 4. ВОССТАНОВЛЕНИЕ СОБЫТИЙ ИЗ LOCALSTORAGE
    const savedEvents = localStorage.getItem("historicalEvents");

    if (savedEvents !== null) {
        try {
            const parsedEvents = JSON.parse(savedEvents);
            if (Array.isArray(parsedEvents)) {
                events = parsedEvents.filter(function(event) {
                    return event &&
                        typeof event.date === "string" &&
                        typeof event.title === "string";
                });
            } else {
                console.error("Ошибка: неверный формат сохранённых событий.");
            }
        } catch (error) {
            console.error("Ошибка при чтении событий:", error);
        }
    } else {
        // Если сохранённых данных нет, используем события из HTML
        initialCards.forEach(function(card) {
            const date = card.querySelector(".event-date");
            const title = card.querySelector("h3");

            if (date && title) {
                events.push({
                    date: date.textContent.trim(),
                    title: title.textContent.trim()
                });
            }
        });
    }

    // 5. ФУНКЦИЯ СОХРАНЕНИЯ СОБЫТИЙ
    function saveEvents() {
        localStorage.setItem("historicalEvents", JSON.stringify(events));
    }

    // 6. ФУНКЦИЯ ОТОБРАЖЕНИЯ СОБЫТИЙ
    function displayEvents() {
        timelineContainer.innerHTML = "";

        events.forEach(function(event, index) {
            const card = document.createElement("article");
            card.className = "event-card";

            const date = document.createElement("p");
            date.className = "event-date";
            date.textContent = event.date;

            const title = document.createElement("h3");
            title.textContent = event.title;

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Удалить";
            deleteBtn.className = "delete-event-btn";
            deleteBtn.type = "button";

            deleteBtn.addEventListener("click", function() {
                deleteEvent(index, card);
            });

            card.appendChild(date);
            card.appendChild(title);
            card.appendChild(deleteBtn);

            timelineContainer.appendChild(card);
        });
    }

    // 7. ДОБАВЛЕНИЕ НОВОГО СОБЫТИЯ
    addEventBtn.addEventListener("click", function() {
        const date = prompt("Введите дату исторического события:");
        if (date === null || date.trim() === "") {
            alert("Дата события не введена!");
            return;
        }

        const title = prompt("Введите название исторического события:");
        if (title === null || title.trim() === "") {
            alert("Название события не введено!");
            return;
        }

        const newEvent = {
            date: date.trim(),
            title: title.trim()
        };

        events.push(newEvent);
        saveEvents();
        displayEvents();

        alert("Историческое событие успешно добавлено!");
    });

    // 8. УДАЛЕНИЕ ИСТОРИЧЕСКОГО СОБЫТИЯ
    function deleteEvent(index, card) {
        if (!events[index]) {
            console.error("Ошибка: событие не найдено!");
            return;
        }

        card.classList.add("fade-out");

        setTimeout(function() {
            events.splice(index, 1);
            saveEvents();
            displayEvents();
            console.log("Историческое событие удалено.");
        }, 300);
    }

    // 9. СКРЫТИЕ И ОТОБРАЖЕНИЕ ХРОНОЛОГИИ
    toggleTimelineBtn.addEventListener("click", function() {
        timelineContainer.classList.toggle("hidden");

        if (timelineContainer.classList.contains("hidden")) {
            toggleTimelineBtn.textContent = "Показать хронологию";
        } else {
            toggleTimelineBtn.textContent = "Свернуть хронологию";
        }
    });

    // 10. ВОССТАНОВЛЕНИЕ СОХРАНЁННОЙ ТЕМЫ
    const savedTheme = localStorage.getItem("pageTheme");
    if (savedTheme === "dark") {
        document.body.classList.add("theme-dark");
    } else {
        document.body.classList.remove("theme-dark");
    }

    // 11. ПЕРЕКЛЮЧЕНИЕ СВЕТЛОЙ И ТЁМНОЙ ТЕМЫ
    themeBtn.addEventListener("click", function() {
        document.body.classList.toggle("theme-dark");

        const currentTheme = document.body.classList.contains("theme-dark") ? "dark" : "light";
        localStorage.setItem("pageTheme", currentTheme);
        console.log("Тема страницы изменена:", currentTheme);
    });

    // 12. ПОИСК ВСЕХ КНОПОК УДАЛЕНИЯ
    const allDeleteButtons = document.querySelectorAll(".delete-event-btn");
    console.log("Количество кнопок удаления:", allDeleteButtons.length);

    // 13. ПЕРВОНАЧАЛЬНОЕ ОТОБРАЖЕНИЕ ХРОНОЛОГИИ
    displayEvents();

    // 14. СОХРАНЕНИЕ НАЧАЛЬНЫХ СОБЫТИЙ
    if (savedEvents === null) {
        saveEvents();
    }

    console.log("Лабораторная работа №4 успешно загружена!");
}
