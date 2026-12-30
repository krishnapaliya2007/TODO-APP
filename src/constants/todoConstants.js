export const STORAGE_KEY = "todo_app_tasks_v1";
export const THEME_STORAGE_KEY = "todo_app_theme_v1";

export const FILTERS = {
  ALL: "all",
  ACTIVE: "active",
  COMPLETED: "completed",
};

export const FILTER_OPTIONS = [
  { value: FILTERS.ALL, label: "All" },
  { value: FILTERS.ACTIVE, label: "Active" },
  { value: FILTERS.COMPLETED, label: "Completed" },
];

export const PRIORITIES = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
};

export const PRIORITY_OPTIONS = [
  { value: PRIORITIES.LOW, label: "Low" },
  { value: PRIORITIES.MEDIUM, label: "Medium" },
  { value: PRIORITIES.HIGH, label: "High" },
];

export const PRIORITY_RANK = {
  [PRIORITIES.HIGH]: 3,
  [PRIORITIES.MEDIUM]: 2,
  [PRIORITIES.LOW]: 1,
};

export const CATEGORIES = [
  "General",
  "Work",
  "Personal",
  "Shopping",
  "Health",
  "Learning",
];

export const DEFAULT_CATEGORY = "General";

export const MAX_TASK_LENGTH = 200;

export const SORT_OPTIONS = {
  CREATED_DESC: "created_desc",
  CREATED_ASC: "created_asc",
  PRIORITY_DESC: "priority_desc",
  DUE_DATE_ASC: "due_date_asc",
  ALPHA_ASC: "alpha_asc",
};

export const SORT_OPTION_LIST = [
  { value: SORT_OPTIONS.CREATED_DESC, label: "Newest first" },
  { value: SORT_OPTIONS.CREATED_ASC, label: "Oldest first" },
  { value: SORT_OPTIONS.PRIORITY_DESC, label: "Highest priority" },
  { value: SORT_OPTIONS.DUE_DATE_ASC, label: "Due date (soonest)" },
  { value: SORT_OPTIONS.ALPHA_ASC, label: "Alphabetical (A-Z)" },
];
