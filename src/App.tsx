import React, { useEffect, useState } from 'react';
import WorkoutComponent from './components/Workout';
import type { Workout } from './types/types';
import { getWorkouts, addExercise, addWorkout } from './api/api';

const App: React.FC = () => {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [newWorkoutNote, setNewWorkoutNote] = useState('');

    const fetchWorkouts = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getWorkouts();
            setWorkouts(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchWorkouts();
    }, []);
    const handleAddWorkout = async () => {
        try {
            const workout = await addWorkout({ note: newWorkoutNote });
            setWorkouts(prev => [workout, ...prev]);
            setNewWorkoutNote('');
        } catch (err: any) {
            setError(err.message);
        }
    };
    const handleAddExercise = async (
        workoutId: string,
        name: string,
        reps: number,
        weight?: number
    ) => {
        setError(null);
        try {
            const newExercise = await addExercise({ name, reps, weight, workoutId });

            setWorkouts(prev =>
                prev.map(w =>
                    w.id === workoutId
                        ? { ...w, exercises: [...w.exercises, newExercise] }
                        : w
                )
            );
        } catch (err: any) {
            setError(err.message);
        }
    };
    return (
        <div style={{ padding: '20px' }}>
            <h1>Fitnes sledilnik</h1>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            {/* ADD WORKOUT */}
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Workout note"
                    value={newWorkoutNote}
                    onChange={e => setNewWorkoutNote(e.target.value)}
                />
                <button onClick={handleAddWorkout}>
                    Add Workout
                </button>
            </div>
            {workouts.map(workout => (
                <WorkoutComponent
                    key={workout.id}
                    workout={workout}
                    onAddExercise={handleAddExercise}
                />
            ))}
        </div>
    );
};
export default App;