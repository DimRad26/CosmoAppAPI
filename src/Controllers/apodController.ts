import * as fs from "node:fs";
import {getImageByDateService, getImagesByIntervalService, getRandomImagesService} from "../Servicies/apodServicies";

export function getTodayImageController(req, res) : void {
    try {
        const data = fs.readFileSync('./APOD_responses/today.json', 'utf8');

        res.send(JSON.parse(data))
    }
    catch(err) {
        res.status(500).send({error: err.message});
    }
}

export function getImageByDateController(req, res) : void {
    try {
        const {date} = req.query;
        const data = fs.readFileSync('./APOD_responses/01-01_04-26.json', 'utf8');
        const images = JSON.parse(data);

        let image = getImageByDateService(images, new Date(date));
        if (!image) return res.status(404).send(`No image found (Might not be in our DataBase). Make sure image format is YYYY-MM-DD`);
        res.send(image);
    }
    catch (err) {
        res.status(500).send({error: err.message});
    }
}

export function getImageByIntervalController(req, res) : void {
    try {
        let {start_date, end_date} = req.query;
        if (!end_date) end_date = new Date().toDateString();
        let {page} = req.query;
        if (!page) page = 1;

        const data = fs.readFileSync('./APOD_responses/01-01_04-26.json', 'utf8');
        const images = JSON.parse(data);

        let selectedImages = getImagesByIntervalService(images, new Date(start_date), new Date(end_date), page);
        res.send(selectedImages);
    }
    catch (err) {
        res.status(500).send({error: err.message});
    }
}

export function getRandomImagesController(req, res) : void {
    try {
        let {count} = req.query;
        if (!count) count = 1;
        const data = fs.readFileSync('./APOD_responses/01-01_04-26.json', 'utf8');
        const images = JSON.parse(data);

        let selectedImages = getRandomImagesService(images, count);
        res.send(selectedImages);
    }
    catch (err) {
        res.status(500).send({error: err.message});
    }
}