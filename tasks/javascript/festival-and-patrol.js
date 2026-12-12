(() => {
const references=[
{title:"События и состояние фестиваля",items:[
["CustomEvent","new CustomEvent('festival:change', {detail:{active:true}}) создаёт пользовательское событие. detail передаёт данные обработчику."],
["dispatchEvent()","city.dispatchEvent(event) отправляет событие. Обработчики получают его через параметр event."],
["Подписка","addEventListener(type, handler) регистрирует обработчик. Один обработчик может обновлять несколько связанных DOM-объектов."],
["AbortSignal и очистка","Передай {signal} в addEventListener. При сбросе задания движок отменит signal, и браузер автоматически снимет подписку."],
["Состояние","Класс is-live отражает состояние фестиваля. Вычисляй новое состояние и передавай его событием."]
]},
{title:"Маршрут и движение",items:[
["Массив точек","Маршрут — упорядоченный массив объектов. Каждая точка хранит координаты и ссылку на DOM-маркер."],
["Array.from()","Преобразует NodeList из querySelectorAll() в массив."],
["requestAnimationFrame()","Планирует следующий кадр. Callback получает время кадра в миллисекундах."],
["Интерполяция","Между началом a и концом b: a + (b - a) * progress. progress меняется от 0 до 1."],
["Остановка","Запрашивай следующий кадр, только пока маршрут не завершён. При сбросе движок отменяет оставшиеся кадры."]
]}];
const tasks=[
{mode:"js",section:"События и состояния",title:"Фестиваль: общий сигнал",prompt:"На новой набережной проходит фестиваль. Кнопка переключает его режим. Передавай новое состояние событием festival:change, а отдельный обработчик пусть включает оформление площади и каждый второй световой элемент. При повторном запуске обработчики не должны дублироваться; после сброса подписки должны исчезать.",hint:"Раздели действие и реакцию: click вычисляет active и отправляет CustomEvent с detail.active. Подпиши city на festival:change и передай { signal } в оба addEventListener. В обработчике события меняй is-live и классы is-on у световых элементов.",solution:`const plaza = city.querySelector('.festival-plaza');
const toggle = city.querySelector('.festival-toggle');
city.addEventListener('festival:change', event => {
  const active = event.detail.active;
  plaza.classList.toggle('is-live', active);
  plaza.querySelectorAll('.festival-light').forEach((light, index) => {
    light.classList.toggle('is-on', active && index % 2 === 0);
  });
}, { signal });
toggle.addEventListener('click', () => {
  const active = !plaza.classList.contains('is-live');
  city.dispatchEvent(new CustomEvent('festival:change', { detail: { active } }));
}, { signal });`,check:{mode:"jsBehavior",kind:"festival"}},
{mode:"js",section:"Маршруты и движение",title:"Патруль на набережной",prompt:"Патрульный автомобиль должен пройти три контрольные точки набережной. Собери точки в массив, вычисляй промежуточные координаты и перемещай машину через requestAnimationFrame. Отмечай пройденные точки. На последней точке добавь машине is-arrived и прекрати запрашивать новые кадры.",hint:"Считай координаты из data-x и data-y маркеров .patrol-stop. Для каждого отрезка используй progress от 0 до 1 и формулу from + (to - from) * progress. Время кадра приходит аргументом callback requestAnimationFrame.",solution:`const zone = city.querySelector('.riverside-district');
const patrol = zone.querySelector('.patrol-unit');
const stops = Array.from(zone.querySelectorAll('.patrol-stop')).map(node => ({
  node, x: Number(node.dataset.x), y: Number(node.dataset.y)
}));
let leg = 0;
let startTime = null;
function travel(time) {
  if (startTime === null) startTime = time;
  const from = stops[leg], to = stops[leg + 1];
  const progress = Math.min((time - startTime) / 600, 1);
  patrol.style.left = from.x + (to.x - from.x) * progress + '%';
  patrol.style.top = from.y + (to.y - from.y) * progress + '%';
  if (progress === 1) {
    from.node.classList.add('is-visited');
    leg += 1;
    startTime = time;
    if (leg >= stops.length - 1) {
      to.node.classList.add('is-visited');
      patrol.classList.add('is-arrived');
      return;
    }
  }
  requestAnimationFrame(travel);
}
requestAnimationFrame(travel);`,check:{mode:"jsBehavior",kind:"patrol"}}
];
tasks[0].reference=[references[0]];
tasks[1].reference=[references[1]];
window.NOCTURNE_JS_TASK_MODULES=window.NOCTURNE_JS_TASK_MODULES||{};
window.NOCTURNE_JS_TASK_MODULES.festivalPatrol={title:"Фестиваль и патруль",tasks};
})();