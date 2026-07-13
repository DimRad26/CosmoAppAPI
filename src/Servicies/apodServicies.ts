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

export function getImageByIntervalService(images : any, start_date : Date, end_date: Date) : any {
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

    return selectedImages;
}