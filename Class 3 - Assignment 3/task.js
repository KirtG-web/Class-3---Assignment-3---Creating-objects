// task.js
class Task {
  constructor(title, description, color, date, status, budget) {
    this.id = Date.now(); // unique ID
    this.title = title;
    this.description = description;
    this.color = color;
    this.date = date;
    this.status = status;
    this.budget = budget;
  }
}


