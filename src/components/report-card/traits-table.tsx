"use client";

import { useState, useEffect } from 'react';

const StarRating = ({ rating, onRatingChange, isStudentView }: { rating: number, onRatingChange: (rating: number) => void, isStudentView: boolean }) => {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-2xl ${isStudentView ? 'cursor-default' : 'cursor-pointer'}`}
          style={{ color: star <= rating ? '#ffc107' : '#e4e5e9' }}
          onClick={() => !isStudentView && onRatingChange(star)}
        >
          {star <= rating ? '★' : '☆'}
        </span>
      ))}
    </div>
  );
};

type Trait = {
    name: string;
    rating: number;
}

const initialTraits: Record<string, Trait[]> = {
    affective: [
        { name: "Punctuality", rating: 4 },
        { name: "Attendance in Class", rating: 5 },
        { name: "Reliability", rating: 4 },
        { name: "Neatness", rating: 3 },
    ],
    psychomotor: [
        { name: "Handwriting", rating: 4 },
        { name: "Games & Sports", rating: 3 },
        { name: "Handling of Tools", rating: 5 },
        { name: "Drawing & Painting", rating: 2 },
    ]
}

export function TraitsTable({ isStudentView, onTraitsChange }: { isStudentView: boolean, onTraitsChange: (traits: string) => void }) {
  const [affectiveTraits, setAffectiveTraits] = useState(initialTraits.affective);
  const [psychomotorTraits, setPsychomotorTraits] = useState(initialTraits.psychomotor);

  const handleRatingChange = (category: 'affective' | 'psychomotor', index: number, newRating: number) => {
    let currentAffective = affectiveTraits;
    let currentPsychomotor = psychomotorTraits;
    
    if (category === 'affective') {
        const newTraits = [...affectiveTraits];
        newTraits[index] = { ...newTraits[index], rating: newRating };
        setAffectiveTraits(newTraits);
        currentAffective = newTraits;
    } else {
        const newTraits = [...psychomotorTraits];
        newTraits[index] = { ...newTraits[index], rating: newRating };
        setPsychomotorTraits(newTraits);
        currentPsychomotor = newTraits;
    }

    const traitsString = 
`Affective Traits: ${currentAffective.map(t => `${t.name} (${t.rating}/5)`).join(', ')}. Psychomotor Skills: ${currentPsychomotor.map(t => `${t.name} (${t.rating}/5)`).join(', ')}.`;

    onTraitsChange(traitsString);
  };

  useEffect(() => {
    // Set initial traits string on mount
    const traitsString = 
`Affective Traits: ${affectiveTraits.map(t => `${t.name} (${t.rating}/5)`).join(', ')}. Psychomotor Skills: ${psychomotorTraits.map(t => `${t.name} (${t.rating}/5)`).join(', ')}.`;
    onTraitsChange(traitsString);
  }, []);
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
      <div>
        <h3 className="font-headline text-base font-semibold mb-2">Affective Traits</h3>
        <div className="space-y-2 rounded-lg border p-3">
            {affectiveTraits.map((trait, index) => (
                <div key={trait.name} className="flex items-center justify-between">
                    <span className="text-sm">{trait.name}</span>
                    <StarRating rating={trait.rating} onRatingChange={(r) => handleRatingChange('affective', index, r)} isStudentView={isStudentView} />
                </div>
            ))}
        </div>
      </div>
      <div>
        <h3 className="font-headline text-base font-semibold mb-2">Psychomotor Skills</h3>
        <div className="space-y-2 rounded-lg border p-3">
            {psychomotorTraits.map((trait, index) => (
                <div key={trait.name} className="flex items-center justify-between">
                    <span className="text-sm">{trait.name}</span>
                    <StarRating rating={trait.rating} onRatingChange={(r) => handleRatingChange('psychomotor', index, r)} isStudentView={isStudentView} />
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
