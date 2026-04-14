"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { subjects, students } from "@/lib/data";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export default function SubjectsPage() {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);

  const sortedClasses = [...new Set(students.map(s => s.class))].sort((a, b) => a.localeCompare(b));
  
  const basicClasses = sortedClasses.filter(c => c.startsWith('BASIC'));
  const seniorClasses = sortedClasses.filter(c => c.startsWith('SS'));

  const handleSelectAll = (group: 'basic' | 'senior', checked: boolean) => {
    const classesToChange = group === 'basic' ? basicClasses : seniorClasses;
    if (checked) {
      setSelectedClasses(prev => [...new Set([...prev, ...classesToChange])]);
    } else {
      setSelectedClasses(prev => prev.filter(c => !classesToChange.includes(c)));
    }
  };

  const handleClassChange = (className: string, checked: boolean) => {
    if (checked) {
      setSelectedClasses(prev => [...prev, className]);
    } else {
      setSelectedClasses(prev => prev.filter(c => c !== className));
    }
  };

  const areAllBasicSelected = basicClasses.length > 0 && basicClasses.every(c => selectedClasses.includes(c));
  const areAllSeniorSelected = seniorClasses.length > 0 && seniorClasses.every(c => selectedClasses.includes(c));

  const filteredSubjects = selectedClass
    ? subjects.filter(subject => subject.classes?.includes(selectedClass))
    : [];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Subjects Offered</h2>
        <Dialog open={dialogOpen} onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) {
            setSelectedClasses([]); // Reset on close
          }
        }}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Subject
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="font-headline">Add New Subject</DialogTitle>
              <DialogDescription>
                Enter the subject name and select the classes it should be added to.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Subject Name
                </Label>
                <Input id="name" placeholder="e.g., Further Mathematics" className="col-span-3" />
              </div>

              <div className="grid grid-cols-4 items-start gap-4">
                <Label className="text-right pt-2">
                    Classes
                </Label>
                <div className="col-span-3 grid grid-cols-2 gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                           <Checkbox
                                id="select-all-basic"
                                onCheckedChange={(checked) => handleSelectAll('basic', checked as boolean)}
                                checked={areAllBasicSelected}
                            />
                            <Label htmlFor="select-all-basic" className="font-medium text-sm cursor-pointer">BASIC</Label>
                        </div>
                        <div className="space-y-2 pl-6">
                            {basicClasses.map((className) => (
                                <div key={className} className="flex items-center gap-2">
                                    <Checkbox 
                                      id={`class-${className}`} 
                                      onCheckedChange={(checked) => handleClassChange(className, checked as boolean)}
                                      checked={selectedClasses.includes(className)}
                                    />
                                    <Label htmlFor={`class-${className}`} className="font-normal cursor-pointer">{className}</Label>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                         <div className="flex items-center gap-2 mb-2">
                            <Checkbox
                                id="select-all-ss"
                                onCheckedChange={(checked) => handleSelectAll('senior', checked as boolean)}
                                checked={areAllSeniorSelected}
                            />
                            <Label htmlFor="select-all-ss" className="font-medium text-sm cursor-pointer">SS</Label>
                        </div>
                        <div className="space-y-2 pl-6">
                            {seniorClasses.map((className) => (
                                <div key={className} className="flex items-center gap-2">
                                    <Checkbox 
                                      id={`class-${className}-ss`} 
                                      onCheckedChange={(checked) => handleClassChange(className, checked as boolean)}
                                      checked={selectedClasses.includes(className)}
                                    />
                                    <Label htmlFor={`class-${className}-ss`} className="font-normal cursor-pointer">{className}</Label>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Save Subject</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">View Subjects by Class</CardTitle>
          <CardDescription>
            Select a class to see the list of subjects offered for that class.
          </CardDescription>
          <div className="pt-4 max-w-sm">
             <Select onValueChange={setSelectedClass} value={selectedClass ?? ""}>
                <SelectTrigger id="class-filter">
                  <SelectValue placeholder="Select a class..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>BASIC</SelectLabel>
                    {basicClasses.map((className) => (
                      <SelectItem key={className} value={className}>
                        {className}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                  <SelectGroup>
                    <SelectLabel>SS</SelectLabel>
                    {seniorClasses.map((className) => (
                      <SelectItem key={className} value={className}>
                        {className}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
          </div>
        </CardHeader>
        <CardContent>
            {selectedClass ? (
                filteredSubjects.length > 0 ? (
                    <div className="border rounded-lg">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead>Subject Name</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredSubjects.map((subject, index) => (
                                <TableRow key={subject.id}>
                                    <TableCell className="font-medium">{index + 1}</TableCell>
                                    <TableCell>{subject.name}</TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <div className="text-center text-muted-foreground pt-4">
                        No subjects found for {selectedClass}.
                    </div>
                )
            ) : (
                <div className="text-center text-muted-foreground pt-4">
                    Please select a class to view its subjects.
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
