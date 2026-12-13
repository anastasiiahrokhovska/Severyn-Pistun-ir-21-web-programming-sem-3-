// REST API without frameworks: only the built-in "http" module
const http = require('node:http');
const repository = require('./repository');

const PORT = process.env.PORT || 8080;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function send(response, status, payload) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS });
  response.end(payload === undefined ? '' : JSON.stringify(payload));
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let raw = '';
    request.on('data', (chunk) => { raw += chunk; });
    request.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (error) {
        reject(new Error('Body is not valid JSON'));
      }
    });
  });
}

function validate(body) {
  const problems = [];
  if (typeof body.name !== 'string' || body.name.trim().length < 4) {
    problems.push('name: at least 4 characters');
  }
  if (!Number.isInteger(body.passengers) || body.passengers < 1) {
    problems.push('passengers: positive whole number');
  }
  if (!Number.isInteger(body.fuelCapacity) || body.fuelCapacity < 100) {
    problems.push('fuelCapacity: whole number, 100 L or more');
  }
  return problems;
}

// maker, type, price and about are used by the React shop; the simple CRUD pages do not send them
const pickFields = ({ name, passengers, fuelCapacity, maker, type, price, about }) => ({
  name: name.trim(),
  passengers,
  fuelCapacity,
  ...(maker && { maker }),
  ...(type && { type }),
  ...(price && { price }),
  ...(about && { about }),
});

const DEFAULTS = { maker: 'Unknown', type: 'Airliner', price: 10, about: '' };

// pause before every answer, so the spinner in the React shop can be seen
const DELAY = Number(process.env.DELAY ?? 700);
const pause = () => new Promise((resolve) => setTimeout(resolve, DELAY));

// GET /planes?type=Airliner&minPassengers=100&maxPrice=50
function applyFilters(planes, params) {
  const type = params.get('type');
  const minPassengers = Number(params.get('minPassengers')) || 0;
  const maxPrice = Number(params.get('maxPrice')) || Infinity;

  return planes.filter(
    (plane) => (!type || plane.type === type) && plane.passengers >= minPassengers && plane.price <= maxPrice
  );
}

async function handle(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const match = url.pathname.match(/^\/planes(?:\/(\d+))?\/?$/);
  const { method } = request;

  // preflight request of the browser (CORS)
  if (method === 'OPTIONS') return send(response, 204);
  if (!match) return send(response, 404, { error: 'Unknown route' });

  const id = match[1] ? Number(match[1]) : null;

  await pause();

  if (method === 'GET' && id === null) {
    return send(response, 200, applyFilters(await repository.readAll(), url.searchParams));
  }

  if (method === 'GET') {
    const plane = await repository.findById(id);
    return plane ? send(response, 200, plane) : send(response, 404, { error: `Plane ${id} does not exist` });
  }

  if (method === 'POST' && id === null) {
    const body = await readBody(request);
    const problems = validate(body);
    if (problems.length) return send(response, 400, { error: problems.join('; ') });
    return send(response, 201, await repository.insert({ ...DEFAULTS, ...pickFields(body) }));
  }

  if (method === 'PUT' && id !== null) {
    const body = await readBody(request);
    const problems = validate(body);
    if (problems.length) return send(response, 400, { error: problems.join('; ') });
    const plane = await repository.replace(id, pickFields(body));
    return plane ? send(response, 200, plane) : send(response, 404, { error: `Plane ${id} does not exist` });
  }

  if (method === 'DELETE' && id !== null) {
    const removed = await repository.remove(id);
    return removed ? send(response, 204) : send(response, 404, { error: `Plane ${id} does not exist` });
  }

  return send(response, 405, { error: `${method} is not allowed here` });
}

const server = http.createServer((request, response) => {
  handle(request, response).catch((error) => send(response, 400, { error: error.message }));
});

server.listen(PORT, () => {
  console.log(`Planes API: http://localhost:${PORT}/planes`);
});
