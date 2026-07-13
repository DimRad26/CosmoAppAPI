import express from "express";
import {router} from "./Routers/apodRouter";

const app = express();
const port = 8000;

app.use(express.json());
app.use('/', router);

app.listen(port, () => {
    console.log(`Test backend is running on port ${port}`);
});