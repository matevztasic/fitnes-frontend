import React, { useState } from 'react';
import ExerciseComponent from './Exercise';
import type { Workout } from '../types/types';

interface Props {
    workout: Workout;
    onAddExercise: (workoutId: string, name: string, reps: number, weight?: number) => void;
}

const WorkoutComponent: React.FC<Props> = ({ workout, onAddExercise }) => {
    const [newName, setNewName] = useState('');
    const [newReps, setNewReps] = useState<number | ''>('');
    const [newWeight, setNewWeight] = useState<number | ''>('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newName || !newReps) return;
        onAddExercise(workout.id, newName, Number(newReps), newWeight ? Number(newWeight) : undefined);
        setNewName('');
        setNewReps('');
        setNewWeight('');
    };

    return (
        <div style={{ border: '2px solid black', padding: '15px', marginBottom: '20px' }}>
            <h3>Workout - {new Date(workout.date).toLocaleDateString()}</h3>
            {workout.note && <p>Note: {workout.note}</p>}

            {workout.exercises.map(ex => (
                <ExerciseComponent key={ex.id} exercise={ex} />
            ))}

            <form onSubmit={handleSubmit} style={{ marginTop: '10px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <input
                    type="text"
                    placeholder="Exercise name"
                    value={newName}
                    onChange={e => setNewName(e.target.value)}
                    required
                />
                <input
                    type="number"
                    placeholder="Reps"
                    value={newReps}
                    onChange={e => setNewReps(e.target.value ? Number(e.target.value) : '')}
                    required
                />
                <input
                    type="number"
                    placeholder="Weight (kg)"
                    value={newWeight}
                    onChange={e => setNewWeight(e.target.value ? Number(e.target.value) : '')}
                />
                <button type="submit">Add Exercise</button>
            </form>
        </div>
    );
};

export default WorkoutComponent;