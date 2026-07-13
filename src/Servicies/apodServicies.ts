import {format} from "date-fns";

function formatDateService(date : Date) : string {
    const DATE_FORMAT: string = 'yyyy-MM-dd';

    return format(date, DATE_FORMAT);
}

export function getImageByDateService(images : any, date : Date) : any {
    for (let index = 0; index < images.length; index++) {
        const current_image = images[index];
        if (current_image.date === formatDateService(date))
            return current_image;
    }

    return undefined;
}

function pageSystemService(list: any[], page: number) : any[] {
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

export function getImagesByIntervalService(images : any, start_date : Date, end_date: Date, page: number) : any {
    if (start_date > end_date)
        [start_date, end_date] = [end_date, start_date];
    // const sortedImages = [...images].sort((a, b) => a.date.localeCompare(b.date));
    const sortedImages = [...images].sort((a, b) => (new Date(a).getTime() - new Date(b).getTime()));

    let start_index: number, end_index: number;

    if (start_date < new Date(sortedImages[0].date))
        start_index = 0;
    else
        start_index = sortedImages.findIndex((image: any) => image.date == formatDateService(start_date));

    if (end_date > new Date(sortedImages[sortedImages.length - 1].date))
        end_index = sortedImages.length - 1;
    else
        end_index = sortedImages.findIndex((image: any) => image.date == formatDateService(end_date));

    if (end_index === -1 || start_index === -1)
        return [];

    let selectedImages = [];
    for (let index = start_index; index <= end_index; index++)
        selectedImages.push(sortedImages[index]);

    return pageSystemService(selectedImages, page);
}

export function getRandomImagesService(images: any, count: number) : any[] {
    count = Math.min(Math.max(count, 1), images.length);
    const shuffledArray = [...images].sort(() => Math.random() - 0.5);
    return shuffledArray.slice(0, count);
}