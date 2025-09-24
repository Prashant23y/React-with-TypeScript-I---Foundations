export enum Rating {
    Terrible = 1,
    Poor,
    Fair,
    Good,
    Excellent,
}

export interface Ratings {
    food: Rating;
    service: Rating;
    ambience: Rating;
    value: Rating;
}

export interface Feedback {
    id: string;
    name: string;
    email: string;
    phone?: string;
    date: string; // ISO string
    ratings: Ratings;
    comments?: string;
    resolved?: boolean; // for grievance tracking
}
