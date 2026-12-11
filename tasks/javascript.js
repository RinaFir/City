(() => {
  const topics=window.NOCTURNE_TOPICS;
  const javascriptReference={title:'JavaScript в городской сцене',items:[
    ['Объекты DOM','document.querySelector() находит один элемент, querySelectorAll() — набор элементов.'],
    ['События','addEventListener() назначает обработчик. Делегирование: один обработчик на контейнере проверяет фактическую цель события.'],
    ['closest()','Ищет ближайший элемент, который соответствует селектору, начиная с самого элемента и поднимаясь к родителям.'],
    ['data-*','dataset читает пользовательские data-атрибуты: data-emergency становится dataset.emergency.'],
    ['classList','add() добавляет класс состояния, remove() снимает, toggle() переключает.'],
    ['Очистка','При сбросе движок отменяет обработчики, таймеры и requestAnimationFrame, созданные пользовательским кодом.']
  ]};
  topics.javascript={title:'JavaScript · городские системы',tasks:[
    {mode:'js',section:'Фильтрация и делегирование',title:'Один диспетчер на квартал',prompt:'В южном квартале много объектов. Сделай один делегированный обработчик на контейнере .district-south. Реагировать должен только аварийный объект типа power. При реакции добавь ему класс is-dispatched. Водяная авария, декор и объекты другого квартала должны игнорироваться.',hint:'Повесь один click-обработчик на .district-south. Внутри используй event.target.closest() и проверь data-emergency, data-emergency-type и принадлежность кварталу.',reference:[javascriptReference],solution:`const quarter = city.querySelector('.district-south');
quarter.addEventListener('click', event => {
  const target = event.target.closest('[data-emergency="true"][data-emergency-type="power"]');
  if (!target || !quarter.contains(target)) return;
  target.classList.add('is-dispatched');
});`,check:{mode:'jsBehavior',kind:'dispatcher'}},
    {mode:'js',section:'Выбор и системная панель',title:'Карточка здания',prompt:'По клику на здание открой системную карточку с его именем, типом и этажностью. При выборе другого здания предыдущее перестаёт быть активным. Клик по пустому месту закрывает карточку и очищает её.',hint:'Используй делегированный click на city, найди здание через closest(".building"), прочитай dataset и обнови .building-system-card. Для пустого места очисти панель и все состояния выбора.',reference:[javascriptReference],solution:`const card = city.querySelector('.building-system-card');
const closeCard = () => {
  card.hidden = true;
  card.querySelector('.building-card-name').textContent = '';
  card.querySelector('.building-card-type').textContent = '';
  card.querySelector('.building-card-floors').textContent = '';
  city.querySelectorAll('.district .building').forEach(item => item.classList.remove('is-selected'));
};
city.addEventListener('click', event => {
  const building = event.target.closest('.building');
  if (building && city.contains(building)) {
    city.querySelectorAll('.district .building').forEach(item => item.classList.toggle('is-selected', item === building));
    card.hidden = false;
    card.querySelector('.building-card-name').textContent = building.dataset.buildingName;
    card.querySelector('.building-card-type').textContent = 'Тип: ' + building.dataset.buildingType;
    card.querySelector('.building-card-floors').textContent = 'Этажей: ' + building.dataset.floors;
    return;
  }
  if (!event.target.closest('.building-system-card')) closeCard();
});`,check:{mode:'jsBehavior',kind:'building-card'}}
  ]};

})();
