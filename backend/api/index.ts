import { app } from "../src/app.js";

// Entrypoint para Vercel (Fluid compute): la app Express completa se expone
// como función. El listen de src/index.ts no corre en serverless.
export default app;
