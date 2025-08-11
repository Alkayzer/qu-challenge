import express from 'express';
import swaggerUi from 'swagger-ui-express';
const LimitingMiddleware = require('limiting-middleware');
import jokesRouter from './routes/jokes.routes';
import { openApiSpec } from './openapi';

const app = express();

app.use(express.json());
if (process.env.NODE_ENV === 'production') {
  app.use(new (LimitingMiddleware as any)().limitByIp());
}
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Swagger/OpenAPI
app.get('/openapi.json', (_req, res) => { res.json(openApiSpec); });
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

app.use('/jokes', jokesRouter);
app.get('/ping', (_req, res) => { res.send('pong'); });

export default app; 