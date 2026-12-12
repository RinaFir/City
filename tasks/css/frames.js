// Раздел курса: Рамки. Здесь находятся только задания этой темы.
window.NOCTURNE_TASK_MODULES = window.NOCTURNE_TASK_MODULES || {};
window.NOCTURNE_TASK_MODULES.frame = {
  "title": "Рамки",
  "tasks": [
    {
      "section": "Основы рамки",
      "title": "Добавь сплошную рамку окнам",
      "prompt": "Добавь окнам центральной башни рамку со всех четырёх сторон: толщиной 2px, сплошную, цвет #60a4a1.",
      "hint": "Сокращённая запись border задаёт толщину, стиль и цвет сразу для всех четырёх сторон.",
      "reference": [
        {
          "title": "Рамка и контур",
          "items": [
            [
              "border",
              "Рисует рамку вокруг элемента. В одной записи можно задать её толщину, вид линии и цвет.",
              [
                [
                  "Как записать",
                  "• Пример: border: 2px solid #60a4a1;\n• Сначала указывают толщину, затем вид линии и цвет.\n• Порядок этих трёх частей можно менять.\n• Если часть пропущена, браузер использует её значение по умолчанию."
                ],
                [
                  "Толщина",
                  "• Задаёт ширину линии рамки.\n• thin — тонкая; medium — средняя; thick — толстая.\n• Можно указать точный размер: 1px, 2px, 0.15rem."
                ],
                [
                  "Вид линии",
                  "• solid — сплошная линия.\n• dashed — линия из штрихов.\n• dotted — линия из точек.\n• double — две параллельные линии.\n• groove / ridge — рельефная линия с эффектом углубления или выступа.\n• inset / outset — эффект вдавленной или выступающей рамки.\n• none — рамка не рисуется."
                ],
                [
                  "Цвет",
                  "• Можно указать название: teal.\n• HEX: #60a4a1.\n• Функции: rgb(), hsl().\n• transparent — полностью прозрачный цвет."
                ]
              ]
            ],
            [
              "border-width",
              "Толщина рамки. Принимает thin, medium, thick или размер в px/rem и других единицах.",
              [
                [
                  "Одна величина",
                  "Одинаковая толщина со всех сторон."
                ],
                [
                  "Две величины",
                  "Первая — верх/низ, вторая — лево/право."
                ],
                [
                  "Четыре величины",
                  "По часовой стрелке: верх, право, низ, лево."
                ]
              ]
            ],
            [
              "border-style",
              "Вид линии рамки. Без видимого стиля рамка не отображается.",
              [
                [
                  "solid",
                  "Сплошная линия."
                ],
                [
                  "dashed",
                  "Линия из штрихов."
                ],
                [
                  "dotted",
                  "Линия из точек."
                ],
                [
                  "double",
                  "Две параллельные линии."
                ],
                [
                  "groove / ridge",
                  "Объёмная борозда или выступ."
                ],
                [
                  "inset / outset",
                  "Эффект вдавленной или выступающей рамки."
                ],
                [
                  "none / hidden",
                  "Рамка не рисуется."
                ]
              ]
            ],
            [
              "border-color",
              "Цвет рамки. Можно задать один цвет или цвета отдельных сторон.",
              [
                [
                  "Один цвет",
                  "Все четыре стороны одного цвета."
                ],
                [
                  "Два значения",
                  "Первое — верх/низ, второе — лево/право."
                ],
                [
                  "Четыре значения",
                  "По часовой стрелке: верх, право, низ, лево."
                ],
                [
                  "Форматы цвета",
                  "Имена (teal), HEX (#60a4a1), rgb(), hsl(), transparent."
                ]
              ]
            ],
            [
              "border-radius",
              "Скругляет углы рамки.",
              [
                [
                  "px / rem",
                  "Фиксированный радиус: 8px, 1rem."
                ],
                [
                  "%",
                  "Радиус относительно размеров элемента; 50% у квадрата даёт круг."
                ],
                [
                  "Разные углы",
                  "Можно задать от одного до четырёх значений или обратиться к border-top-left-radius и другим углам."
                ]
              ]
            ]
          ]
        }
      ],
      "solution": ".building-center .window {\n  border: 2px solid #60a4a1;\n}",
      "checks": [
        {
          "selector": ".building-center .window",
          "property": "border-top-width",
          "expected": "2px"
        },
        {
          "selector": ".building-center .window",
          "property": "border-top-style",
          "expected": "solid"
        },
        {
          "selector": ".building-center .window",
          "property": "border-top-color",
          "expected": "rgb(96, 164, 161)"
        },
        {
          "selector": ".building-center .window",
          "property": "border-right-width",
          "expected": "2px"
        },
        {
          "selector": ".building-center .window",
          "property": "border-right-style",
          "expected": "solid"
        },
        {
          "selector": ".building-center .window",
          "property": "border-right-color",
          "expected": "rgb(96, 164, 161)"
        },
        {
          "selector": ".building-center .window",
          "property": "border-bottom-width",
          "expected": "2px"
        },
        {
          "selector": ".building-center .window",
          "property": "border-bottom-style",
          "expected": "solid"
        },
        {
          "selector": ".building-center .window",
          "property": "border-bottom-color",
          "expected": "rgb(96, 164, 161)"
        },
        {
          "selector": ".building-center .window",
          "property": "border-left-width",
          "expected": "2px"
        },
        {
          "selector": ".building-center .window",
          "property": "border-left-style",
          "expected": "solid"
        },
        {
          "selector": ".building-center .window",
          "property": "border-left-color",
          "expected": "rgb(96, 164, 161)"
        }
      ]
    }
  ]
};
