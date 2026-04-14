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

export default function SubjectsPage() {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);

  const sortedClasses = [...new Set(students.map(s => s.class))].sort((a, b) => a.localeCompare(b));
  
  const basicClasses = sortedClasses.filter(c => c.startsWith('BASIC'));
  const seniorClasses = sortedClasses.filter(c => c.startsWith('SS'));

  const filteredSubjects = selectedClass
    ? subjects.filter(subject => subject.classes?.includes(selectedClass))
    : [];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Subjects Offered</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Subject
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="font-headline">Add New Subject</DialogTitle>
              <DialogDescription>
                Enter the name for the new subject. Click save when you're done.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Subject Name
                </Label>
                <Input id="name" placeholder="e.g., Further Mathematics" className="col-span-3" />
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
