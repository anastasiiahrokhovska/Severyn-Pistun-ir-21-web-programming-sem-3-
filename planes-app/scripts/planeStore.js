'use strict';

// Temporary storage for lab 4: planes live in localStorage of the browser
const planeStore = {
  key: 'planes-registry',

  readAll() {
    const raw = localStorage.getItem(this.key);
    if (raw === null) {
      this.writeAll(PLANES);
      return PLANES.slice();
    }
    return JSON.parse(raw);
  },

  writeAll(planes) {
    localStorage.setItem(this.key, JSON.stringify(planes));
  },

  find(id) {
    return this.readAll().find((plane) => plane.id === id) || null;
  },

  create(fields) {
    const planes = this.readAll();
    const id = planes.length ? Math.max(...planes.map((plane) => plane.id)) + 1 : 1;
    planes.push({ id, ...fields });
    this.writeAll(planes);
  },

  update(id, fields) {
    const planes = this.readAll().map((plane) => (plane.id === id ? { id, ...fields } : plane));
    this.writeAll(planes);
  },
};
