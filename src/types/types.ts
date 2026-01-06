export interface Exercise {
    id: string;
    name: string;
    weight?: number;
    reps: number;
    is_personal_best: boolean;
}
export interface Workout {
    id: string;
    date: string;
    note?: string;
    exercises: Exercise[];
}