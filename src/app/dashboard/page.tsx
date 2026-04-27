"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Users, FileText, BookOpen, Key } from "lucide-react";
import { getStudents, getSubjects, getStudentsWithScores, generateResultCodes } from "@/lib/firebase-db";
import type { Student, Subject } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

export default function DashboardPage() {
  const { toast } = useToast();
  const [students, setStudents] = useState<Student[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [studentsWithScores, setStudentsWithScores] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [generatingCodes, setGeneratingCodes] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [s, sub, withScores] = await Promise.all([
          getStudents(),
          getSubjects(),
          getStudentsWithScores(),
        ]);
        setStudents(s);
        setSubjects(sub);
        setStudentsWithScores(withScores);
      } catch {
        toast({ variant: "destructive", title: "Failed to load dashboard data." });
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const classPopulationData = Object.entries(
    students.reduce((acc, student) => {
      acc[student.class] = (acc[student.class] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  )
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const handleGenerateCodes = async () => {
    setGeneratingCodes(true);
    try {
      const count = Math.max(students.length * 2, 50);
      const codes = await generateResultCodes(count);
      toast({
        title: `${codes.length} result codes generated.`,
        description: "Students can now use these codes to check their results.",
      });
    } catch {
      toast({ variant: "destructive", title: "Failed to generate codes." });
    } finally {
      setGeneratingCodes(false);
    }
  };

  const StatCard = ({
    title,
    value,
    sub,
    icon: Icon,
  }: {
    title: string;
    value: number | string;
    sub: string;
    icon: React.ElementType;
  }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-8 w-16" />
        ) : (
          <>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{sub}</p>
          </>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* STAT CARDS */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Students"
          value={students.length}
          sub="enrolled this session"
          icon={Users}
        />
        <StatCard
          title="Results Processed"
          value={studentsWithScores.length}
          sub="students with scores entered"
          icon={FileText}
        />
        <StatCard
          title="Total Subjects"
          value={subjects.length}
          sub="offered across all classes"
          icon={BookOpen}
        />
        <StatCard
          title="Classes Active"
          value={new Set(students.map((s) => s.class)).size}
          sub="classes with students"
          icon={Users}
        />
      </div>

      {/* GENERATE CODES */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="font-headline">Result Access Codes</CardTitle>
              <CardDescription>
                Generate unique codes for students to check their results online.
                Each student gets one code tied to their admission number.
              </CardDescription>
            </div>
            <Button onClick={handleGenerateCodes} disabled={generatingCodes || loading}>
              {generatingCodes
                ? <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                : <Key className="mr-2 h-4 w-4" />
              }
              Generate Codes
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* BAR CHART */}
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Student Population by Class</CardTitle>
          <CardDescription>
            A breakdown of the number of students in each class.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-[350px] w-full" />
          ) : classPopulationData.length === 0 ? (
            <div className="h-[350px] flex items-center justify-center text-muted-foreground">
              No students yet. Add students to see the chart.
            </div>
          ) : (
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={classPopulationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="count" name="Students" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
