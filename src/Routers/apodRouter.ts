import express from "express";
import {
    getTodayImageController,
    getImageByDateController,
    getImageByIntervalController
} from "../Controllers/apodController";

export const router = express.Router();

router.get('/apod/today', getTodayImageController);
router.get('/apod/photos', getImageByDateController);
router.get('/apod/photos/interval', getImageByIntervalController);