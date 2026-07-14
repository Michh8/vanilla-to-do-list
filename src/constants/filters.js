export const TASK_FILTERS = Object.freeze({
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
});

export const TASK_FILTER_STRATEGIES = Object.freeze({
  [TASK_FILTERS.ALL]: () => true,
  [TASK_FILTERS.ACTIVE]: (task) => !task.completed,
  [TASK_FILTERS.COMPLETED]: (task) => task.completed,
});
