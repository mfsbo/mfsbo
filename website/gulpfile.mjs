// Gulp finds this JavaScript entry point and Node loads the TypeScript tasks.
export { hello, hello as default } from './gulp/tasks/hello.ts';
export { testAlias } from './gulp/tasks/testAlias.ts';
export { generateMetadata } from './gulp/tasks/generateMetadata.ts';
