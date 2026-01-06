import type { Workout, Exercise } from '../types/types';

const BASE_URL = 'http://localhost:3000';

export const getWorkouts = async (): Promise<Workout[]> => {
    const res = await fetch(`${BASE_URL}/workouts`);
    if (!res.ok) throw new Error('Failed to fetch workouts');
    return res.json();
};
export const addWorkout = async (dto: { note?: string }) => {
    const res = await fetch(`${BASE_URL}/workouts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dto),
    });

    if (!res.ok) throw new Error('Failed to add workout');
    return res.json();
};

export const addExercise = async (exercise: {
    name: string;
    reps: number;
    weight?: number;
    workoutId: string;
}): Promise<Exercise> => {
    const res = await fetch(`${BASE_URL}/exercises`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(exercise),
    });
    if (!res.ok) throw new Error('Failed to add exercise');
    return res.json();
};