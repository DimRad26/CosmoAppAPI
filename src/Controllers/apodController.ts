import * as fs from "node:fs";

export function getTodayImageController(req, res) : void {
    const data = fs.readFileSync('./APOD_responses/today.json', 'utf8');

    res.send(JSON.parse(data))
}

export function getImageByDateController(req, res) : void {
    const {date} = req.query;
    const data = fs.readFileSync('./APOD_responses/01-01_04-26.json', 'utf8');
    const images = JSON.parse(data);
    try {
        let image: any = undefined;
        for (let index = 0; index < images.length; index++) {
            const current_image = images[index];
            if (current_image.date === date) image = current_image;
        }
        if (!image) return res.status(404).send('No image found. Make sure image format is YYYY-MM-DD');
        res.send(image);
    }
    catch (error) {
        res.status(404).send({error: error});
    }
}