"use client";

import { useEffect, useState } from "react";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, MoreHorizontal, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "@/lib/firebase-db";
import type { Student } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

const ALL_CLASSES = [
  "BASIC 7A","BASIC 7B","BASIC 8A","BASIC 8B","BASIC 9A","BASIC 9B",
  "SS1","SS2","SS3",
];
const BASIC_CLASSES = ALL_CLASSES.filter((c) => c.startsWith("BASIC"));
const SENIOR_CLASSES = ALL_CLASSES.filter((c) => c.startsWith("SS"));

const emptyForm = { name: "", admissionNo: "", class: "", gender: "" };

export default function StudentsPage() {
  const { toast } = useToast();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Add dialog
  const [addOpen, setAddOpen] = useState(false);
  const [addForm, setAddForm] = useState(emptyForm);

  // Edit dialog
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState<Student | null>(null);

  // Delete dialog
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const data = await getStudents();
      setStudents(data);
    } catch {
      toast({ variant: "destructive", title: "Failed to load students." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  // ── ADD ──────────────────────────────────────
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addForm.class) { toast({ variant: "destructive", title: "Please select a class." }); return; }
    setSaving(true);
    try {
      await addStudent({
        name: addForm.name.trim(),
        admissionNo: addForm.admissionNo.trim(),
        class: addForm.class,
        gender: addForm.gender,
      });
      toast({ title: "Student added successfully." });
      setAddOpen(false);
      setAddForm(emptyForm);
      fetchStudents();
    } catch {
      toast({ variant: "destructive", title: "Failed to add student." });
    } finally {
      setSaving(false);
    }
  };

  // ── EDIT ─────────────────────────────────────
  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editForm) return;
    setSaving(true);
    try {
      await updateStudent(editForm.id, {
        name: editForm.name.trim(),
        admissionNo: editForm.admissionNo.trim(),
        class: editForm.class,
        gender: editForm.gender,
      });
      toast({ title: "Student updated successfully." });
      setEditOpen(false);
      setEditForm(null);
      fetchStudents();
    } catch {
      toast({ variant: "destructive", title: "Failed to update student." });
    } finally {
      setSaving(false);
    }
  };

  // ── DELETE ───────────────────────────────────
  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteStudent(deleteId);
      toast({ title: "Student deleted." });
      setDeleteId(null);
      fetchStudents();
    } catch {
      toast({ variant: "destructive", title: "Failed to delete student." });
    }
  };

  const ClassSelect = ({
    value,
    onChange,
  }: {
    value: string;
    onChange: (v: string) => void;
  }) => (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder="Select a class" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>BASIC</SelectLabel>
          {BASIC_CLASSES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>SS</SelectLabel>
          {SENIOR_CLASSES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
        </SelectGroup>
      </SelectContent>
    </Select>
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Student Roster</h2>
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Student</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="font-headline">Add New Student</DialogTitle>
              <DialogDescription>Fill in the student details then click Save.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAdd}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">Full Name</Label>
                  <Input
                    className="col-span-3"
                    placeholder="e.g. John Doe"
                    required
                    value={addForm.name}
                    onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">Admission No.</Label>
                  <Input
                    className="col-span-3"
                    placeholder="e.g. ST006"
                    required
                    value={addForm.admissionNo}
                    onChange={(e) => setAddForm({ ...addForm, admissionNo: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">Class</Label>
                  <div className="col-span-3">
                    <ClassSelect
                      value={addForm.class}
                      onChange={(v) => setAddForm({ ...addForm, class: v })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">Gender</Label>
                  <div className="col-span-3">
                    <Select
                      value={addForm.gender}
                      onValueChange={(v) => setAddForm({ ...addForm, gender: v })}
                    >
                      <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Student
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* TABLE */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Admission No.</TableHead>
              <TableHead>Full Name</TableHead>
              <TableHead>Class</TableHead>
              <TableHead>Gender</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <TableRow key={i}>
                  {Array.from({ length: 5 }).map((__, j) => (
                    <TableCell key={j}><Skeleton className="h-4 w-full" /></TableCell>
                  ))}
                </TableRow>
              ))
            ) : students.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                  No students yet. Add one above.
                </TableCell>
              </TableRow>
            ) : (
              students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium">{student.admissionNo}</TableCell>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.class}</TableCell>
                  <TableCell>{student.gender ?? "—"}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() => { setEditForm(student); setEditOpen(true); }}
                        >
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => setDeleteId(student.id)}
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* EDIT DIALOG */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline">Edit Student</DialogTitle>
            <DialogDescription>Update the student's details then click Save.</DialogDescription>
          </DialogHeader>
          {editForm && (
            <form onSubmit={handleEdit}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">Full Name</Label>
                  <Input
                    className="col-span-3"
                    required
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">Admission No.</Label>
                  <Input
                    className="col-span-3"
                    required
                    value={editForm.admissionNo}
                    onChange={(e) => setEditForm({ ...editForm, admissionNo: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">Class</Label>
                  <div className="col-span-3">
                    <ClassSelect
                      value={editForm.class}
                      onChange={(v) => setEditForm({ ...editForm, class: v })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">Gender</Label>
                  <div className="col-span-3">
                    <Select
                      value={editForm.gender ?? ""}
                      onValueChange={(v) => setEditForm({ ...editForm, gender: v })}
                    >
                      <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* DELETE CONFIRM */}
      <AlertDialog open={!!deleteId} onOpenChange={(o) => { if (!o) setDeleteId(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Student?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the student and all their scores. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700"
              onClick={handleDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
