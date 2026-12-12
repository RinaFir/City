(() => {
  const city = document.querySelector('.city');
  let controller = null;
  let source = '';
  let registered = [];
  let cleanups = [];

  // Сохраняем исходное DOM-дерево после сборки сцены. При остановке
  // пользовательского JS возвращаем атрибуты, текст и исходные узлы,
  // не пересоздавая их: системные обработчики сцены остаются на месте.
  function captureNode(node) {
    const snapshot = {
      node,
      value: node.nodeType === Node.TEXT_NODE || node.nodeType === Node.COMMENT_NODE ? node.nodeValue : null,
      attributes: node.nodeType === Node.ELEMENT_NODE
        ? Array.from(node.attributes, attr => [attr.name, attr.value])
        : null,
      children: Array.from(node.childNodes, captureNode)
    };
    if (node instanceof HTMLInputElement) {
      snapshot.formState = {value:node.value,checked:node.checked,indeterminate:node.indeterminate};
    } else if (node instanceof HTMLTextAreaElement) {
      snapshot.formState = {value:node.value};
    } else if (node instanceof HTMLSelectElement) {
      snapshot.formState = {selectedIndex:node.selectedIndex};
    } else if (node instanceof HTMLOptionElement) {
      snapshot.formState = {selected:node.selected};
    }
    return snapshot;
  }

  function restoreNode(snapshot) {
    const node = snapshot.node;
    if (snapshot.attributes) {
      const keep = new Set(snapshot.attributes.map(([name]) => name));
      Array.from(node.attributes).forEach(attr => {
        if (!keep.has(attr.name)) node.removeAttribute(attr.name);
      });
      snapshot.attributes.forEach(([name,value]) => node.setAttribute(name,value));
    } else if (snapshot.value !== null) {
      node.nodeValue = snapshot.value;
    }

    const originalChildren = snapshot.children.map(child => child.node);
    Array.from(node.childNodes).forEach(child => {
      if (!originalChildren.includes(child)) node.removeChild(child);
    });
    snapshot.children.forEach(child => {
      restoreNode(child);
      node.appendChild(child.node);
    });

    if (snapshot.formState) {
      if (node instanceof HTMLInputElement) {
        node.value = snapshot.formState.value;
        node.checked = snapshot.formState.checked;
        node.indeterminate = snapshot.formState.indeterminate;
      } else if (node instanceof HTMLTextAreaElement) {
        node.value = snapshot.formState.value;
      } else if (node instanceof HTMLSelectElement) {
        node.selectedIndex = snapshot.formState.selectedIndex;
      } else if (node instanceof HTMLOptionElement) {
        node.selected = snapshot.formState.selected;
      }
    }
  }

  const initialCityState = city ? captureNode(city) : null;

  function stop() {
    if (controller) controller.abort();
    cleanups.forEach(fn => { try { fn(); } catch (_) {} });
    cleanups = [];
    controller = null;
    registered = [];
    if (initialCityState) restoreNode(initialCityState);
  }

  function run(code) {
    stop();
    source = typeof code === 'string' ? code : '';
    if (!source.trim()) return {ok:true};
    controller = new AbortController();
    const signal = controller.signal;
    const nativeAdd = EventTarget.prototype.addEventListener;
    const nativeClosest = Element.prototype.closest;
    const nativeSetTimeout = window.setTimeout;
    const nativeSetInterval = window.setInterval;
    const nativeRAF = window.requestAnimationFrame;
    const timeouts = new Set(), intervals = new Set(), frames = new Set();
    window.__nocturneClosestCalls = 0;

    EventTarget.prototype.addEventListener = function(type, listener, options) {
      if (!signal.aborted) {
        registered.push({target:this,type});
        const normalized = typeof options === 'boolean' ? {capture:options,signal} : {...(options || {}),signal};
        return nativeAdd.call(this,type,listener,normalized);
      }
      return nativeAdd.call(this,type,listener,options);
    };
    Element.prototype.closest = function(selector) {
      window.__nocturneClosestCalls++;
      return nativeClosest.call(this,selector);
    };
    window.setTimeout = function(fn, delay, ...args) {
      const id = nativeSetTimeout(() => {timeouts.delete(id);fn(...args);}, delay);
      timeouts.add(id); return id;
    };
    window.setInterval = function(fn, delay, ...args) {
      const id = nativeSetInterval(fn,delay,...args); intervals.add(id); return id;
    };
    window.requestAnimationFrame = function(fn) {
      const id = nativeRAF(time => {frames.delete(id);fn(time);}); frames.add(id); return id;
    };
    cleanups.push(() => {
      EventTarget.prototype.addEventListener = nativeAdd;
      Element.prototype.closest = nativeClosest;
      window.setTimeout = nativeSetTimeout;
      window.setInterval = nativeSetInterval;
      window.requestAnimationFrame = nativeRAF;
      timeouts.forEach(id => window.clearTimeout(id));
      intervals.forEach(id => window.clearInterval(id));
      frames.forEach(id => window.cancelAnimationFrame(id));
    });
    try {
      new Function('city','signal', '"use strict";\n' + source)(city,signal);
      return {ok:true};
    } catch (error) {
      stop();
      window.parent.postMessage({type:'NOCTURNE_JS_ERROR',message:String(error.message || error)},'*');
      return {ok:false,error};
    }
  }

  function click(target) {
    target.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}));
  }
  function cleanDispatcherTargets() {
    city.querySelectorAll('.is-dispatched').forEach(node => node.classList.remove('is-dispatched'));
  }
  function checkDispatcher() {
    const quarter = city.querySelector('.district-south');
    const power = quarter?.querySelector('[data-emergency="true"][data-emergency-type="power"]');
    const water = quarter?.querySelector('[data-emergency="true"][data-emergency-type="water"]');
    const decor = quarter?.querySelector('[data-kind="decoration"]');
    const outside = city.querySelector('.district:not(.district-south) .building');
    if (!quarter || !power || !water || !decor || !outside || !source.trim()) return {found:false,passed:false,reason:'target'};
    const first = run(source);
    if (!first.ok) return {found:true,passed:false,reason:'script'};
    cleanDispatcherTargets(); click(power.querySelector('.service-body') || power);
    const powerWorked = power.classList.contains('is-dispatched');
    click(water); click(decor); click(outside);
    const filtersWorked = !water.classList.contains('is-dispatched') && !decor.classList.contains('is-dispatched') && !outside.classList.contains('is-dispatched');
    const oneDelegatedHandler = registered.filter(item => item.type === 'click' && item.target === quarter).length === 1;
    const usedClosest = window.__nocturneClosestCalls > 0;
    run(source);
    cleanDispatcherTargets(); click(power);
    const repeatWorked = power.classList.contains('is-dispatched') &&
      registered.filter(item => item.type === 'click' && item.target === quarter).length === 1;
    stop(); cleanDispatcherTargets(); click(power.querySelector('.service-body') || power);
    const cleanupWorked = !power.classList.contains('is-dispatched');
    run(source);
    const passed = powerWorked && filtersWorked && oneDelegatedHandler && usedClosest && repeatWorked && cleanupWorked;
    return {found:true,passed,reason:passed?'':'behavior'};
  }
  function resetCard() {
    const card = city.querySelector('.building-system-card');
    if (card) {
      card.hidden = true;
      card.removeAttribute('data-active-building');
      card.querySelector('.building-card-name').textContent = '';
      card.querySelector('.building-card-type').textContent = '';
      card.querySelector('.building-card-floors').textContent = '';
    }
    city.querySelectorAll('.is-selected').forEach(node => node.classList.remove('is-selected'));
  }
  function checkBuildingCard() {
    const card = city.querySelector('.building-system-card');
    const buildings = Array.from(city.querySelectorAll('.district .building'));
    const first = buildings[0], second = buildings[1];
    if (!card || !first || !second || !source.trim()) return {found:false,passed:false,reason:'target'};
    const initial = run(source);
    if (!initial.ok) return {found:true,passed:false,reason:'script'};
    resetCard(); click(first.querySelector('.window') || first);
    const firstOK = !card.hidden &&
      card.querySelector('.building-card-name').textContent === first.dataset.buildingName &&
      card.querySelector('.building-card-type').textContent.includes(first.dataset.buildingType) &&
      card.querySelector('.building-card-floors').textContent.includes(first.dataset.floors) &&
      first.classList.contains('is-selected');
    click(second.querySelector('.window') || second);
    const onlyOne = second.classList.contains('is-selected') && !first.classList.contains('is-selected');
    const secondOK = card.querySelector('.building-card-name').textContent === second.dataset.buildingName &&
      card.querySelector('.building-card-type').textContent.includes(second.dataset.buildingType) &&
      card.querySelector('.building-card-floors').textContent.includes(second.dataset.floors);
    click(card.querySelector('.building-card-name'));
    const panelStayedOpen = !card.hidden && second.classList.contains('is-selected');
    const closeButton = card.querySelector('.building-card-close');
    if (closeButton) click(closeButton);
    const buttonClosed = !!closeButton && card.hidden && !city.querySelector('.is-selected') &&
      !card.querySelector('.building-card-name').textContent &&
      !card.querySelector('.building-card-type').textContent &&
      !card.querySelector('.building-card-floors').textContent;
    click(first.querySelector('.window') || first);
    click(city);
    const closed = card.hidden && !city.querySelector('.is-selected') &&
      !card.querySelector('.building-card-name').textContent &&
      !card.querySelector('.building-card-type').textContent &&
      !card.querySelector('.building-card-floors').textContent;
    const delegated = registered.filter(item => item.type === 'click' && item.target === city).length === 1;
    run(source); resetCard(); click(first.querySelector('.window') || first);
    const repeat = !card.hidden && registered.filter(item => item.type === 'click' && item.target === city).length === 1;
    stop(); resetCard(); click(first.querySelector('.window') || first);
    const cleanup = card.hidden && !first.classList.contains('is-selected');
    run(source);
    const passed = firstOK && onlyOne && secondOK && buttonClosed && panelStayedOpen && closed && delegated && repeat && cleanup;
    return {found:true,passed,reason:passed?'':'behavior'};
  }


  function checkFestival() {
    const plaza=city.querySelector('.festival-plaza'), button=city.querySelector('.festival-toggle');
    const lights=Array.from(city.querySelectorAll('.festival-light'));
    if(!plaza||!button||lights.length<4||!source.trim()) return {found:false,passed:false,reason:'target'};
    const first=run(source); if(!first.ok) return {found:true,passed:false,reason:'script'};
    click(button);
    const on=plaza.classList.contains('is-live')&&lights.every((node,index)=>node.classList.contains('is-on')===(index%2===0));
    const eventHandlers=registered.filter(item=>item.target===city&&item.type==='festival:change').length===1;
    const clickHandlers=registered.filter(item=>item.target===button&&item.type==='click').length===1;
    click(button);
    const off=!plaza.classList.contains('is-live')&&lights.every(node=>!node.classList.contains('is-on'));
    run(source);click(button);
    const repeat=plaza.classList.contains('is-live')&&registered.filter(item=>item.target===city&&item.type==='festival:change').length===1&&registered.filter(item=>item.target===button&&item.type==='click').length===1;
    stop();
    const cleanup=!plaza.classList.contains('is-live')&&lights.every(node=>!node.classList.contains('is-on'));
    run(source);
    const passed=on&&off&&eventHandlers&&clickHandlers&&repeat&&cleanup;
    return {found:true,passed,reason:passed?'':'behavior'};
  }
  function checkPatrol() {
    const zone=city.querySelector('.riverside-district'),unit=zone?.querySelector('.patrol-unit');
    const stops=Array.from(zone?.querySelectorAll('.patrol-stop')||[]);
    if(!zone||!unit||stops.length!==3||!source.trim()) return {found:false,passed:false,reason:'target'};
    stop();
    const originalRAF=window.requestAnimationFrame,originalCancel=window.cancelAnimationFrame,queue=[];
    window.requestAnimationFrame=callback=>{queue.push(callback);return queue.length;};
    window.cancelAnimationFrame=()=>{};
    const first=run(source);
    if(!first.ok){window.requestAnimationFrame=originalRAF;window.cancelAnimationFrame=originalCancel;return {found:true,passed:false,reason:'script'};}
    let time=0,steps=0;
    while(queue.length&&steps<12){const callback=queue.shift();callback(time);time+=600;steps++;}
    const moved=unit.style.left===stops[2].dataset.x+'%'&&unit.style.top===stops[2].dataset.y+'%';
    const visited=stops.every(node=>node.classList.contains('is-visited'));
    const arrived=unit.classList.contains('is-arrived'),finished=queue.length===0&&steps<=6;
    stop();
    window.requestAnimationFrame=originalRAF;window.cancelAnimationFrame=originalCancel;
    const cleanup=!unit.classList.contains('is-arrived')&&stops.every(node=>!node.classList.contains('is-visited'))&&!unit.style.left&&!unit.style.top;
    run(source);
    const passed=moved&&visited&&arrived&&finished&&cleanup;
    return {found:true,passed,reason:passed?'':'behavior'};
  }

  window.__nocturneJS = {
    run, stop,
    check(kind) {
      if (kind === 'dispatcher') return checkDispatcher();
      if (kind === 'building-card') return checkBuildingCard();
      if (kind === 'festival') return checkFestival();
      if (kind === 'patrol') return checkPatrol();
      return {found:false,passed:false,reason:'target'};
    }
  };
  window.addEventListener('message', event => {
    if (event.source !== window.parent || !event.data) return;
    if (event.data.type === 'NOCTURNE_RUN_JS') run(event.data.code);
    if (event.data.type === 'NOCTURNE_STOP_JS' || event.data.type === 'NOCTURNE_RESET_SCENE') stop();
  });
})();