import concurrently from 'concurrently';

concurrently(
   [
      {
         command: 'npm run dev',
         cwd: 'packages/client',
         name: 'client',
         prefixColor: 'blue',
      },
      {
         command: 'npm run dev',
         cwd: 'packages/server',
         name: 'server',
         prefixColor: 'green',
      },
   ],
   { killOthers: ['failure', 'success'] }
);
