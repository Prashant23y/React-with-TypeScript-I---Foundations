export enum Rating {
    Poor = 1,
    Average,
    Good,
    Excellent,
}

export interface Feedback {
    id: string;
    name: string;
    email: string;
    message: string;
    cleanliness: Rating;
    foodQuality: Rating;
    service: Rating;
    date: string;
}
