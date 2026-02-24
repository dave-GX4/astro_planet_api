import "reflect-metadata";
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import routerAuth from './src/feature/auth/infraestructure/router/router';
import routerUser from './src/feature/user/infraestructure/router/router';
import routerPlanet from "./src/feature/planet/infraestructure/router/router";
import routerMoon from "./src/feature/moom/infraestructure/router/router";

dotenv.config();

const app = express();
const PORT = process.env.SERVER_PORT || 3000;

app.use(cors());

app.use(express.json());
app.use('/api/v1/auth', routerAuth);
app.use('/api/v1/user', routerUser);
app.use('/api/v1/planet', routerPlanet);
app.use('/api/v1/moon', routerMoon);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});