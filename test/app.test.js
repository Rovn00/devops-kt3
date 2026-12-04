const app = require('../src/app');

function request(path) {
  const response = { writeHead: jest.fn(), end: jest.fn() };
  app({ method: 'GET', url: path }, response);
  return response;
}

test('GET / returns the application name', () => {
  const response = request('/');

  expect(response.writeHead).toHaveBeenCalledWith(200, {
    'content-type': 'text/plain; charset=utf-8',
  });
  expect(response.end).toHaveBeenCalledWith('Broken expectation');
});

test('GET /health returns a JSON status', () => {
  const response = request('/health');

  expect(response.writeHead).toHaveBeenCalledWith(200, {
    'content-type': 'application/json; charset=utf-8',
  });
  expect(JSON.parse(response.end.mock.calls[0][0])).toEqual({ status: 'ok' });
});
