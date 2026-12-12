// Раздел курса JavaScript: События и делегирование.
window.NOCTURNE_JS_TASK_MODULES = window.NOCTURNE_JS_TASK_MODULES || {};
window.NOCTURNE_JS_TASK_MODULES.events = {
  "title": "События и делегирование",
  "tasks": [
    {
      "mode": "js",
      "section": "Фильтрация и делегирование",
      "title": "Один диспетчер на квартал",
      "prompt": "В южном квартале много объектов. Сделай один делегированный обработчик на контейнере .district-south. Реагировать должен только аварийный объект типа power. При реакции добавь ему класс is-dispatched. Водяная авария, декор и объекты другого квартала должны игнорироваться.",
      "hint": "Повесь один click-обработчик на .district-south. Внутри используй event.target.closest() и проверь data-emergency, data-emergency-type и принадлежность кварталу.",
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
      "solution": "const quarter = city.querySelector('.district-south');\nquarter.addEventListener('click', event => {\n  const target = event.target.closest('[data-emergency=\"true\"][data-emergency-type=\"power\"]');\n  if (!target || !quarter.contains(target)) return;\n  target.classList.add('is-dispatched');\n});",
      "check": {
        "mode": "jsBehavior",
        "kind": "dispatcher"
      }
    }
  ]
};
