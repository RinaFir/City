// Раздел курса JavaScript: Выбор DOM-элементов и состояние.
window.NOCTURNE_JS_TASK_MODULES = window.NOCTURNE_JS_TASK_MODULES || {};
window.NOCTURNE_JS_TASK_MODULES.domSelection = {
  "title": "Выбор DOM-элементов и состояние",
  "tasks": [
    {
      "mode": "js",
      "section": "Выбор и системная панель",
      "title": "Карточка здания",
      "prompt": "По клику на здание открой системную карточку с его именем, типом и этажностью. При выборе другого здания предыдущее перестаёт быть активным. Клик по пустому месту закрывает карточку и очищает её.",
      "hint": "Используй делегированный click на city, найди здание через closest(\".building\"), прочитай dataset и обнови .building-system-card. Для пустого места очисти панель и все состояния выбора.",
      "reference": [
        {
          "title": "JavaScript в городской сцене",
          "items": [
            [
              "Объекты DOM",
              "document.querySelector() находит один элемент, querySelectorAll() — набор элементов."
            ],
            [
              "События",
              "addEventListener() назначает обработчик. Делегирование: один обработчик на контейнере проверяет фактическую цель события."
            ],
            [
              "closest()",
              "Ищет ближайший элемент, который соответствует селектору, начиная с самого элемента и поднимаясь к родителям."
            ],
            [
              "data-*",
              "dataset читает пользовательские data-атрибуты: data-emergency становится dataset.emergency."
            ],
            [
              "classList",
              "add() добавляет класс состояния, remove() снимает, toggle() переключает."
            ],
            [
              "Очистка",
              "При сбросе движок отменяет обработчики, таймеры и requestAnimationFrame, созданные пользовательским кодом."
            ]
          ]
        }
      ],
      "solution": "const card = city.querySelector('.building-system-card');\nconst closeCard = () => {\n  card.hidden = true;\n  card.querySelector('.building-card-name').textContent = '';\n  card.querySelector('.building-card-type').textContent = '';\n  card.querySelector('.building-card-floors').textContent = '';\n  city.querySelectorAll('.district .building').forEach(item => item.classList.remove('is-selected'));\n};\ncity.addEventListener('click', event => {\n  const building = event.target.closest('.building');\n  if (building && city.contains(building)) {\n    city.querySelectorAll('.district .building').forEach(item => item.classList.toggle('is-selected', item === building));\n    card.hidden = false;\n    card.querySelector('.building-card-name').textContent = building.dataset.buildingName;\n    card.querySelector('.building-card-type').textContent = 'Тип: ' + building.dataset.buildingType;\n    card.querySelector('.building-card-floors').textContent = 'Этажей: ' + building.dataset.floors;\n    return;\n  }\n  if (!event.target.closest('.building-system-card')) closeCard();\n});",
      "check": {
        "mode": "jsBehavior",
        "kind": "building-card"
      }
    }
  ]
};
