'use strict';

const planeForm = document.querySelector('#plane-form');
const editedId = Number(new URLSearchParams(location.search).get('id')) || null;

// text for every kind of mistake that HTML attributes can detect
const problems = {
  valueMissing: (field) => `"${field.dataset.title}" cannot be empty`,
  tooShort: (field) => `"${field.dataset.title}" is too short (minimum ${field.minLength} characters)`,
  patternMismatch: (field) => `"${field.dataset.title}" must start with a capital letter and contain only letters, digits, dots, spaces and hyphens`,
  rangeUnderflow: (field) => `"${field.dataset.title}" cannot be less than ${field.min}`,
  rangeOverflow: (field) => `"${field.dataset.title}" cannot be more than ${field.max}`,
  stepMismatch: (field) => `"${field.dataset.title}" must be a multiple of ${field.step}`,
  badInput: (field) => `"${field.dataset.title}" must be a number`,
};

function describeProblem(field) {
  const kind = Object.keys(problems).find((name) => field.validity[name]);
  return kind ? problems[kind](field) : `"${field.dataset.title}" is filled incorrectly`;
}

function collectErrors() {
  const errors = [];
  for (const field of planeForm.querySelectorAll('.field')) {
    const isBroken = !field.checkValidity();
    field.classList.toggle('field--broken', isBroken);
    if (isBroken) {
      errors.push(describeProblem(field));
    }
  }
  return errors;
}

function readFields() {
  const data = new FormData(planeForm);
  return {
    name: data.get('name').trim(),
    passengers: Number(data.get('passengers')),
    fuelCapacity: Number(data.get('fuelCapacity')),
  };
}

async function prefill() {
  const plane = planeStore.find(editedId);
  if (!plane) {
    await showNotice('error', 'Plane not found', ['Open the list and press "Edit" next to a plane']);
    location.href = 'index.html';
    return;
  }
  planeForm.elements.name.value = plane.name;
  planeForm.elements.passengers.value = plane.passengers;
  planeForm.elements.fuelCapacity.value = plane.fuelCapacity;
}

planeForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const errors = collectErrors();
  if (errors.length > 0) {
    showNotice('error', 'The form has mistakes', errors);
    return;
  }

  const fields = readFields();
  if (editedId) {
    planeStore.update(editedId, fields);
  } else {
    planeStore.create(fields);
  }

  await showNotice('success', editedId ? 'Plane updated' : 'Plane added', [
    `${fields.name}: ${fields.passengers} passengers, fuel tank ${fields.fuelCapacity} L`,
  ]);
  location.href = 'index.html';
});

if (planeForm.dataset.page === 'edit') {
  prefill();
}
