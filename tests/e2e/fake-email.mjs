/** Stands in for the email service during tests, so nothing is ever sent. GET returns what was received. */
import { createServer } from 'node:http';

const received = [];

createServer(async (request, response) => {
  response.setHeader('Content-Type', 'application/json');
  if (request.method === 'GET') return response.end(JSON.stringify(received));
  let body = '';
  for await (const part of request) body += part;
  const email = JSON.parse(body);
  if (email.reply_to === 'refused@example.com') response.statusCode = 500;
  else received.push(email);
  response.end('{}');
}).listen(3101);
