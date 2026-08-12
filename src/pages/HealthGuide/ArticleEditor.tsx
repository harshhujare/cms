import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";
import { healthGuideApi } from "../../api/client";
import { PageHeader, Card, Btn, Breadcrumb, Input, Textarea, Toggle, ArrayField, FAQField } from "../../components/Layout";
import toast from "react-hot-toast";

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
}

const empty = {
  slug: "", term: "", title: "", intro: "", definition: "",
  types: [] as string[], symptoms: [] as string[], causes: [] as string[],
  treatment: [] as string[], prevention: [] as string[],
  whenToSeeDoctor: "", faq: [] as { question: string; answer: string }[],
  relatedServices: [] as string[], metaTitle: "", metaDesc: "", isPublished: true,
};

export function ArticleEditor() {
  const { id } = useParams();
  const isNew = !id || id === "new";
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(!isNew);
  const [slugLocked, setSlugLocked] = useState(!isNew);

  useEffect(() => {
    if (!isNew) {
      healthGuideApi.getAll().then((r) => {
        const a = r.data.data.find((x: any) => x._id === id);
        if (a) setForm(a);
        setLoading(false);
      });
    }
  }, [id, isNew]);

  const set = (key: string, v: unknown) => setForm((p) => ({ ...p, [key]: v }));

  const handleTermChange = (v: string) => {
    set("term", v);
    if (!slugLocked) set("slug", slugify(v));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isNew) { await healthGuideApi.create(form); toast.success("Article created!"); }
      else { await healthGuideApi.update(id!, form); toast.success("Updated!"); }
      navigate("/health-guide");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Save failed");
    } finally { setSaving(false); }
  };

  if (loading) return <div className="flex justify-center py-12"><div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <Breadcrumb items={[{ label: "Dashboard", to: "/" }, { label: "Health Guide", to: "/health-guide" }, { label: isNew ? "New Article" : form.term || "Edit" }]} />
      <PageHeader title={isNew ? "New Article" : "Edit Article"} action={<Btn variant="secondary" onClick={() => navigate("/health-guide")}><ArrowLeft className="w-4 h-4" /> Back</Btn>} />
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 space-y-5">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Basic Info</h2>
              <Input label="Medical Term" value={form.term} onChange={(e) => handleTermChange(e.target.value)} placeholder="e.g. Diabetes" required />
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-slate-300">Slug</label>
                  <button type="button" onClick={() => setSlugLocked(!slugLocked)} className="text-xs text-slate-500 hover:text-teal-400 cursor-pointer">{slugLocked ? "🔒 Unlock" : "🔓 Lock"}</button>
                </div>
                <Input value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="auto-generated" disabled={slugLocked} hint="/health-guide/your-slug" />
              </div>
              <Input label="Page Title" value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. What is Diabetes? — Causes, Symptoms & Treatment" required />
              <Textarea label="Intro Paragraph" value={form.intro} onChange={(e) => set("intro", e.target.value)} rows={3} />
              <Textarea label="Medical Definition" value={form.definition} onChange={(e) => set("definition", e.target.value)} rows={4} />
            </Card>
            <Card className="p-6 space-y-6">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Clinical Content</h2>
              <ArrayField label="Types" values={form.types} onChange={(v) => set("types", v)} placeholder="e.g. Type 1 Diabetes" />
              <ArrayField label="Symptoms" values={form.symptoms} onChange={(v) => set("symptoms", v)} placeholder="e.g. Excessive thirst" />
              <ArrayField label="Causes & Risk Factors" values={form.causes} onChange={(v) => set("causes", v)} placeholder="e.g. Insulin deficiency" />
              <ArrayField label="Treatment Options" values={form.treatment} onChange={(v) => set("treatment", v)} placeholder="e.g. Blood glucose monitoring" />
              <ArrayField label="Prevention Tips" values={form.prevention} onChange={(v) => set("prevention", v)} placeholder="e.g. Maintain healthy weight" />
              <Textarea label="When to See a Doctor" value={form.whenToSeeDoctor} onChange={(e) => set("whenToSeeDoctor", e.target.value)} rows={3} />
            </Card>
            <Card className="p-6">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-5">FAQs (for Google rich results)</h2>
              <FAQField values={form.faq} onChange={(v) => set("faq", v)} />
            </Card>
            <Card className="p-6 space-y-5">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">SEO</h2>
              <Input label="Meta Title" value={form.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} maxLength={70} placeholder="Max 70 chars" />
              <Textarea label="Meta Description" value={form.metaDesc} onChange={(e) => set("metaDesc", e.target.value)} maxLength={160} rows={3} placeholder="Max 160 chars" />
            </Card>
          </div>
          <div>
            <Card className="p-5 space-y-4">
              <Toggle label="Published" checked={form.isPublished} onChange={(v) => set("isPublished", v)} />
              <Btn type="submit" disabled={saving} className="w-full justify-center">
                <Save className="w-4 h-4" /> {saving ? "Saving..." : isNew ? "Create Article" : "Save Changes"}
              </Btn>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
