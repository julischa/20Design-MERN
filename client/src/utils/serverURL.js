const serverURL =
  import.meta.env.PROD
    ? "https://20-design-mern.vercel.app"
    : "http://localhost:5002";

export { serverURL };
