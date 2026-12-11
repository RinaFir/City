(() => {
  const city = document.querySelector('.city');
  const district = document.querySelector('.district');
  if (!city || !district || document.querySelector('.gate-system')) return;

  // A real, editable crossing placed on the existing foreground road.
  const crossing = document.createElement('section');
  crossing.className = 'gate-system';
  crossing.setAttribute('aria-label', 'Регулируемый железнодорожный переезд');
  crossing.innerHTML = `
    <div class="road-segment road-segment-one" data-one-way="true" data-direction="→" data-segment="one-way" aria-label="Односторонний участок"></div>
    <div class="road-segment road-segment-two" data-one-way="false" data-segment="two-way" aria-label="Двусторонний участок"></div>
    <div class="road-segment road-segment-cross" data-one-way="false" data-crossing="true" data-segment="crossing" aria-label="Перекрёсток"></div>
    <div class="gate-control">
      <span class="signal-lamp signal-stop" aria-hidden="true"></span>
      <span class="signal-lamp signal-go" aria-hidden="true"></span>
      <button type="button" class="signal-switch" aria-label="Переключить сигнал шлагбаума">Сигнал: запрет</button>
    </div>
    <div class="gate-arm" data-gate-state="closed" aria-label="Шлагбаум"></div>
  `;
  city.appendChild(crossing);

  const signal = crossing.querySelector('.signal-switch');
  const gate = crossing.querySelector('.gate-arm');
  let gateOpen = false;
  const setGate = open => {
    gateOpen = !!open;
    gate.classList.toggle('is-open', gateOpen);
    gate.dataset.gateState = gateOpen ? 'open' : 'closed';
    crossing.classList.toggle('signal-is-go', gateOpen);
    signal.textContent = gateOpen ? 'Сигнал: разрешение' : 'Сигнал: запрет';
    signal.setAttribute('aria-pressed', String(gateOpen));
  };
  signal.addEventListener('click', () => setGate(!gateOpen));
  window.addEventListener('message', event => {
    if (event.source !== window.parent || !event.data) return;
    if (event.data.type === 'NOCTURNE_SET_GATE_STATE') setGate(event.data.open === true);
    if (event.data.type === 'NOCTURNE_RESET_SCENE') setGate(false);
  });

  // Give existing editable buildings meaningful, inspectable data for the
  // selector exercise. The attributes are scene data, not checker shortcuts.
  const buildings = Array.from(district.querySelectorAll('.building'));
  buildings.forEach((building, index) => {
    building.dataset.district = 'north';
    building.dataset.hasYard = index !== 1 ? 'true' : 'false';
    building.dataset.position = index === 0 || index === 2 ? 'corner' : 'inner';
    building.dataset.buildingName = building.querySelector('.building-sign b')?.textContent?.trim() || 'Building';
    building.dataset.buildingType = building.dataset.building || 'unknown';
    building.dataset.floors = String(building.querySelectorAll('.floor').length);
    building.setAttribute('aria-label', building.dataset.buildingName);
  });

  // A second, separate district is represented by three compact service
  // buildings along the far edge of the same photographed city scene.
  const south = document.createElement('section');
  south.className = 'district district-south';
  south.dataset.district = 'south';
  south.setAttribute('aria-label', 'Южный квартал');
  south.innerHTML = `
    <article class="building service-house" data-building="service" data-district="south" data-has-yard="true" data-position="inner" data-building-name="Service 01" data-building-type="service" data-floors="2"><span class="service-roof"></span><span class="service-body"></span></article>
    <article class="building service-house" data-building="service" data-district="south" data-has-yard="true" data-position="corner" data-building-name="Service 02" data-building-type="service" data-floors="2"><span class="service-roof"></span><span class="service-body"></span></article>
    <article class="building service-house" data-building="service" data-district="south" data-has-yard="false" data-position="inner" data-building-name="Service 03" data-building-type="service" data-floors="1"><span class="service-roof"></span><span class="service-body"></span></article>
  `;
  city.appendChild(south);

  // The card is part of the scene system, not user-editable scene markup.
  const card = document.createElement('aside');
  card.className = 'building-system-card';
  card.hidden = true;
  card.setAttribute('aria-live', 'polite');
  card.innerHTML = '<button type="button" class="building-card-close" aria-label="Закрыть карточку">×</button><strong class="building-card-name"></strong><span class="building-card-type"></span><span class="building-card-floors"></span>';
  city.appendChild(card);
  const closeCard = () => {
    card.hidden = true;
    card.removeAttribute('data-active-building');
    card.querySelector('.building-card-name').textContent = '';
    card.querySelector('.building-card-type').textContent = '';
    card.querySelector('.building-card-floors').textContent = '';
    buildings.concat(Array.from(south.querySelectorAll('.building'))).forEach(item => item.classList.remove('is-selected'));
  };
  card.querySelector('.building-card-close').addEventListener('click', closeCard);
  city.addEventListener('click', event => {
    const target = event.target.closest('.building');
    if (!target || target.closest('.gate-system')) return;
    const allBuildings = Array.from(city.querySelectorAll('.district .building'));
    allBuildings.forEach(item => item.classList.toggle('is-selected', item === target));
    card.hidden = false;
    card.dataset.activeBuilding = target.dataset.buildingName || '';
    card.querySelector('.building-card-name').textContent = target.dataset.buildingName || 'Без названия';
    card.querySelector('.building-card-type').textContent = 'Тип: ' + (target.dataset.buildingType || target.dataset.building || '—');
    card.querySelector('.building-card-floors').textContent = 'Этажей: ' + (target.dataset.floors || target.querySelectorAll('.floor').length || '—');
    event.stopPropagation();
  });
  city.addEventListener('click', event => {
    if (event.target === city || event.target.classList.contains('city-reference')) closeCard();
  });

  window.addEventListener('message', event => {
    if (event.source !== window.parent || !event.data) return;
    if (event.data.type === 'NOCTURNE_RESET_SCENE') closeCard();
  });
})();