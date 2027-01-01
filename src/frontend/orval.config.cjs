/** @type {import('orval').Options} */
export default {
  api: {
    input: {
      target: '../backend/WebApi/swagger.json',
      override: {
        transformer: './orval-transformer.cjs',
      },
    },
    output: {
      clean: true,
      client: 'react-query',
      indexFiles: true,
      mock: {
        generators: [{ delay: 1000, type: 'msw', useExamples: true }],
      },
      mode: 'tags-split',
      override: {
        header: () => '//@ts-nocheck\n',
        mutator: {
          name: 'customInstance',
          path: './app/api/mutators/custom-instance.ts',
        },
      },
      formatter: 'prettier',
      schemas: './app/api/models',
      target: './app/api/endpoints/api.ts',
    },
  },
}
