This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).


## Tech Stack
- Nextjs v14.2.3
- Reactjs v18
- Mongoose (Mongodb)
- Radix-ui
- clsx
- lucide-react
- tailwind

      
## Nextjs v14/15 application structure 
'public' and 'src/app' folders are created automatically.   
- all 'pages' in nextjs must be defined inside folder /src/app/
- all ACTIONS (API substitute) in nextjs defined inside folder /src/actions/
- all 'ui components' are defined inside folder /src/components/ 
- db connection is defined inside folder /src/dbConfig/
- all db model schema are defined inside folder /src/models/
- all utilities (tokens, mailers) are defined inside folder /src/helpers/


## Tested: 
http://192.168.0.102:3000/user-management (ok)

http://192.168.0.102:3000/theory/client-page-example (not ok)

http://192.168.0.102:3000/theory/server-page-example (not ok)


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
