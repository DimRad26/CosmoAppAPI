import {format} from "date-fns";

export function formatDateService(date : Date) : string {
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