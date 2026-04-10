"use client";

import { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
        <TableCell className="p-1 text-center">
          {isStudentView ? (
            <span className="text-sm">{trait.rating}</span>
          ) : (
             <Select
                value={trait.rating.toString()}
                onValueChange={(value) => handleRatingChange(category, index, parseInt(value))}
             >
                <SelectTrigger className="h-7 w-16 text-xs p-1 border-input focus:ring-0 bg-background">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {[1, 2, 3, 4, 5].map(v => (
                        <SelectItem key={v} value={v.toString()}>{v}</SelectItem>
                    ))}
                </SelectContent>
             </Select>
          )}
        </TableCell>
      </TableRow>
    ))
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <h3 className="font-headline text-base font-semibold mb-2">Affective Traits</h3>
        <Table className="border rounded-lg text-xs">
          <TableHeader>
            <TableRow>
              <TableHead className="p-1">Trait</TableHead>
              <TableHead className="p-1 text-center">Rating (1-5)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {renderTraitRows(affectiveTraits, 'affective')}
          </TableBody>
        </Table>
      </div>
      <div>
        <h3 className="font-headline text-base font-semibold mb-2">Psychomotor Skills</h3>
         <Table className="border rounded-lg text-xs">
           <TableHeader>
            <TableRow>
              <TableHead className="p-1">Skill</TableHead>
              <TableHead className="p-1 text-center">Rating (1-5)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {renderTraitRows(psychomotorTraits, 'psychomotor')}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
