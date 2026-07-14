import './style.css';
import { TaskController } from './controllers/TaskController.js';
import { TASK_FILTERS, TASK_FILTER_STRATEGIES } from './constants/filters.js';
import { TaskService } from './services/TaskService.js';
import { TaskStorage } from './services/TaskStorage.js';
import { TaskRenderer } from './ui/TaskRenderer.js';
import { getDomElements } from './ui/DomElements.js';
import { validateTaskText } from './validators/TaskValidator.js';

const taskStorage = new TaskStorage('tasks');
const taskService = new TaskService({
  storage: taskStorage,
  filterStrategies: TASK_FILTER_STRATEGIES,
  validateTaskText,
});

const taskRenderer = new TaskRenderer(getDomElements());
const taskController = new TaskController({
  taskService,
  taskRenderer,
  defaultFilter: TASK_FILTERS.ALL,
});

taskController.init();
