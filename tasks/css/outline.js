// Раздел курса: Внешний контур. Здесь находятся только задания этой темы.
window.NOCTURNE_TASK_MODULES = window.NOCTURNE_TASK_MODULES || {};
window.NOCTURNE_TASK_MODULES.outline = {
  "title": "Внешний контур",
  "tasks": [
    {
      "section": "Основы внешнего контура",
      "title": "Обведи центральную башню снаружи",
      "prompt": "Добавь центральной башне внешний контур толщиной 2px, штриховой, цвет #60a4a1. Контур не должен менять размеры элемента.",
      "hint": "Для внешнего контура используется outline, а не border.",
      "reference": [
        {
          "title": "Внешний контур",
          "items": [
            [
              "outline",
              "Контур снаружи элемента. Не занимает место и не сдвигает соседей.",
              [
                [
                  "Состав",
                  "Толщина + стиль + цвет, например 2px dashed #60a4a1."
                ],
                [
                  "Отличие от border",
                  "Не участвует в размерах элемента; обычно рисуется поверх соседних областей."
                ]
              ]
            ],
            [
              "outline-style",
              "Стиль внешнего контура: auto, solid, dashed, dotted, double, groove, ridge, inset, outset, none.",
              [
                [
                  "solid / dashed / dotted",
                  "Сплошная, штриховая или точечная линия."
                ],
                [
                  "double",
                  "Двойная линия."
                ],
                [
                  "none",
                  "Контур отключён."
                ]
              ]
            ],
            [
              "outline-width",
              "Толщина контура: thin, medium, thick или размер в единицах длины.",
              []
            ],
            [
              "outline-color",
              "Цвет контура: имя, HEX, rgb(), hsl() или invert.",
              []
            ],
            [
              "outline-offset",
              "Расстояние между краем элемента и контуром. Может быть положительным или отрицательным.",
              []
            ]
          ]
        }
      ],
      "solution": ".building-center {\n  outline: 2px dashed #60a4a1;\n}",
      "checks": [
        {
          "selector": ".building-center",
          "property": "outline-width",
          "expected": "2px"
        },
        {
          "selector": ".building-center",
          "property": "outline-style",
          "expected": "dashed"
        },
        {
          "selector": ".building-center",
          "property": "outline-color",
          "expected": "rgb(96, 164, 161)"
        }
      ]
    }
  ]
};
