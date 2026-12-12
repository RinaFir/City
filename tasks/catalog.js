// Собирает тематические файлы заданий в порядок, используемый меню игры.
(() => {
  const css = window.NOCTURNE_TASK_MODULES;
  const js = window.NOCTURNE_JS_TASK_MODULES;
  window.NOCTURNE_TOPICS = {
    frame: css.frame,
    outline: css.outline,
    selectors: css.selectors,
    pseudoClasses: css.pseudoClasses,
    pseudoElements: css.pseudoElements,
    colors: css.colors,
    spacing: css.spacing,
    effects: css.effects,
    javascript: {
      title: 'JavaScript · городские системы',
      tasks: [...js.events.tasks, ...js.domSelection.tasks, ...js.festivalPatrol.tasks]
    }
  };
})();
