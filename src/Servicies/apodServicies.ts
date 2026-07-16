import fs from "node:fs";

export interface Image {
    //copyright: string,
    date: Date,
    explanation: string,
    //hdurl: string,
    //media_type: string,
    //service_version: string,
    title: string,
    url: string
}

export function getImageFromJSON(file: string): Image {
    const PATH_ORIGIN = "./APOD_responses/";
    const data: string = fs.readFileSync(PATH_ORIGIN + file, 'utf8');
    const parsedJSON = JSON.parse(data);
    return <Image>{
        date: new Date(parsedJSON.date),
        explanation: parsedJSON.explanation,
        title: parsedJSON.title,
        url: parsedJSON.url
    }
}

export function getImagesFromJSON(file: string): Image[] {
    const PATH_ORIGIN = "./APOD_responses/";
    const data: string = fs.readFileSync(PATH_ORIGIN + file, 'utf8');
    const parsedJSON = JSON.parse(data);
    return parsedJSON.map(image => {return <Image> {
        date: new Date(image.date),
        explanation: image.explanation,
        title: image.title,
        url: image.url
    }});
}

export function getImageByDateService(images : Image[], date : Date) : Image {
    const index: number = images.findIndex(image => image.date.getTime() === date.getTime());
    return (index != -1) ? images[index] : undefined;
}

function pageSystemService(list: Image[], page: number) : Image[] {
    const PAGE_SIZE = 5;
    const numberOfPages = Math.ceil(list.length / PAGE_SIZE);

    if (page < 1 || page > numberOfPages) {
        throw new Error('Page Number out of range');
    }

    let start_index: number, end_index: number;
    start_index = (page - 1) * PAGE_SIZE;
    end_index = (page == numberOfPages) ? list.length : page * PAGE_SIZE;

    return list.slice(start_index, end_index);
}

export function getImagesByIntervalService(images : Image[], start_date : Date, end_date: Date, page: number) : Image[] {
    if (start_date > end_date)
        [start_date, end_date] = [end_date, start_date];
    const sortedImages: Image[] = [...images].sort((a, b) => (a.date.getTime() - b.date.getTime()));

    let start_index: number, end_index: number;

    if (start_date < sortedImages[0].date)
        start_index = 0;
    else
        start_index = sortedImages.findIndex((image: Image) => image.date.getTime() === start_date.getTime());

    if (end_date > sortedImages[sortedImages.length - 1].date)
        end_index = sortedImages.length - 1;
    else
        end_index = sortedImages.findIndex((image: Image) => image.date.getTime() === end_date.getTime());

    if (end_index === -1 || start_index === -1)
        return [];

    let selectedImages: Image[] = [];
    for (let index = start_index; index <= end_index; index++)
        selectedImages.push(sortedImages[index]);

    return pageSystemService(selectedImages, page);
}

export function getRandomImagesService(images: Image[], count: number) : Image[] {
    count = Math.min(Math.max(count, 1), images.length);
    const shuffledArray: Image[] = [...images].sort(() => Math.random() - 0.5);
    return shuffledArray.slice(0, count);
}