// Тематический модуль: Отступы и промежутки.
(() => {
const references=[{"title":"Промежутки","items":[["gap","Расстояние между дочерними элементами flex- или grid-контейнера.",[["Одно значение","Одинаковый промежуток между строками и колонками."],["Два значения","Первое — между строками, второе — между колонками."],["Единицы","px, rem, em, %, а также другие допустимые единицы длины."]]],["row-gap","Расстояние между рядами или строками сетки.",[["Значения","Размер: 12px, 1rem и т. п.; normal — стандартный промежуток."]]],["column-gap","Расстояние между колонками.",[["Значения","Размер: 12px, 1rem и т. п.; normal — стандартный промежуток."]]]]}];
const tasks=[{"title":"Раздвинь этажи","prompt":"Установи промежуток между этажами правого здания — ровно 12px.","hint":"Контейнер называется .building-floors. Свойство gap задаёт промежуток между его дочерними элементами.","solution":".building-right .building-floors {\n  gap: 12px;\n}","check":{"selector":".building-right .building-floors","property":"row-gap","expected":"12px"}}];
const referenceMap=[[0]];
tasks.forEach((task,i)=>{if(referenceMap[i].length)task.reference=referenceMap[i].map(n=>references[n]);});
window.NOCTURNE_TASK_MODULES=window.NOCTURNE_TASK_MODULES||{};
window.NOCTURNE_TASK_MODULES.spacing={title:"Отступы и промежутки",tasks};
})();
