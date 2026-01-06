import React from 'react';
import type { Exercise } from '../types/types';
interface Props {
    exercise: Exercise;
}
const ExerciseComponent: React.FC<Props> = ({ exercise }) => {
    const displayPB = exercise.is_personal_best ? ' Personal Best!' : '';
    return (
        <div style={{
                border: '1px solid gray',
                padding: '8px',
                marginBottom: '5px',
                borderRadius: '5px',
                backgroundColor: exercise.is_personal_best ? '#638062' : 'blueviolet',
            }}
        ><strong>{exercise.name}</strong>
            <div>
                {exercise.weight !== undefined ? `Weight: ${exercise.weight}kg, ` : ''}
                Reps: {exercise.reps}
            </div>
            {displayPB && <div style={{ color: 'darkgreen' }}>{displayPB}</div>}
        </div>
    );
};
export default ExerciseComponent;