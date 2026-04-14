"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";
import { students, subjects } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import type { Student, Subject } from "@/lib/types";
import { FileUp } from "lucide-react";

export default function ScoresPage() {
  const { toast } = useToast();
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(
    null
  );
  const [filteredSubjects, setFilteredSubjects] = useState<Subject[]>([]);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);


  const groupedStudents = students.reduce((acc, student) => {
    const { class: className } = student;
    if (!acc[className]) {
      acc[className] = [];
    }
    acc[className].push(student);
    return acc;
  }, {} as Record<string, Student[]>);

  const sortedClasses = Object.keys(groupedStudents).sort((a, b) =>
    a.localeCompare(b)
  );

  const basicClasses = sortedClasses.filter((c) => c.startsWith("BASIC"));
  const seniorClasses = sortedClasses.filter((c) => c.startsWith("SS"));

  const handleClassChange = (value: string) => {
    setSelectedClass(value);
    setSelectedStudentId(null); // Reset student selection when class changes
  };
  
  useEffect(() => {
    if (selectedClass) {
      const classSubjects = subjects.filter(
        (subject) => subject.classes?.includes(selectedClass)
      );
      setFilteredSubjects(classSubjects);
    } else {
      setFilteredSubjects([]);
    }
  }, [selectedClass]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would save data.
    toast({
      title: "Scores Submitted",
      description: "The student's scores have been recorded.",
    });
    (e.target as HTMLFormElement).reset();
    setSelectedClass(null);
    setSelectedStudentId(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In a real app, you'd process the file.
      toast({
        title: "File Uploaded",
        description: `${file.name} has been uploaded.`,
      });
      // Optionally reset the file input
      e.target.value = "";
      setUploadDialogOpen(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="font-headline">Enter Student Scores</CardTitle>
            <CardDescription className="mt-1">
              Enter scores manually for a student, or upload a score sheet.
            </CardDescription>
          </div>
          <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="icon">
                    <FileUp />
                    <span className="sr-only">Upload Scores</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="font-headline">Upload Score Sheet</DialogTitle>
                    <DialogDescription>
                        Select a .xlsx or .csv file to bulk-add scores.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center mt-4">
                    <FileUp className="h-10 w-10 text-muted-foreground" />
                    <div className="flex flex-col items-center justify-center space-y-2">
                        <Label
                        htmlFor="file-upload"
                        className="cursor-pointer rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 h-10 px-4 py-2 inline-flex items-center justify-center"
                        >
                        <FileUp className="mr-2 h-4 w-4" />
                        Choose File
                        </Label>
                        <Input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        onChange={handleFileUpload}
                        accept=".xlsx, .csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                        />
                        <p className="text-xs text-muted-foreground pt-1">
                        Max file size: 5MB
                        </p>
                    </div>
                </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="class">Class</Label>
                <Select
                  onValueChange={handleClassChange}
                  value={selectedClass ?? ""}
                >
                  <SelectTrigger id="class">
                    <SelectValue placeholder="Select a class" />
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
              <div className="space-y-2">
                <Label htmlFor="student">Student</Label>
                <Select
                  name="studentId"
                  value={selectedStudentId ?? ""}
                  onValueChange={setSelectedStudentId}
                  disabled={!selectedClass}
                >
                  <SelectTrigger id="student">
                    <SelectValue placeholder="Select a student" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedClass && groupedStudents[selectedClass] ? (
                      <SelectGroup>
                        <SelectLabel>{selectedClass}</SelectLabel>
                        {groupedStudents[selectedClass].map((student) => (
                          <SelectItem key={student.id} value={student.id}>
                            {student.name}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    ) : (
                      <div className="p-2 text-sm text-center text-muted-foreground">
                        Please select a class first.
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Select name="subjectId" disabled={!selectedClass}>
                <SelectTrigger id="subject">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {filteredSubjects.length > 0 ? (
                    filteredSubjects.map((subject) => (
                      <SelectItem key={subject.id} value={subject.id}>
                        {subject.name}
                      </SelectItem>
                    ))
                  ) : (
                     <div className="p-2 text-sm text-center text-muted-foreground">
                        Please select a class to see its subjects.
                      </div>
                  )}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-base font-medium">
                Continuous Assessment (CA)
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                <div className="space-y-2">
                  <Label htmlFor="ca1">CA 1 (10)</Label>
                  <Input
                    id="ca1"
                    type="number"
                    min="0"
                    max="10"
                    placeholder="e.g., 8"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ca2">CA 2 (10)</Label>
                  <Input
                    id="ca2"
                    type="number"
                    min="0"
                    max="10"
                    placeholder="e.g., 9"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ca3">CA 3 (10)</Label>
                  <Input
                    id="ca3"
                    type="number"
                    min="0"
                    max="10"
                    placeholder="e.g., 10"
                  />
                </div>
              </div>
            </div>
            <div>
              <Label className="text-base font-medium">Examination</Label>
              <div className="mt-2">
                <div className="space-y-2">
                  <Label htmlFor="exam">Exam (70)</Label>
                  <Input
                    id="exam"
                    type="number"
                    min="0"
                    max="70"
                    placeholder="e.g., 65"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="pt-6">
            <Button type="submit">Save Scores</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
