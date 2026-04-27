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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { PlusCircle, Loader2, Pencil, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { getSubjects, addSubject, updateSubject, deleteSubject } from "@/lib/firebase-db";
import type { Subject } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

const BASIC_CLASSES = ["BASIC 7A","BASIC 7B","BASIC 8A","BASIC 8B","BASIC 9A","BASIC 9B"];
const SENIOR_CLASSES = ["SS1","SS2","SS3"];
const ALL_CLASSES = [...BASIC_CLASSES, ...SENIOR_CLASSES];

export default function SubjectsPage() {
  const { toast } = useToast();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedClass, setSelectedClass] = useState<string | null>(null);

  // Add dialog
  const [addOpen, setAddOpen] = useState(false);
  const [addName, setAddName] = useState("");
  const [addClasses, setAddClasses] = useState<string[]>([]);

  // Edit dialog
  const [editOpen, setEditOpen] = useState(false);
  const [editSubject, setEditSubject] = useState<Subject | null>(null);
  const [editClasses, setEditClasses] = useState<string[]>([]);

  // Delete
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchSubjects = async () => {
    setLoading(true);
    try {
      const data = await getSubjects();
      setSubjects(data);
    } catch {
      toast({ variant: "destructive", title: "Failed to load subjects." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSubjects(); }, []);

  // ── CLASS CHECKBOX HELPERS ────────────────────
  const toggleClass = (
    className: string,
    checked: boolean,
    current: string[],
    setter: (v: string[]) => void
  ) => {
    setter(checked ? [...current, className] : current.filter((c) => c !== className));
  };

  const toggleGroup = (
    group: string[],
    checked: boolean,
    current: string[],
    setter: (v: string[]) => void
  ) => {
    setter(checked ? [...new Set([...current, ...group])] : current.filter((c) => !group.includes(c)));
  };

  const ClassCheckboxes = ({
    selected,
    setSelected,
  }: {
    selected: string[];
    setSelected: (v: string[]) => void;
  }) => (
    <div className="grid grid-cols-2 gap-4">
      {/* BASIC group */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Checkbox
            id="all-basic"
            checked={BASIC_CLASSES.every((c) => selected.includes(c))}
            onCheckedChange={(v) => toggleGroup(BASIC_CLASSES, !!v, selected, setSelected)}
          />
          <Label htmlFor="all-basic" className="font-medium cursor-pointer">BASIC</Label>
        </div>
        <div className="space-y-2 pl-6">
          {BASIC_CLASSES.map((c) => (
            <div key={c} className="flex items-center gap-2">
              <Checkbox
                id={`add-${c}`}
                checked={selected.includes(c)}
                onCheckedChange={(v) => toggleClass(c, !!v, selected, setSelected)}
              />
              <Label htmlFor={`add-${c}`} className="font-normal cursor-pointer">{c}</Label>
            </div>
          ))}
        </div>
      </div>
      {/* SS group */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Checkbox
            id="all-ss"
            checked={SENIOR_CLASSES.every((c) => selected.includes(c))}
            onCheckedChange={(v) => toggleGroup(SENIOR_CLASSES, !!v, selected, setSelected)}
          />
          <Label htmlFor="all-ss" className="font-medium cursor-pointer">SS</Label>
        </div>
        <div className="space-y-2 pl-6">
          {SENIOR_CLASSES.map((c) => (
            <div key={c} className="flex items-center gap-2">
              <Checkbox
                id={`add-ss-${c}`}
                checked={selected.includes(c)}
                onCheckedChange={(v) => toggleClass(c, !!v, selected, setSelected)}
              />
              <Label htmlFor={`add-ss-${c}`} className="font-normal cursor-pointer">{c}</Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ── ADD ──────────────────────────────────────
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (addClasses.length === 0) {
      toast({ variant: "destructive", title: "Select at least one class." });
      return;
    }
    setSaving(true);
    try {
      await addSubject({ name: addName.trim(), classes: addClasses });
      toast({ title: "Subject added successfully." });
      setAddOpen(false);
      setAddName("");
      setAddClasses([]);
      fetchSubjects();
    } catch {
      toast({ variant: "destructive", title: "Failed to add subject." });
    } finally {
      setSaving(false);
    }
  };

  // ── EDIT ─────────────────────────────────────
  const openEdit = (subject: Subject) => {
    setEditSubject(subject);
    setEditClasses(subject.classes ?? []);
    setEditOpen(true);
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editSubject) return;
    if (editClasses.length === 0) {
      toast({ variant: "destructive", title: "Select at least one class." });
      return;
    }
    setSaving(true);
    try {
      await updateSubject(editSubject.id, {
        name: editSubject.name.trim(),
        classes: editClasses,
      });
      toast({ title: "Subject updated." });
      setEditOpen(false);
      setEditSubject(null);
      fetchSubjects();
    } catch {
      toast({ variant: "destructive", title: "Failed to update subject." });
    } finally {
      setSaving(false);
    }
  };

  // ── DELETE ───────────────────────────────────
  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteSubject(deleteId);
      toast({ title: "Subject deleted." });
      setDeleteId(null);
      fetchSubjects();
    } catch {
      toast({ variant: "destructive", title: "Failed to delete subject." });
    }
  };

  const filteredSubjects = selectedClass
    ? subjects.filter((s) => s.classes?.includes(selectedClass))
    : [];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Subjects Offered</h2>
        <Dialog open={addOpen} onOpenChange={(o) => { setAddOpen(o); if (!o) { setAddName(""); setAddClasses([]); } }}>
          <DialogTrigger asChild>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Subject</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="font-headline">Add New Subject</DialogTitle>
              <DialogDescription>Enter the subject name and select its classes.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAdd}>
              <div className="grid gap-6 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">Subject Name</Label>
                  <Input
                    className="col-span-3"
                    placeholder="e.g. Further Mathematics"
                    required
                    value={addName}
                    onChange={(e) => setAddName(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-4 items-start gap-4">
                  <Label className="text-right pt-2">Classes</Label>
                  <div className="col-span-3">
                    <ClassCheckboxes selected={addClasses} setSelected={setAddClasses} />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Subject
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* VIEW BY CLASS */}
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">View Subjects by Class</CardTitle>
          <CardDescription>Select a class to see its subjects.</CardDescription>
          <div className="pt-4 max-w-sm">
            <Select onValueChange={setSelectedClass} value={selectedClass ?? ""}>
              <SelectTrigger><SelectValue placeholder="Select a class..." /></SelectTrigger>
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
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-8 w-full" />)}
            </div>
          ) : selectedClass ? (
            filteredSubjects.length > 0 ? (
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>#</TableHead>
                      <TableHead>Subject Name</TableHead>
                      <TableHead>Classes</TableHead>
                      <TableHead><span className="sr-only">Actions</span></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubjects.map((subject, index) => (
                      <TableRow key={subject.id}>
                        <TableCell className="font-medium">{index + 1}</TableCell>
                        <TableCell>{subject.name}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {subject.classes?.join(", ")}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button size="icon" variant="ghost" onClick={() => openEdit(subject)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="text-red-600"
                              onClick={() => setDeleteId(subject.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <p className="text-center text-muted-foreground pt-4">No subjects for {selectedClass}.</p>
            )
          ) : (
            <p className="text-center text-muted-foreground pt-4">Select a class to view its subjects.</p>
          )}
        </CardContent>
      </Card>

      {/* EDIT DIALOG */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-headline">Edit Subject</DialogTitle>
            <DialogDescription>Update the subject name and classes.</DialogDescription>
          </DialogHeader>
          {editSubject && (
            <form onSubmit={handleEdit}>
              <div className="grid gap-6 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">Subject Name</Label>
                  <Input
                    className="col-span-3"
                    required
                    value={editSubject.name}
                    onChange={(e) => setEditSubject({ ...editSubject, name: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-4 items-start gap-4">
                  <Label className="text-right pt-2">Classes</Label>
                  <div className="col-span-3">
                    <ClassCheckboxes selected={editClasses} setSelected={setEditClasses} />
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
            <AlertDialogTitle>Delete Subject?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this subject. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction className="bg-red-600 hover:bg-red-700" onClick={handleDelete}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
