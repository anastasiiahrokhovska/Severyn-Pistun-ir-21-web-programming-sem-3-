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

const pickFields = ({ name, passengers, fuelCapacity }) => ({ name: name.trim(), passengers, fuelCapacity });

async function handle(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const match = url.pathname.match(/^\/planes(?:\/(\d+))?\/?$/);
  const { method } = request;

  // preflight request of the browser (CORS)
  if (method === 'OPTIONS') return send(response, 204);
  if (!match) return send(response, 404, { error: 'Unknown route' });

  const id = match[1] ? Number(match[1]) : null;

  if (method === 'GET' && id === null) {
    return send(response, 200, await repository.readAll());
  }

  if (method === 'GET') {
    const plane = await repository.findById(id);
    return plane ? send(response, 200, plane) : send(response, 404, { error: `Plane ${id} does not exist` });
  }

  if (method === 'POST' && id === null) {
    const body = await readBody(request);
    const problems = validate(body);
    if (problems.length) return send(response, 400, { error: problems.join('; ') });
    return send(response, 201, await repository.insert(pickFields(body)));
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
