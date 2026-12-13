// Data layer: reads and writes planes.json
const fs = require('node:fs/promises');
const path = require('node:path');

const FILE = path.join(__dirname, 'planes.json');

async function readAll() {
  return JSON.parse(await fs.readFile(FILE, 'utf8'));
}

async function writeAll(planes) {
  await fs.writeFile(FILE, `${JSON.stringify(planes, null, 2)}\n`);
}

async function findById(id) {
  const planes = await readAll();
  return planes.find((plane) => plane.id === id) || null;
}

async function insert(fields) {
  const planes = await readAll();
  const plane = { id: Math.max(0, ...planes.map((item) => item.id)) + 1, ...fields };
  await writeAll([...planes, plane]);
  return plane;
}

async function replace(id, fields) {
  const planes = await readAll();
  const index = planes.findIndex((plane) => plane.id === id);
  if (index === -1) return null;
  planes[index] = { ...planes[index], ...fields, id };
  await writeAll(planes);
  return planes[index];
}

async function remove(id) {
  const planes = await readAll();
  const rest = planes.filter((plane) => plane.id !== id);
  if (rest.length === planes.length) return false;
  await writeAll(rest);
  return true;
}

module.exports = { readAll, findById, insert, replace, remove };
