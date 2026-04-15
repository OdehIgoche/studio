"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ReportCard } from "@/components/report-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { students, scores } from "@/lib/data";
import type { Student } from "@/lib/types";
import { Upload, Download, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";


export default function ResultsPage() {
  const { toast } = useToast();
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [selectedTerm, setSelectedTerm] = useState<string>("SECOND TERM");
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(
    null
  );
  const [principalSignature, setPrincipalSignature] = useState<string | null>(null);
  const [teacherSignature, setTeacherSignature] = useState<string | null>(null);
  const [principalDialog, setPrincipalDialog] = useState(false);
  const [teacherDialog, setTeacherDialog] = useState(false);
  const [isZipping, setIsZipping] = useState(false);

  useEffect(() => {
    const storedPrincipalSignature = localStorage.getItem('principalSignature');
    if (storedPrincipalSignature) {
      setPrincipalSignature(storedPrincipalSignature);
    }
    const storedTeacherSignature = localStorage.getItem('teacherSignature');
    if (storedTeacherSignature) {
      setTeacherSignature(storedTeacherSignature);
    }
  }, []);

  const selectedStudent = students.find((s) => s.id === selectedStudentId);
  
  const studentScores = scores.filter(
    (score) => score.studentId === selectedStudentId && score.term === selectedTerm
  );

  const allStudentScoresForCumulative = scores.filter(
    (score) => score.studentId === selectedStudentId
  );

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

  const basicClasses = sortedClasses.filter(c => c.startsWith('BASIC'));
  const seniorClasses = sortedClasses.filter(c => c.startsWith('SS'));

  const handleClassChange = (value: string) => {
    setSelectedClass(value);
    setSelectedStudentId(null); // Reset student selection when class changes
  };

  const handleSignatureUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'principal' | 'teacher'
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        if (type === 'principal') {
          setPrincipalSignature(dataUrl);
          localStorage.setItem('principalSignature', dataUrl);
          setPrincipalDialog(false);
        } else {
          setTeacherSignature(dataUrl);
          localStorage.setItem('teacherSignature', dataUrl);
          setTeacherDialog(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownloadAll = async () => {
    if (!selectedClass) return;

    if (!principalSignature || !teacherSignature) {
      toast({
        variant: "destructive",
        title: "Signatures Missing",
        description: "Please upload principal and teacher signatures before downloading.",
      });
      return;
    }

    setIsZipping(true);
    toast({
        title: 'Preparing ZIP file...',
        description: `Processing reports for ${selectedClass}. This may take a moment.`,
    });

    const JSZip = (await import('jszip')).default;
    const html2canvas = (await import('html2canvas')).default;
    const jspdf = (await import('jspdf')).default;
    const { saveAs } = (await import('file-saver'));

    const zip = new JSZip();
    const studentsInClass = groupedStudents[selectedClass];

    const iframe = document.createElement('iframe');
    iframe.style.visibility = 'hidden';
    document.body.appendChild(iframe);

    const generatePdfForStudent = (student: Student) => {
        return new Promise<void>((resolve, reject) => {
            iframe.src = `/dashboard/results/print?studentId=${student.id}&term=${selectedTerm}`;
            const timeout = setTimeout(() => {
                reject(new Error(`Timeout generating PDF for ${student.name}`));
            }, 10000); // 10 second timeout per student

            iframe.onload = async () => {
                clearTimeout(timeout);
                try {
                    const reportElement = iframe.contentWindow?.document.querySelector('#report-card-container');
                    if (reportElement) {
                        const canvas = await html2canvas(reportElement as HTMLElement, { scale: 2 });
                        const imgData = canvas.toDataURL('image/png');
                        const pdf = new jspdf('p', 'mm', 'a4');
                        const pdfWidth = pdf.internal.pageSize.getWidth();
                        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                        const pdfBlob = pdf.output('blob');
                        zip.file(`${student.name.replace(/ /g, '_')}_report.pdf`, pdfBlob);
                    }
                    resolve();
                } catch (error) {
                    reject(error);
                }
            };
            iframe.onerror = () => {
                clearTimeout(timeout);
                reject(new Error(`Failed to load report for ${student.name}`));
            };
        });
    };

    for (const student of studentsInClass) {
        try {
            await generatePdfForStudent(student);
        } catch(error) {
            console.error(error);
            toast({
                variant: 'destructive',
                title: 'PDF Generation Error',
                description: `Could not generate report for ${student.name}. Skipping.`,
            });
        }
    }

    document.body.removeChild(iframe);

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    saveAs(zipBlob, `${selectedClass.replace(/ /g, '_')}_reports.zip`);

    setIsZipping(false);
    toast({
        title: 'Download Ready',
        description: `Your ZIP file for ${selectedClass} has been generated.`,
    });
};


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="font-headline">Generate & View Reports</CardTitle>
                <CardDescription>
                  Select a class, then a student to view their report card, or download all reports for a class.
                </CardDescription>
              </div>
              <Button onClick={handleDownloadAll} disabled={!selectedClass || isZipping}>
                {isZipping ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Download className="mr-2 h-4 w-4" />
                )}
                Download Class Reports
              </Button>
            </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-1 md:col-span-1">
                <Label htmlFor="class-select">Select Class</Label>
                <Select onValueChange={handleClassChange} value={selectedClass ?? ""}>
                <SelectTrigger id="class-select">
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
            
            <div className="space-y-1 md:col-span-1">
              <Label htmlFor="term-select">Select Term</Label>
              <Select onValueChange={setSelectedTerm} value={selectedTerm}>
                <SelectTrigger id="term-select">
                  <SelectValue placeholder="Select a term..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="FIRST TERM">FIRST TERM</SelectItem>
                  <SelectItem value="SECOND TERM">SECOND TERM</SelectItem>
                  <SelectItem value="THIRD TERM">THIRD TERM</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:flex gap-2 md:col-span-1">
                <Dialog open={principalDialog} onOpenChange={setPrincipalDialog}>
                    <DialogTrigger asChild>
                        <Button variant="outline" className="w-full justify-center"><Upload className="mr-2 h-4 w-4" /> Principal Signature</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Upload Principal's Signature</DialogTitle>
                            <DialogDescription>Choose an image file for the principal's signature.</DialogDescription>
                        </DialogHeader>
                        <Input type="file" accept="image/*" onChange={(e) => handleSignatureUpload(e, 'principal')} />
                    </DialogContent>
                </Dialog>
                <Dialog open={teacherDialog} onOpenChange={setTeacherDialog}>
                    <DialogTrigger asChild>
                        <Button variant="outline" className="w-full justify-center"><Upload className="mr-2 h-4 w-4" /> Teacher Signature</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Upload Class Teacher's Signature</DialogTitle>
                            <DialogDescription>Choose an image file for the teacher's signature.</DialogDescription>
                        </DialogHeader>
                        <Input type="file" accept="image/*" onChange={(e) => handleSignatureUpload(e, 'teacher')} />
                    </DialogContent>
                </Dialog>
            </div>
            
            <div className="space-y-1 md:col-span-1">
                <Label htmlFor="student-select">Select Student</Label>
                <Select
                onValueChange={(value) => setSelectedStudentId(value)}
                value={selectedStudentId ?? ""}
                disabled={!selectedClass}
                >
                <SelectTrigger id="student-select">
                    <SelectValue placeholder="Select a student..." />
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
        </CardContent>
      </Card>

      {selectedStudentId ? (
        selectedStudent && studentScores.length > 0 ? (
          <ReportCard
            student={selectedStudent}
            scores={studentScores}
            allScores={allStudentScoresForCumulative}
            term={selectedTerm}
            principalSignatureUrl={principalSignature}
            teacherSignatureUrl={teacherSignature}
          />
        ) : (
          <Card>
            <CardContent className="pt-6">
              <p>
                No scores found for {selectedStudent?.name} for {selectedTerm}. Please enter scores
                first.
              </p>
            </CardContent>
          </Card>
        )
      ) : selectedClass ? (
        <Card>
          <CardContent className="pt-6">
            <p>
              Please select a student from {selectedClass} to view their report
              card.
            </p>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
