(() => {
  const $ = id => document.getElementById(id);
  const frame=document.querySelector('.city-frame'), input=$('css-input'), status=$('status');
  window.NOCTURNE_REFERENCE_LIBRARY={
    frame:{title:'Рамка и контур',items:[
      ['border','Рисует рамку вокруг элемента. В одной записи можно задать её толщину, вид линии и цвет.',[
        ['Как записать','• Пример: border: 2px solid #60a4a1;\n• Сначала указывают толщину, затем вид линии и цвет.\n• Порядок этих трёх частей можно менять.\n• Если часть пропущена, браузер использует её значение по умолчанию.'],
        ['Толщина','• Задаёт ширину линии рамки.\n• thin — тонкая; medium — средняя; thick — толстая.\n• Можно указать точный размер: 1px, 2px, 0.15rem.'],
        ['Вид линии','• solid — сплошная линия.\n• dashed — линия из штрихов.\n• dotted — линия из точек.\n• double — две параллельные линии.\n• groove / ridge — рельефная линия с эффектом углубления или выступа.\n• inset / outset — эффект вдавленной или выступающей рамки.\n• none — рамка не рисуется.'],
        ['Цвет','• Можно указать название: teal.\n• HEX: #60a4a1.\n• Функции: rgb(), hsl().\n• transparent — полностью прозрачный цвет.']
      ]],
      ['border-width','Толщина рамки. Принимает thin, medium, thick или размер в px/rem и других единицах.',[
        ['Одна величина','Одинаковая толщина со всех сторон.'],
        ['Две величины','Первая — верх/низ, вторая — лево/право.'],
        ['Четыре величины','По часовой стрелке: верх, право, низ, лево.']
      ]],
      ['border-style','Вид линии рамки. Без видимого стиля рамка не отображается.',[
        ['solid','Сплошная линия.'],
        ['dashed','Линия из штрихов.'],
        ['dotted','Линия из точек.'],
        ['double','Две параллельные линии.'],
        ['groove / ridge','Объёмная борозда или выступ.'],
        ['inset / outset','Эффект вдавленной или выступающей рамки.'],
        ['none / hidden','Рамка не рисуется.']
      ]],
      ['border-color','Цвет рамки. Можно задать один цвет или цвета отдельных сторон.',[
        ['Один цвет','Все четыре стороны одного цвета.'],
        ['Два значения','Первое — верх/низ, второе — лево/право.'],
        ['Четыре значения','По часовой стрелке: верх, право, низ, лево.'],
        ['Форматы цвета','Имена (teal), HEX (#60a4a1), rgb(), hsl(), transparent.']
      ]],
      ['border-radius','Скругляет углы рамки.',[
        ['px / rem','Фиксированный радиус: 8px, 1rem.'],
        ['%','Радиус относительно размеров элемента; 50% у квадрата даёт круг.'],
        ['Разные углы','Можно задать от одного до четырёх значений или обратиться к border-top-left-radius и другим углам.']
      ]]
    ]},
    outline:{title:'Внешний контур',items:[
      ['outline','Контур снаружи элемента. Не занимает место и не сдвигает соседей.',[
        ['Состав','Толщина + стиль + цвет, например 2px dashed #60a4a1.'],
        ['Отличие от border','Не участвует в размерах элемента; обычно рисуется поверх соседних областей.']
      ]],
      ['outline-style','Стиль внешнего контура: auto, solid, dashed, dotted, double, groove, ridge, inset, outset, none.',[
        ['solid / dashed / dotted','Сплошная, штриховая или точечная линия.'],
        ['double','Двойная линия.'],
        ['none','Контур отключён.']
      ]],
      ['outline-width','Толщина контура: thin, medium, thick или размер в единицах длины.',[]],
      ['outline-color','Цвет контура: имя, HEX, rgb(), hsl() или invert.',[]],
      ['outline-offset','Расстояние между краем элемента и контуром. Может быть положительным или отрицательным.',[]]
    ]},
    effects:{title:'Тень и прозрачность',items:[
      ['box-shadow','Добавляет тень или свечение вокруг элемента.',[
        ['Смещение по X и Y','Первые два значения задают сдвиг тени вправо/влево и вниз/вверх.'],
        ['Размытие','Третье значение: чем больше, тем мягче край. Например 12px.'],
        ['Распространение','Четвёртое значение увеличивает или уменьшает размер тени.'],
        ['Цвет','Можно использовать HEX, rgb(), rgba() и другие форматы.'],
        ['inset','Делает тень внутренней. Для свечения вокруг элемента обычно не нужен.'],
        ['Несколько теней','Несколько наборов значений разделяются запятыми.']
      ]],
      ['opacity','Прозрачность всего элемента вместе с его содержимым.',[
        ['0','Полностью прозрачный, элемент невидим.'],
        ['0.5','Половинная непрозрачность.'],
        ['1','Полностью непрозрачный.'],
        ['Диапазон','Число от 0 до 1; можно использовать и проценты в современных браузерах.']
      ]]
    ]},
    color:{title:'Цвет и фон',items:[
      ['color','Цвет текста и других передних элементов. Не задаёт цвет рамки или фон.',[
        ['Имена','red, teal, rebeccapurple и другие именованные цвета.'],
        ['HEX','#60a4a1; сокращённая запись возможна для некоторых цветов.'],
        ['RGB / HSL','rgb(96 164 161), hsl(...). Удобны для точной настройки оттенка.'],
        ['Прозрачность','Можно использовать alpha-канал: например rgb(96 164 161 / 50%).']
      ]],
      ['background-color','Заливает внутреннюю область элемента цветом.',[
        ['Форматы','Имена цветов, HEX, rgb(), hsl(), transparent.'],
        ['Прозрачный фон','transparent показывает то, что находится позади элемента.']
      ]],
      ['background','Сокращённая запись фона: цвет, изображение, градиент и параметры их размещения.',[
        ['Цвет','Можно задать цвет фона.'],
        ['Изображение','url(...) подключает изображение.'],
        ['Градиент','linear-gradient() — переход между цветами; radial-gradient() — круговой/радиальный переход.'],
        ['Размещение','Можно задать положение, повторение и размер фонового изображения.']
      ]],
      ['rgba() / alpha','Способ задать цвет с прозрачностью.',[
        ['Первые три компонента','Красный, зелёный и синий каналы цвета.'],
        ['Четвёртый компонент','Прозрачность от 0 (невидимый) до 1 (непрозрачный). Например rgba(96, 164, 161, 0.5).'],
        ['HEX с альфой','Формат #RRGGBBAA: последние две цифры задают прозрачность.']
      ]]
    ]},
    spacing:{title:'Промежутки',items:[
      ['gap','Расстояние между дочерними элементами flex- или grid-контейнера.',[
        ['Одно значение','Одинаковый промежуток между строками и колонками.'],
        ['Два значения','Первое — между строками, второе — между колонками.'],
        ['Единицы','px, rem, em, %, а также другие допустимые единицы длины.']
      ]],
      ['row-gap','Расстояние между рядами или строками сетки.',[
        ['Значения','Размер: 12px, 1rem и т. п.; normal — стандартный промежуток.']
      ]],
      ['column-gap','Расстояние между колонками.',[
        ['Значения','Размер: 12px, 1rem и т. п.; normal — стандартный промежуток.']
      ]]
    ]}
  };
  const renderReference=groups=>groups.map(group=>'<section class="reference-group"><h3>'+group.title+'</h3>'+group.items.map(([name,description,parts])=>'<details class="reference-property"><summary><code>'+name+'</code><span>'+description+'</span></summary>'+(parts&&parts.length?'<div class="reference-parts">'+parts.map(([label,detail])=>'<details class="reference-part"><summary>'+label+'</summary><p>'+detail+'</p></details>').join('')+'</div>':'')+'</details>').join('')+'</section>').join('')+'<p class="reference-note">Нажми на свойство, чтобы раскрыть его части. Нажми на часть, чтобы увидеть варианты и значения.</p>';

  const cityLegend = [
    {title:'1. Основные здания',items:[
      ['.building','Любое из трёх зданий','Общий класс всех основных зданий. Сам элемент — article.'],
      ['.building-left','Левое жилое здание','Выбирает здание слева.'],
      ['.building-center','Центральная башня','Выбирает среднее, самое высокое здание.'],
      ['#central-tower','Центральная башня по ID','Уникальный идентификатор центральной башни. В CSS перед именем ставится #.'],
      ['.building-right','Правое офисное здание','Выбирает здание справа.'],
      ['[data-building]','Любое здание по атрибуту','Все три основных здания имеют атрибут data-building.'],
      ['[data-building="residential"]','Жилое здание по атрибуту','Значение residential — левое здание.'],
      ['[data-building="central"]','Центральное здание по атрибуту','Значение central — центральная башня.'],
      ['[data-building="office"]','Офисное здание по атрибуту','Значение office — правое здание.'],
      ['.district','Квартал из трёх зданий','Общий контейнер, в котором стоят три основных здания.']
    ]},
    {title:'2. Части здания: от крыши до основания',items:[
      ['.roof','Любая крыша','Общий класс крыш всех трёх зданий.'],
      ['.roof-antenna','Крыша с антенной','Вариант крыши левого жилого здания.'],
      ['.roof-crown','Крыша-корона','Вариант крыши центральной башни.'],
      ['.roof-flat','Плоская крыша','Вариант крыши правого офисного здания.'],
      ['.building-sign','Шапка здания','Панель с номером и названием здания.'],
      ['.selector-label','Подпись CSS-селектора','Маленькая подпись класса на фасаде.'],
      ['.building-floors','Контейнер этажей','Область внутри здания, которая содержит все этажи. Для расстояния между этажами выбирай именно её.'],
      ['.floor','Один этаж','Один горизонтальный ряд окон внутри здания.'],
      ['.building-base','Основание здания','Нижняя часть фасада под этажами.'],
      ['.entrance','Входная дверь','Дверь в основании каждого здания.']
    ]},
    {title:'3. Окна и их состояния',items:[
      ['.window','Любое окно','Общий класс всех окон во всех трёх зданиях.'],
      ['.lit','Светящееся окно','Дополнительный класс-признак: окно включено/светится. Это не цвет.'],
      ['.pink','Окно с розовым оформлением','Дополнительный класс-признак розового оформления окна.'],
      ['.teal','Окно с бирюзовым оформлением','Дополнительный класс-признак бирюзового оформления окна.']
    ]},
    {title:'4. Небо и дальний план',items:[
      ['.sky','Небо','Фоновый слой неба.'],
      ['.moon','Луна','Декоративный элемент луны.'],
      ['.cloud','Любое облако','Общий класс облаков.'],
      ['.cloud-a','Левое облако','Первое облако.'],
      ['.cloud-b','Правое облако','Второе облако.'],
      ['.stars','Звёзды','Общий слой звёзд.'],
      ['.stars-a','Первый слой звёзд','Первый декоративный слой звёзд.'],
      ['.stars-b','Второй слой звёзд','Дополнительный декоративный слой звёзд.'],
      ['.horizon-glow','Свечение горизонта','Размытое свечение у линии горизонта.'],
      ['.skyline','Дальний силуэт города','Контейнер дальних зданий на фоне.'],
      ['.skyline-far','Дальний городской силуэт','Вариант слоя дальнего силуэта.'],
      ['.distant-tower','Любая дальняя башня','Общий класс декоративных башен на заднем плане.'],
      ['.tower-a','Дальняя башня A','Первая дальняя башня.'],
      ['.tower-b','Дальняя башня B','Вторая дальняя башня.'],
      ['.tower-c','Дальняя башня C','Третья дальняя башня.'],
      ['.tower-d','Дальняя башня D','Четвёртая дальняя башня.'],
      ['.tower-e','Дальняя башня E','Пятая дальняя башня.'],
      ['.tower-f','Дальняя башня F','Шестая дальняя башня.']
    ]},
    {title:'5. Улица и передний план',items:[
      ['.elevated-line','Эстакада','Горизонтальная конструкция перед зданиями.'],
      ['.foreground','Передний план','Нижний слой сцены с улицей и фонарями.'],
      ['.street','Дорога','Поверхность улицы на переднем плане.'],
      ['.street-light','Любой уличный фонарь','Общий класс двух фонарей.'],
      ['.light-left','Левый фонарь','Левый уличный фонарь.'],
      ['.light-right','Правый фонарь','Правый уличный фонарь.'],
      ['.road-mark','Дорожная разметка','Общий класс дорожных отметок.'],
      ['.road-mark-a','Левая дорожная отметка','Первая отметка на дороге.'],
      ['.road-mark-b','Правая дорожная отметка','Вторая отметка на дороге.'],
      ['.road-reflection','Отражение на дороге','Размытое световое отражение на поверхности улицы.']
    ]},
    {title:'6. HTML-теги, из которых собрана сцена',items:[
      ['main','Вся сцена','Корневой элемент города.'],
      ['section','Квартал','Смысловая область, группирующая квартал зданий.'],
      ['article','Здание','Каждое основное здание — элемент article. Селектор тега пишется без точки.'],
      ['header','Шапка здания','Содержит номер и название здания.'],
      ['b','Название здания','Текстовое название внутри шапки здания.'],
      ['i','Окно','Каждое окно — элемент i с классом window.'],
      ['div','Контейнер или слой','Используется для этажей, крыш и других групп сцены.'],
      ['span','Вспомогательный элемент','Используется для номера и других частей сцены.'],
      ['small','Мелкая подпись','Подпись CSS-класса на фасаде.']
    ]}
  ];
  const renderCityLegend=()=>cityLegend.map(group=>'<details class="legend-group"><summary>'+group.title+' <span>'+group.items.length+'</span></summary><div class="class-list">'+group.items.map(([selector,label,description])=>'<button type="button" class="class-chip" data-selector="'+selector.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'" title="'+description.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'"><code>'+selector+'</code><span><strong>'+label+'</strong>'+description+'</span></button>').join('')+'</div></details>').join('')+'<p class="legend-note">Точка обозначает класс, # — ID, квадратные скобки — атрибут, тег пишется без префикса. Нажатие на элемент вставляет его селектор в редактор.</p>';

  const topics=window.NOCTURNE_TOPICS;
  let editorMode='css',jsHasRun=false,topic='selectors',index=0,pending=null,request=0,done=false;
  const apply=()=>{if(editorMode==='js')frame.contentWindow?.postMessage({type:'NOCTURNE_RUN_JS',code:input.value},'*');else frame.contentWindow?.postMessage({type:'NOCTURNE_APPLY_CSS',css:input.value},'*');};
  const resetInteractions=()=>{frame.contentWindow?.postMessage({type:'NOCTURNE_RESET_INTERACTIONS'},'*');frame.contentWindow?.postMessage({type:'NOCTURNE_STOP_JS'},'*');frame.contentWindow?.postMessage({type:'NOCTURNE_RESET_SCENE'},'*');};
  const setStatus=(s,kind='')=>{status.textContent=s;status.className='status'+(kind?' '+kind:'');};
  const current=()=>topics[topic].tasks[index];
  function setEditorMode(mode){editorMode=mode;document.querySelectorAll('[data-editor-mode]').forEach(button=>button.classList.toggle('active',button.dataset.editorMode===mode));$('run-js').hidden=mode!=='js';input.placeholder=mode==='js'?'// Код JavaScript для городской сцены':'.building-left { }';}
  document.querySelectorAll('[data-editor-mode]').forEach(button=>button.addEventListener('click',()=>{setEditorMode(button.dataset.editorMode);jsHasRun=false;input.value='';pending=null;done=false;$('check').disabled=false;resetInteractions();if(editorMode==='css')apply();setStatus(editorMode==='js'?'Режим JavaScript. Нажми «Запустить» после ввода кода.':'Режим CSS. Изменения применяются сразу.');}));
  $('run-js').addEventListener('click',()=>{apply();jsHasRun=true;setStatus('JavaScript запущен в городской сцене.');});
  $('city-legend').innerHTML=renderCityLegend();
  const legendSearch=$('legend-search');
  legendSearch.addEventListener('input',()=>{
    const query=legendSearch.value.trim().toLocaleLowerCase('ru');
    let matches=0;
    $('city-legend').querySelectorAll('.legend-group').forEach(group=>{
      let groupMatches=0;
      group.querySelectorAll('.class-chip').forEach(item=>{
        const visible=!query||item.textContent.toLocaleLowerCase('ru').includes(query)||item.dataset.selector.toLocaleLowerCase('ru').includes(query);
        item.hidden=!visible;
        if(visible){groupMatches++;matches++;}
      });
      group.hidden=groupMatches===0;
      if(query&&groupMatches)group.open=true;
      if(!query)group.open=false;
    });
    let empty=$('city-legend').querySelector('.legend-empty');
    if(!empty){empty=document.createElement('p');empty.className='legend-empty';empty.textContent='Ничего не найдено. Попробуй другое название: например, «этаж», «окно» или «крыша».';$('city-legend').appendChild(empty);}
    empty.hidden=!query||matches>0;
  });
  $('city-legend').addEventListener('click',event=>{
    const button=event.target.closest('[data-selector]');
    if(!button)return;
    input.value=button.dataset.selector+' {\n  \n}';
    input.focus();apply();setStatus('Селектор добавлен. Измени нужные свойства.');
  });
  function renderPrompt(text){
    const escapeHTML=value=>value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
    return escapeHTML(text).replace(/#[0-9a-fA-F]{3,8}\b/g,hex=>'<button type="button" class="prompt-color" data-copy-color="'+hex+'" title="Нажми, чтобы скопировать '+hex+'"><span class="prompt-color-swatch" style="--swatch:'+hex+'"></span><code>'+hex+'</code><span class="prompt-color-copy">копировать</span></button>');
  }
  $('task-prompt').addEventListener('click',async event=>{
    const button=event.target.closest('[data-copy-color]');
    if(!button)return;
    const value=button.dataset.copyColor;
    try{
      if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(value);
      else{
        const temp=document.createElement('textarea');temp.value=value;temp.style.position='fixed';temp.style.opacity='0';document.body.appendChild(temp);temp.select();
        if(!document.execCommand('copy'))throw new Error('copy failed');temp.remove();
      }
      button.classList.add('copied');button.querySelector('.prompt-color-copy').textContent='скопировано';
      setTimeout(()=>{button.classList.remove('copied');button.querySelector('.prompt-color-copy').textContent='копировать';},1400);
    }catch(error){setStatus('Не удалось скопировать автоматически. Выдели код цвета вручную.','bad');}
  });
  function render(){
    const data=topics[topic],task=current();
    $('topic-kicker').textContent='ТЕМА '+String(Object.keys(topics).indexOf(topic)+1).padStart(2,'0')+(task.section?' · '+task.section.toUpperCase():'');
    $('topic-title').textContent=data.title;
    $('task-title').textContent=task.title;
    setEditorMode(task.mode||'css');jsHasRun=false;
    $('task-prompt').innerHTML=renderPrompt(task.prompt);
    $('hint').textContent=task.hint;
    const reference=$('reference-content');reference.innerHTML=renderReference(task.reference||[]);
    $('reference-content').closest('details').open=true;
    $('solution').textContent=task.solution;
    $('task-count').textContent=String(index+1).padStart(2,'0')+' / '+String(data.tasks.length).padStart(2,'0');
    $('previous').disabled=index===0;
    $('skip').disabled=index===data.tasks.length-1;
    $('progress').style.width=((index+1)/data.tasks.length*100)+'%';
    input.value='';pending=null;done=false;$('check').disabled=false;
    document.querySelectorAll('.help[open]').forEach(x=>x.open=false);
    setStatus('Изменения сразу видны в городе.');resetInteractions();apply();
    document.querySelectorAll('.topic').forEach(b=>b.classList.toggle('active',b.dataset.topic===topic));
  }
  document.querySelectorAll('.topic').forEach(b=>b.addEventListener('click',()=>{topic=b.dataset.topic;index=0;render();}));

  input.addEventListener('input',()=>{if(editorMode==='css')apply();else{jsHasRun=false;frame.contentWindow?.postMessage({type:'NOCTURNE_STOP_JS'},'*');}if(done){done=false;$('check').disabled=false;}});
  frame.addEventListener('load',()=>{resetInteractions();apply();});
  $('reset').addEventListener('click',()=>{pending=null;done=false;jsHasRun=false;input.value='';$('check').disabled=false;resetInteractions();apply();setStatus('Код очищен.');});
  $('insert').addEventListener('click',()=>{input.value=current().solution;apply();jsHasRun=editorMode==='js';setStatus('Решение вставлено в редактор.');});
  $('previous').addEventListener('click',()=>{if(index>0){index--;render();}});
  $('skip').addEventListener('click',()=>{if(index<topics[topic].tasks.length-1){index++;render();}});
  $('check').addEventListener('click',()=>{
    if(pending||done)return;
    if(current().mode && editorMode!==current().mode){setStatus('Для этого задания переключи редактор в режим JavaScript.','bad');return;}
    if(editorMode==='js'&&!jsHasRun){setStatus('Сначала нажми «Запустить», чтобы выполнить код в городе.','bad');return;}
    if(!input.value.trim()){setStatus(editorMode==='js'?'Сначала напиши JavaScript.':'Сначала напиши CSS.','bad');return;}
    const id=String(++request);pending=id;setStatus('Проверка…');
    frame.contentWindow.postMessage({type:'NOCTURNE_CHECK_TASK',id,check:current().check?.mode?current().check:{checks:current().checks||[current().check]}},'*');
    window.setTimeout(()=>{if(pending===id){pending=null;setStatus('Город не ответил. Повтори проверку.','bad');}},1800);
  });
  window.addEventListener('message',event=>{
    if(event.source!==frame.contentWindow||!event.data)return;
    if(event.data.type==='NOCTURNE_WINDOW_PICK' && typeof event.data.selector==='string'){
      const rule=event.data.selector+' {\n  \n}';
      const prefix=input.value.trim() ? input.value.trimEnd()+'\n\n' : '';
      input.value=prefix+rule;
      const cursor=prefix.length+event.data.selector.length+5;
      input.focus();
      input.setSelectionRange(cursor,cursor);
      apply();
      setStatus('Выбрано конкретное окно. Селектор добавлен в редактор.');
      return;
    }
    if(event.data.type==='NOCTURNE_JS_ERROR'){jsHasRun=false;setStatus('Ошибка JavaScript: '+event.data.message,'bad');return;}
    if(event.data.type!=='NOCTURNE_TASK_RESULT'||event.data.id!==pending)return;
    pending=null;
    if(event.data.passed){done=true;$('check').disabled=true;setStatus('Верно. Задание выполнено.','good');}
    else if(event.data.reason==='target')setStatus(current().check?.selector?.includes('.building-floors')?'Выбран не контейнер этажей. Используй .building-floors: он содержит этажи; .floor выбирает отдельный этаж.':'Выбран не тот тип элемента. Сверь селектор с объектом из условия.','bad');
    else if(event.data.reason==='scope')setStatus('Правило затрагивает лишние элементы. Ограничь селектор объектами из условия.','bad');
    else if(event.data.reason==='interaction'){
      const selector=current().check.selector;
      const hint=selector.includes('::selection')?'Выдели фрагмент названия в городе, затем нажми «Проверить».':
        selector.includes(':hover')?'Наведи указатель на нужное здание в городе, затем нажми «Проверить».':
        selector.includes(':focus-visible')?'Перейди клавишей Tab к нужному зданию, затем нажми «Проверить».':
        selector.includes(':focus-within')?'Установи фокус на нужное здание, затем нажми «Проверить».':
        selector.includes(':active')?'Нажми нужное здание, отпусти его и затем нажми «Проверить».':
        'Установи фокус на нужное здание, затем нажми «Проверить».';
      setStatus(hint,'bad');
    }
    else if(current().check?.mode==='selector'||event.data.reason==='selector')setStatus('Проверь запись селектора и то, какие элементы он выбирает.','bad');
    else if(event.data.reason==='behavior')setStatus('Поведение не совпало с условием. Проверь фильтрацию, выбор объекта и сброс.','bad');
    else if(event.data.reason==='script')setStatus('В пользовательском JavaScript произошла ошибка. Исправь её и запусти код снова.','bad');
    else if(!event.data.found)setStatus('Целевые элементы не найдены. Проверь селектор.','bad');
    else setStatus('Элементы выбраны верно, но значение свойства не совпадает с условием.','bad');
  });
  render();
})();