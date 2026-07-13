import express from "express";
import {
    getTodayImageController,
    getImageByDateController,
    getImageByIntervalController,
    getRandomImagesController
} from "../Controllers/apodController";

export const router = express.Router();

router.get('/apod/today', getTodayImageController);
router.get('/apod/photos', getImageByDateController);
router.get('/apod/photos/interval', getImageByIntervalController);
router.get('/apod/photos/random', getRandomImagesController);