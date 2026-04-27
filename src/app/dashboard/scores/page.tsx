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
import { useToast } from "@/hooks/use-toast";
import { getStudents, getSubjects, saveScore } from "@/lib/firebase-db";
import type { Student, Subject, Score } from "@/lib/types";
import { FileUp, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const BASIC_CLASSES = ["BASIC 7A","BASIC 7B","BASIC 8A","BASIC 8B","BASIC 9A","BASIC 9B"];
const SENIOR_CLASSES = ["SS1","SS2","SS3"];
const TERMS: Score["term"][] = ["FIRST TERM", "SECOND TERM", "THIRD TERM"];

export default function ScoresPage() {
  const { toast } = useToast();

  const [students, setStudents] = useState<Student[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  const [selectedClass, setSelectedClass] = useState<string>("");
  const [selectedStudentId, setSelectedStudentId] = useState<string>("");
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("");
  const [selectedTerm, setSelectedTerm] = useState<Score["term"]>("FIRST TERM");

  const [ca1, setCa1] = useState("");
  const [ca2, setCa2] = useState("");
  const [ca3, setCa3] = useState("");
  const [exam, setExam] = useState("");
  const [classAverage, setClassAverage] = useState("");
  const [highestInClass, setHighestInClass] = useState("");
  const [lowestInClass, setLowestInClass] = useState("");
  const [positionInClass, setPositionInClass] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoadingData(true);
      try {
        const [s, sub] = await Promise.all([getStudents(), getSubjects()]);
        setStudents(s);
        setSubjects(sub);
      } catch {
        toast({ variant: "destructive", title: "Failed to load data." });
      } finally {
        setLoadingData(false);
      }
    };
    fetchData();
  }, []);

  const groupedStudents = students.reduce((acc, student) => {
    if (!acc[student.class]) acc[student.class] = [];
    acc[student.class].push(student);
    return acc;
  }, {} as Record<string, Student[]>);

  const filteredSubjects = selectedClass
    ? subjects.filter((s) => s.classes?.includes(selectedClass))
    : [];

  const handleClassChange = (value: string) => {
    setSelectedClass(value);
    setSelectedStudentId("");
    setSelectedSubjectId("");
  };

  const resetScoreFields = () => {
    setCa1(""); setCa2(""); setCa3(""); setExam("");
    setClassAverage(""); setHighestInClass("");
    setLowestInClass(""); setPositionInClass("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedStudentId || !selectedSubjectId || !selectedTerm) {
      toast({ variant: "destructive", title: "Please select a student, subject and term." });
      return;
    }

    const subject = subjects.find((s) => s.id === selectedSubjectId);
    if (!subject) return;

    const score: Score = {
      studentId: selectedStudentId,
      subjectId: selectedSubjectId,
      subjectName: subject.name,
      term: selectedTerm,
      ca1: ca1 !== "" ? Number(ca1) : undefined,
      ca2: ca2 !== "" ? Number(ca2) : undefined,
      ca3: ca3 !== "" ? Number(ca3) : undefined,
      exam: exam !== "" ? Number(exam) : undefined,
      classAverage: classAverage !== "" ? Number(classAverage) : undefined,
      highestInClass: highestInClass !== "" ? Number(highestInClass) : undefined,
      lowestInClass: lowestInClass !== "" ? Number(lowestInClass) : undefined,
      positionInClass: positionInClass !== "" ? Number(positionInClass) : undefined,
    };

    setSaving(true);
    try {
      await saveScore(score);
      toast({ title: "Scores saved successfully." });
      resetScoreFields();
    } catch {
      toast({ variant: "destructive", title: "Failed to save scores." });
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      toast({ title: "File Uploaded", description: `${file.name} received. Bulk import coming soon.` });
      e.target.value = "";
      setUploadDialogOpen(false);
    }
  };

  if (loadingData) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64 mt-2" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="font-headline">Enter Student Scores</CardTitle>
            <CardDescription className="mt-1">
              Select a student and subject, then enter their scores.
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
                <DialogDescription>Select a .xlsx or .csv file to bulk-add scores.</DialogDescription>
              </DialogHeader>
              <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center mt-4">
                <FileUp className="h-10 w-10 text-muted-foreground" />
                <div className="flex flex-col items-center space-y-2">
                  <Label
                    htmlFor="file-upload"
                    className="cursor-pointer rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 h-10 px-4 py-2 inline-flex items-center"
                  >
                    <FileUp className="mr-2 h-4 w-4" /> Choose File
                  </Label>
                  <Input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    onChange={handleFileUpload}
                    accept=".xlsx,.csv"
                  />
                  <p className="text-xs text-muted-foreground pt-1">Max file size: 5MB</p>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">

            {/* Class + Term */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Class</Label>
                <Select value={selectedClass} onValueChange={handleClassChange}>
                  <SelectTrigger><SelectValue placeholder="Select a class" /></SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>BASIC</SelectLabel>
                      {BASIC_CLASSES.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectGroup>
                    <SelectGroup>
                      <SelectLabel>SS</SelectLabel>
                      {SENIOR_CLASSES.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Term</Label>
                <Select value={selectedTerm} onValueChange={(v) => setSelectedTerm(v as Score["term"])}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TERMS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Student + Subject */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Student</Label>
                <Select
                  value={selectedStudentId}
                  onValueChange={setSelectedStudentId}
                  disabled={!selectedClass}
                >
                  <SelectTrigger><SelectValue placeholder="Select a student" /></SelectTrigger>
                  <SelectContent>
                    {selectedClass && groupedStudents[selectedClass] ? (
                      <SelectGroup>
                        <SelectLabel>{selectedClass}</SelectLabel>
                        {groupedStudents[selectedClass].map((s) => (
                          <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                        ))}
                      </SelectGroup>
                    ) : (
                      <div className="p-2 text-sm text-center text-muted-foreground">
                        Select a class first.
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Subject</Label>
                <Select
                  value={selectedSubjectId}
                  onValueChange={setSelectedSubjectId}
                  disabled={!selectedClass}
                >
                  <SelectTrigger><SelectValue placeholder="Select a subject" /></SelectTrigger>
                  <SelectContent>
                    {filteredSubjects.length > 0 ? (
                      filteredSubjects.map((s) => (
                        <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                      ))
                    ) : (
                      <div className="p-2 text-sm text-center text-muted-foreground">
                        Select a class first.
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* CA Scores */}
            <div>
              <Label className="text-base font-medium">Continuous Assessment (CA)</Label>
              <div className="grid grid-cols-3 gap-4 mt-2">
                <div className="space-y-2">
                  <Label htmlFor="ca1">CA 1 (10)</Label>
                  <Input id="ca1" type="number" min="0" max="10" placeholder="e.g. 8"
                    value={ca1} onChange={(e) => setCa1(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ca2">CA 2 (10)</Label>
                  <Input id="ca2" type="number" min="0" max="10" placeholder="e.g. 9"
                    value={ca2} onChange={(e) => setCa2(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ca3">CA 3 (10)</Label>
                  <Input id="ca3" type="number" min="0" max="10" placeholder="e.g. 7"
                    value={ca3} onChange={(e) => setCa3(e.target.value)} />
                </div>
              </div>
            </div>

            {/* Exam */}
            <div>
              <Label className="text-base font-medium">Examination</Label>
              <div className="mt-2 max-w-xs">
                <div className="space-y-2">
                  <Label htmlFor="exam">Exam (70)</Label>
                  <Input id="exam" type="number" min="0" max="70" placeholder="e.g. 65"
                    value={exam} onChange={(e) => setExam(e.target.value)} />
                </div>
              </div>
            </div>

            {/* Class Statistics */}
            <div>
              <Label className="text-base font-medium">Class Statistics</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                <div className="space-y-2">
                  <Label htmlFor="classAvg">Class Average</Label>
                  <Input id="classAvg" type="number" min="0" max="100" placeholder="e.g. 72"
                    value={classAverage} onChange={(e) => setClassAverage(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="highest">Highest</Label>
                  <Input id="highest" type="number" min="0" max="100" placeholder="e.g. 95"
                    value={highestInClass} onChange={(e) => setHighestInClass(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lowest">Lowest</Label>
                  <Input id="lowest" type="number" min="0" max="100" placeholder="e.g. 40"
                    value={lowestInClass} onChange={(e) => setLowestInClass(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="position">Position</Label>
                  <Input id="position" type="number" min="1" placeholder="e.g. 3"
                    value={positionInClass} onChange={(e) => setPositionInClass(e.target.value)} />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Scores
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
