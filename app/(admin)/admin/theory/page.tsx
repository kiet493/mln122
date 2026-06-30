"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Edit2, Check, X, Loader2, Search, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/common/toast";
import {
  getTheoryModules,
  addTheoryModule,
  updateTheoryModule,
  deleteTheoryModule,
} from "@/lib/theory-firestore";
import type { TheoryModule } from "@/types";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .trim();
}

export default function AdminTheoryPage() {
  const [modules, setModules] = useState<TheoryModule[]>([]);
  const [loadingModules, setLoadingModules] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    slug: "",
    title: "",
    chapter: 1,
    summary: "",
    keyTerms: [{ term: "", definition: "" }],
    sections: [{ heading: "", body: "" }],
  });

  useEffect(() => {
    loadModules();
  }, []);

  async function loadModules() {
    try {
      const data = await getTheoryModules();
      setModules(data);
    } catch (err) {
      toast({ title: "Lỗi khi tải lý thuyết", variant: "destructive" });
      console.error(err);
    } finally {
      setLoadingModules(false);
    }
  }

  function handleTitleChange(value: string) {
    setFormData({
      ...formData,
      title: value,
      slug: editingId ? formData.slug : slugify(value),
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.title || !formData.summary) {
      toast({ title: "Vui lòng điền đầy đủ thông tin", variant: "destructive" });
      return;
    }

    const filteredKeyTerms = formData.keyTerms.filter((k) => k.term && k.definition);
    const filteredSections = formData.sections.filter((s) => s.heading && s.body);

    const data = {
      slug: formData.slug || slugify(formData.title),
      title: formData.title,
      chapter: formData.chapter,
      summary: formData.summary,
      keyTerms: filteredKeyTerms,
      sections: filteredSections,
    };

    saveModule(data);
  }

  async function saveModule(data: Omit<TheoryModule, "id">) {
    try {
      if (editingId) {
        await updateTheoryModule(editingId, data);
        toast({ title: "Đã cập nhật chương" });
      } else {
        await addTheoryModule(data);
        toast({ title: "Đã thêm chương mới" });
      }
      resetForm();
      loadModules();
    } catch (err) {
      toast({ title: "Lỗi khi lưu", variant: "destructive" });
      console.error(err);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Bạn có chắc muốn xoá chương này?")) return;
    try {
      await deleteTheoryModule(id);
      toast({ title: "Đã xoá chương" });
      loadModules();
    } catch (err) {
      toast({ title: "Lỗi khi xoá", variant: "destructive" });
      console.error(err);
    }
  }

  function handleEdit(module: TheoryModule) {
    setFormData({
      slug: module.slug,
      title: module.title,
      chapter: module.chapter,
      summary: module.summary,
      keyTerms: module.keyTerms.length > 0 ? [...module.keyTerms] : [{ term: "", definition: "" }],
      sections: module.sections.length > 0 ? [...module.sections] : [{ heading: "", body: "" }],
    });
    setEditingId(module.id);
    setIsAdding(true);
  }

  function resetForm() {
    setFormData({
      slug: "",
      title: "",
      chapter: 1,
      summary: "",
      keyTerms: [{ term: "", definition: "" }],
      sections: [{ heading: "", body: "" }],
    });
    setEditingId(null);
    setIsAdding(false);
  }

  function updateKeyTerm(index: number, field: "term" | "definition", value: string) {
    const newKeyTerms = [...formData.keyTerms];
    newKeyTerms[index][field] = value;
    setFormData({ ...formData, keyTerms: newKeyTerms });
  }

  function addKeyTerm() {
    setFormData({ ...formData, keyTerms: [...formData.keyTerms, { term: "", definition: "" }] });
  }

  function removeKeyTerm(index: number) {
    setFormData({ ...formData, keyTerms: formData.keyTerms.filter((_, i) => i !== index) });
  }

  function updateSection(index: number, field: "heading" | "body", value: string) {
    const newSections = [...formData.sections];
    newSections[index][field] = value;
    setFormData({ ...formData, sections: newSections });
  }

  function addSection() {
    setFormData({ ...formData, sections: [...formData.sections, { heading: "", body: "" }] });
  }

  function removeSection(index: number) {
    setFormData({ ...formData, sections: formData.sections.filter((_, i) => i !== index) });
  }

  const filteredModules = modules.filter(
    (m) =>
      m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Quản lý Lý thuyết</h1>
          <p className="text-muted-foreground">Thêm, sửa, xoá các chương lý thuyết</p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setIsAdding(true);
          }}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Thêm chương
        </Button>
      </div>

      {isAdding && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              {editingId ? <Edit2 className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
              {editingId ? "Sửa chương" : "Thêm chương mới"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="chapter">Số chương</Label>
                  <Input
                    id="chapter"
                    type="number"
                    min="1"
                    value={formData.chapter}
                    onChange={(e) => setFormData({ ...formData, chapter: parseInt(e.target.value) || 1 })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">Slug (URL)</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="auto-generated-from-title"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Tiêu đề chương</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Nhập tiêu đề chương..."
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="summary">Tóm tắt</Label>
                <Textarea
                  id="summary"
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  placeholder="Tóm tắt ngắn gọn nội dung chương..."
                  rows={2}
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Nội dung chính</Label>
                  <Button type="button" variant="outline" size="sm" onClick={addSection}>
                    <Plus className="h-4 w-4 mr-1" /> Thêm mục
                  </Button>
                </div>
                {formData.sections.map((sec, idx) => (
                  <div key={idx} className="flex gap-2 items-start p-3 border rounded-lg bg-muted/30">
                    <div className="flex-1 space-y-2">
                      <Input
                        value={sec.heading}
                        onChange={(e) => updateSection(idx, "heading", e.target.value)}
                        placeholder="Tiêu đề mục..."
                      />
                      <Textarea
                        value={sec.body}
                        onChange={(e) => updateSection(idx, "body", e.target.value)}
                        placeholder="Nội dung..."
                        rows={2}
                      />
                    </div>
                    {formData.sections.length > 1 && (
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeSection(idx)}>
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Thuật ngữ trọng tâm</Label>
                  <Button type="button" variant="outline" size="sm" onClick={addKeyTerm}>
                    <Plus className="h-4 w-4 mr-1" /> Thêm thuật ngữ
                  </Button>
                </div>
                {formData.keyTerms.map((kt, idx) => (
                  <div key={idx} className="flex gap-2 items-start">
                    <Input
                      value={kt.term}
                      onChange={(e) => updateKeyTerm(idx, "term", e.target.value)}
                      placeholder="Thuật ngữ..."
                      className="flex-1"
                    />
                    <Input
                      value={kt.definition}
                      onChange={(e) => updateKeyTerm(idx, "definition", e.target.value)}
                      placeholder="Định nghĩa..."
                      className="flex-1"
                    />
                    {formData.keyTerms.length > 1 && (
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeKeyTerm(idx)}>
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Button type="submit">
                  <Check className="h-4 w-4 mr-1" /> {editingId ? "Cập nhật" : "Thêm mới"}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  <X className="h-4 w-4 mr-1" /> Huỷ
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Tìm kiếm chương..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Danh sách chương ({filteredModules.length})</CardTitle>
          <CardDescription>Tất cả chương lý thuyết trong hệ thống</CardDescription>
        </CardHeader>
        <CardContent>
          {loadingModules ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : filteredModules.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              {searchTerm ? "Không tìm thấy chương nào." : "Chưa có chương nào. Hãy thêm chương đầu tiên!"}
            </p>
          ) : (
            <div className="space-y-4">
              {filteredModules.map((m) => (
                <div
                  key={m.id}
                  className="flex items-start gap-4 p-4 rounded-lg border bg-card"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">Chương {m.chapter}</Badge>
                      <p className="font-medium">{m.title}</p>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{m.summary}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {m.keyTerms.slice(0, 3).map((kt, idx) => (
                        <span key={idx} className="rounded-md bg-muted px-2 py-1 text-[11px]">
                          {kt.term}
                        </span>
                      ))}
                      {m.keyTerms.length > 3 && (
                        <span className="text-xs text-muted-foreground">+{m.keyTerms.length - 3}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(m)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(m.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
