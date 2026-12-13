'use strict';

const tableBody = document.querySelector('#planes-body');
const note = document.querySelector('#planes-note');
const searchField = document.querySelector('#search-field');
const searchReset = document.querySelector('#search-reset');
const sortField = document.querySelector('#sort-field');
const totalButton = document.querySelector('#total-button');
const totalOutput = document.querySelector('#total-output');

// current state of the page; the planes are loaded from the REST API (scripts/planeApi.js)
const state = {
  planes: [],
  query: '',
  sort: 'none',
};

// comparators for Array.prototype.sort()
const comparators = {
  'fuel-asc': (a, b) => a.fuelCapacity - b.fuelCapacity,
  'fuel-desc': (a, b) => b.fuelCapacity - a.fuelCapacity,
  'passengers-desc': (a, b) => b.passengers - a.passengers,
};

function selectPlanes() {
  const query = state.query.toLowerCase();
  const result = state.planes.filter((plane) => plane.name.toLowerCase().includes(query));
  const comparator = comparators[state.sort];
  return comparator ? result.slice().sort(comparator) : result;
}

function createRow(plane, index) {
  return `
    <tr>
      <td>${index + 1}</td>
      <td>${plane.name}</td>
      <td>${plane.passengers}</td>
      <td>${plane.fuelCapacity}</td>
      <td>
        <div class="planes__actions">
          <a class="action action--plain" href="edit.html?id=${plane.id}">Edit</a>
          <button class="action action--danger" type="button" data-remove="${plane.id}">Delete</button>
        </div>
      </td>
    </tr>`;
}

function draw() {
  const planes = selectPlanes();
  tableBody.innerHTML = planes.map(createRow).join('');
  note.textContent = planes.length ? `Shown planes: ${planes.length}` : 'Nothing found for this name';
  totalOutput.textContent = '—';
}

function countPassengers() {
  const total = selectPlanes().reduce((sum, plane) => sum + plane.passengers, 0);
  totalOutput.textContent = total;
}

searchField.addEventListener('input', () => {
  state.query = searchField.value.trim();
  draw();
});

searchReset.addEventListener('click', () => {
  searchField.value = '';
  state.query = '';
  draw();
});

sortField.addEventListener('change', () => {
  state.sort = sortField.value;
  draw();
});

totalButton.addEventListener('click', countPassengers);

// READ: GET /planes
async function load() {
  try {
    state.planes = await planeApi.list();
    draw();
  } catch (error) {
    note.textContent = error.message;
  }
}

// DELETE: DELETE /planes/:id (event delegation - one listener for the whole table)
tableBody.addEventListener('click', async (event) => {
  const id = event.target.dataset.remove;
  if (!id) return;

  event.target.disabled = true;
  try {
    await planeApi.remove(id);
    await load();
  } catch (error) {
    note.textContent = error.message;
  }
});

load();
