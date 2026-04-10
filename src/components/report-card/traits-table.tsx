"use client";

import { useState, useEffect } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Trait = {
    name: string;
    rating: number;
}

const allTraitsList: Trait[] = [
    { name: "Punctuality", rating: 4 },
    { name: "Sense of Responsibility", rating: 3 },
    { name: "Organisational Ability", rating: 4 },
    { name: "Neatness", rating: 4 },
    { name: "Communication Skills", rating: 4 },
    { name: "Initiative", rating: 3 },
    { name: "Politeness", rating: 4 },
    { name: "Relationship with Teacher", rating: 4 },
    { name: "Class Attendance", rating: 4 },
    { name: "Handwriting", rating: 3 },
    { name: "Sports", rating: 5 },
    { name: "Health", rating: 4 },
];


export function TraitsTable({ isStudentView, onTraitsChange }: { isStudentView: boolean, onTraitsChange: (traits: string) => void }) {
  const [allTraits, setAllTraits] = useState(allTraitsList);

  const handleRatingChange = (index: number, newRating: number) => {
    const newTraits = [...allTraits];
    newTraits[index] = { ...newTraits[index], rating: newRating };
    setAllTraits(newTraits);
  };

  useEffect(() => {
    const traitsString = allTraits.map(t => `${t.name}: ${t.rating}/5`).join(', ');
    onTraitsChange(traitsString);
  }, [allTraits, onTraitsChange]);

  return (
    <div className="border-t-2 border-black p-2">
        <p className="font-bold text-center mb-1">
        General character Traits - keys: 5 - Excellent, 4 - Very Good, 3 - Good, 2 - Fair, 1 - Poor
        </p>
        <div className="grid grid-cols-3 gap-x-4 gap-y-2">
            {allTraits.map((trait, index) => (
            <div key={trait.name} className="flex items-center justify-between">
                <span>{trait.name}:</span>
                {isStudentView ? (
                <span className="font-bold">{trait.rating}</span>
                ) : (
                <Select
                    value={trait.rating.toString()}
                    onValueChange={(value) => handleRatingChange(index, parseInt(value, 10))}
                >
                    <SelectTrigger className="h-6 w-14 text-xs p-1 border-input focus:ring-0 bg-background">
                    <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                    {[1, 2, 3, 4, 5].map(v => (
                        <SelectItem key={v} value={v.toString()}>{v}</SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                )}
            </div>
            ))}
        </div>
    </div>
  );
}
