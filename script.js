// Хранилище данных
let dataStore = {
    boys: [],
    girls: []
};

// DOM элементы
const elements = {
    modal: null,
    addBtn: null,
    refreshBtn: null,
    clearBtn: null,
    closeBtn: null,
    cancelBtn: null,
    addForm: null,
    tabButtons: [],
    tabPanes: [],
    boysCount: null,
    girlsCount: null,
    totalCount: null
};

// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    attachEventListeners();
    loadInitialData();
    updateStatistics();
    showNotification('Приложение загружено', 'success');
});

// Инициализация DOM элементов
function initializeElements() {
    elements.modal = document.getElementById('modal');
    elements.addBtn = document.getElementById('addBtn');
    elements.refreshBtn = document.getElementById('refreshBtn');
    elements.clearBtn = document.getElementById('clearBtn');
    elements.closeBtn = document.querySelector('.close');
    elements.cancelBtn = document.getElementById('cancelBtn');
    elements.addForm = document.getElementById('addForm');
    elements.tabButtons = document.querySelectorAll('.tab-btn');
    elements.tabPanes = document.querySelectorAll('.tab-pane');
    elements.boysCount = document.getElementById('boys-count');
    elements.girlsCount = document.getElementById('girls-count');
    elements.totalCount = document.getElementById('total-count');
}

// Привязка обработчиков событий
function attachEventListeners() {
    // Кнопки управления
    elements.addBtn.addEventListener('click', openModal);
    elements.refreshBtn.addEventListener('click', refreshData);
    elements.clearBtn.addEventListener('click', clearAllData);

    // Модальное окно
    elements.closeBtn.addEventListener('click', closeModal);
    elements.cancelBtn.addEventListener('click', closeModal);
    elements.addForm.addEventListener('submit', handleFormSubmit);

    // Закрытие модального окна при клике вне его
    window.addEventListener('click', function(event) {
        if (event.target === elements.modal) {
            closeModal();
        }
    });

    // Вкладки
    elements.tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });

    // Горячие клавиши
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && elements.modal.style.display === 'block') {
            closeModal();
        }
        if (event.ctrlKey && event.key === 'n') {
            event.preventDefault();
            openModal();
        }
    });
}

// Загрузка начальных данных
function loadInitialData() {
    // Симуляция загрузки данных
    dataStore.boys = [
        { name: 'Дмитрий', age: 25, gender: 'Male' }
    ];

    dataStore.girls = [
        { name: 'Ева', age: 22, gender: 'Female' },
        { name: 'Яна', age: 24, gender: 'Female' }
    ];

    renderData();
}

// Отрисовка данных
function renderData() {
    renderList('boys', dataStore.boys);
    renderList('girls', dataStore.girls);
    renderAllData();
    updateStatistics();
}

// Отрисовка списка
function renderList(type, data) {
    const container = document.getElementById(`${type}-list`);

    if (data.length === 0) {
        container.innerHTML = '<p class="empty-message">Нет данных для отображения</p>';
        return;
    }

    container.innerHTML = data.map(person => `
        <div class="list-item">
            <div class="list-item-info">
                <div class="list-item-name">${person.name}</div>
                <div class="list-item-details">Возраст: ${person.age} лет</div>
            </div>
            <span class="list-item-badge badge-${person.gender.toLowerCase()}">
                ${person.gender === 'Male' ? 'М' : 'Ж'}
            </span>
        </div>
    `).join('');
}

// Отрисовка всех данных
function renderAllData() {
    const allData = [...dataStore.boys, ...dataStore.girls];
    const container = document.getElementById('all-list');

    if (allData.length === 0) {
        container.innerHTML = '<p class="empty-message">Нет данных для отображения</p>';
        return;
    }

    container.innerHTML = allData.map(person => `
        <div class="list-item">
            <div class="list-item-info">
                <div class="list-item-name">${person.name}</div>
                <div class="list-item-details">Возраст: ${person.age} лет</div>
            </div>
            <span class="list-item-badge badge-${person.gender.toLowerCase()}">
                ${person.gender === 'Male' ? 'Мальчик' : 'Девочка'}
            </span>
        </div>
    `).join('');
}

// Переключение вкладок
function switchTab(tabName) {
    // Деактивация всех вкладок
    elements.tabButtons.forEach(button => {
        button.classList.remove('active');
    });

    elements.tabPanes.forEach(pane => {
        pane.classList.remove('active');
    });

    // Активация выбранной вкладки
    const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
    const activePane = document.getElementById(tabName);

    if (activeButton && activePane) {
        activeButton.classList.add('active');
        activePane.classList.add('active');
    }
}

// Открытие модального окна
function openModal() {
    elements.modal.style.display = 'block';
    elements.addForm.reset();
    document.getElementById('name').focus();
}

// Закрытие модального окна
function closeModal() {
    elements.modal.style.display = 'none';
    elements.addForm.reset();
}

// Обработка отправки формы
function handleFormSubmit(event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById('name').value.trim(),
        age: parseInt(document.getElementById('age').value),
        gender: document.getElementById('gender').value
    };

    // Валидация
    if (!formData.name || !formData.age || !formData.gender) {
        showNotification('Пожалуйста, заполните все поля', 'error');
        return;
    }

    // Добавление в соответствующий массив
    if (formData.gender === 'Male') {
        dataStore.boys.push(formData);
    } else {
        dataStore.girls.push(formData);
    }

    // Обновление интерфейса
    renderData();
    closeModal();
    showNotification('Запись успешно добавлена!', 'success');
}

// Обновление данных
function refreshData() {
    renderData();
    showNotification('Данные обновлены', 'info');
}

// Очистка всех данных
function clearAllData() {
    if (confirm('Вы уверены, что хотите удалить все данные?')) {
        dataStore.boys = [];
        dataStore.girls = [];
        renderData();
        showNotification('Все данные удалены', 'info');
    }
}

// Обновление статистики
function updateStatistics() {
    const boysCount = dataStore.boys.length;
    const girlsCount = dataStore.girls.length;
    const totalCount = boysCount + girlsCount;

    // Анимация чисел
    animateValue(elements.boysCount, parseInt(elements.boysCount.textContent) || 0, boysCount, 500);
    animateValue(elements.girlsCount, parseInt(elements.girlsCount.textContent) || 0, girlsCount, 500);
    animateValue(elements.totalCount, parseInt(elements.totalCount.textContent) || 0, totalCount, 500);
}

// Анимация изменения чисел
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current);
    }, 16);
}

// Показ уведомлений
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Дополнительные утилиты
const utils = {
    // Фильтрация данных
    filterByAge: function(minAge, maxAge) {
        const filtered = {
            boys: dataStore.boys.filter(person => person.age >= minAge && person.age <= maxAge),
            girls: dataStore.girls.filter(person => person.age >= minAge && person.age <= maxAge)
        };
        return filtered;
    },

    // Сортировка по имени
    sortByName: function(data) {
        return data.sort((a, b) => a.name.localeCompare(b.name));
    },

    // Сортировка по возрасту
    sortByAge: function(data) {
        return data.sort((a, b) => a.age - b.age);
    },

    // Поиск по имени
    searchByName: function(searchTerm) {
        const term = searchTerm.toLowerCase();
        return {
            boys: dataStore.boys.filter(person => person.name.toLowerCase().includes(term)),
            girls: dataStore.girls.filter(person => person.name.toLowerCase().includes(term))
        };
    },

    // Экспорт данных в JSON
    exportToJSON: function() {
        const dataStr = JSON.stringify(dataStore, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'data.json';
        link.click();
        URL.revokeObjectURL(url);
        showNotification('Данные экспортированы', 'success');
    },

    // Получение статистики
    getStatistics: function() {
        const allData = [...dataStore.boys, ...dataStore.girls];
        const avgAge = allData.reduce((sum, person) => sum + person.age, 0) / allData.length || 0;

        return {
            totalPeople: allData.length,
            totalBoys: dataStore.boys.length,
            totalGirls: dataStore.girls.length,
            averageAge: Math.round(avgAge * 10) / 10,
            youngestAge: allData.length ? Math.min(...allData.map(p => p.age)) : 0,
            oldestAge: allData.length ? Math.max(...allData.map(p => p.age)) : 0
        };
    }
};

// Глобальный доступ к утилитам (для отладки)
window.appUtils = utils;
window.appData = dataStore;

console.log('Приложение инициализировано. Используйте window.appUtils для доступа к утилитам.');
console.log('Горячие клавиши: Ctrl+N - добавить запись, Esc - закрыть модальное окно');
