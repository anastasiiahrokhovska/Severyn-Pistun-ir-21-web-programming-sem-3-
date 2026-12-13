import axios from 'axios';

// The only file that knows the address of the backend and talks to it
const http = axios.create({
  baseURL: process.env.REACT_APP_API || 'http://localhost:8080',
  timeout: 8000,
});

// names of the filters on the page -> names of the URL parameters of the API
const toQuery = ({ type, passengers, price }) => {
  const query = {};
  if (type) query.type = type;
  if (passengers) query.minPassengers = passengers;
  if (price) query.maxPrice = price;
  return query;
};

const planeService = {
  // GET /planes?type=...&minPassengers=...&maxPrice=...
  async findAll(filters = {}) {
    const { data } = await http.get('/planes', { params: toQuery(filters) });
    return data;
  },

  // GET /planes/:id
  async findOne(id) {
    const { data } = await http.get(`/planes/${id}`);
    return data;
  },
};

export default planeService;
