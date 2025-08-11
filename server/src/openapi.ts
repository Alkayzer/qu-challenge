export const openApiSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Official Joke API',
    version: '1.0.0',
    description: 'REST API for jokes with rating support',
  },
  servers: [{ url: '/' }],
  components: {
    schemas: {
      Joke: {
        type: 'object',
        properties: {
          id: { type: 'number' },
          type: { type: 'string' },
          setup: { type: 'string' },
          punchline: { type: 'string' },
          deleted: { type: 'boolean' },
        },
        required: ['id', 'setup', 'punchline'],
      },
      JokeInput: {
        type: 'object',
        properties: {
          type: { type: 'string' },
          setup: { type: 'string' },
          punchline: { type: 'string' },
        },
        required: ['setup', 'punchline'],
      },
      Rating: {
        type: 'object',
        properties: {
          rating: { type: 'number', minimum: 0, maximum: 5 },
        },
        required: ['rating'],
      },
    },
  },
  paths: {
    '/ping': {
      get: {
        summary: 'Liveness check',
        responses: {
          '200': { description: 'pong (text/plain)' },
        },
      },
    },
    '/jokes': {
      get: {
        summary: 'List jokes',
        responses: {
          '200': {
            description: 'Array of jokes',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/Joke' } },
              },
            },
          },
        },
      },
      post: {
        summary: 'Create joke',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/JokeInput' },
            },
          },
        },
        responses: { '201': { description: 'Created' } },
      },
    },
    '/jokes/deleted': {
      get: {
        summary: 'List deleted jokes',
        responses: { '200': { description: 'Array of jokes' } },
      },
    },
    '/jokes/random': {
      get: {
        summary: 'Get random joke',
        responses: {
          '200': {
            description: 'A joke',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/Joke' } } },
          },
        },
      },
    },
    '/jokes/{id}': {
      get: {
        summary: 'Get joke by id',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'number' } }],
        responses: { '200': { description: 'A joke' }, '404': { description: 'Not found' } },
      },
      patch: {
        summary: 'Update joke',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'number' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/JokeInput' } } },
        },
        responses: { '200': { description: 'Updated' }, '404': { description: 'Not found' } },
      },
      delete: {
        summary: 'Delete joke',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'number' } }],
        responses: { '204': { description: 'Deleted' }, '404': { description: 'Not found' } },
      },
    },
    '/jokes/{id}/restore': {
      post: {
        summary: 'Restore a deleted joke',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'number' } }],
        responses: { '200': { description: 'Restored' }, '404': { description: 'Not found' } },
      },
    },
    '/jokes/{id}/rating': {
      get: {
        summary: 'Get joke rating',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'number' } }],
        responses: {
          '200': {
            description: 'Rating',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/Rating' } } },
          },
        },
      },
      post: {
        summary: 'Set joke rating',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'number' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Rating' } } },
        },
        responses: { '200': { description: 'Saved' } },
      },
    },
  },
} as const; 