"use client";

import { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";


const StarRating = ({ rating, onRatingChange, isStudentView }: { rating: number, onRatingChange: (rating: number) => void, isStudentView: boolean }) => {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-lg print:text-base ${isStudentView ? 'cursor-default' : 'cursor-pointer'}`}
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
        { name: "Honesty", rating: 5 },
    ],
    psychomotor: [
        { name: "Handwriting", rating: 4 },
        { name: "Games & Sports", rating: 3 },
        { name: "Handling of Tools", rating: 5 },
        { name: "Drawing & Painting", rating: 2 },
        { name: "Musical Skills", rating: 3 },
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
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderTraitRows = (traits: Trait[], category: 'affective' | 'psychomotor') => {
    return traits.map((trait, index) => (
      <TableRow key={trait.name} className="[&_td]:py-1">
        <TableCell className="p-1">{trait.name}</TableCell>
        <TableCell className="p-1">
          <StarRating rating={trait.rating} onRatingChange={(r) => handleRatingChange(category, index, r)} isStudentView={isStudentView} />
        </TableCell>
      </TableRow>
    ))
  }
  
  return (
    <div className="grid grid-cols-2 gap-x-4">
      <div>
        <h3 className="font-headline text-base font-semibold mb-2">Affective Traits</h3>
        <Table className="border rounded-lg text-xs">
          <TableBody>
            {renderTraitRows(affectiveTraits, 'affective')}
          </TableBody>
        </Table>
      </div>
      <div>
        <h3 className="font-headline text-base font-semibold mb-2">Psychomotor Skills</h3>
         <Table className="border rounded-lg text-xs">
          <TableBody>
            {renderTraitRows(psychomotorTraits, 'psychomotor')}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
