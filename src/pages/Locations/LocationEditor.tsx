import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";
import { locationsApi } from "../../api/client";
import { PageHeader, Card, Btn, Breadcrumb, Input, Textarea, Toggle, ArrayField, FAQField } from "../../components/Layout";
import toast from "react-hot-toast";

function slugify(t: string) { return t.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim(); }

const empty = { slug: "", service: "", serviceSlug: "", city: "", area: "", intro: "", whyChooseUs: [] as string[], nearbyLandmarks: [] as string[], faq: [] as { question: string; answer: string }[], metaTitle: "", metaDesc: "", isPublished: true };

export function LocationEditor() {
  const { id } = useParams();
  const isNew = !id || id === "new";
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [slugLocked, setSlugLocked] = useState(!isNew);

  useEffect(() => {
    if (!isNew) locationsApi.getAll().then((r) => {
      const l = r.data.data.find((x: any) => x._id === id);
      if (l) setForm(l);
    });
  }, [id, isNew]);

  const set = (k: string, v: unknown) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isNew) { await locationsApi.create(form); toast.success("Page created!"); }
      else { await locationsApi.update(id!, form); toast.success("Updated!"); }
      navigate("/locations");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Save failed");
    } finally { setSaving(false); }
  };

  return (
    <div>
      <Breadcrumb items={[{ label: "Dashboard", to: "/" }, { label: "Location Pages", to: "/locations" }, { label: isNew ? "New" : "Edit" }]} />
      <PageHeader title={isNew ? "New Location Page" : "Edit Location Page"} action={<Btn variant="secondary" onClick={() => navigate("/locations")}><ArrowLeft className="w-4 h-4" /> Back</Btn>} />
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 space-y-5">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Location Info</h2>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Service Name" value={form.service} onChange={(e) => set("service", e.target.value)} placeholder="e.g. Diabetology" required />
                <Input label="Service Slug" value={form.serviceSlug} onChange={(e) => set("serviceSlug", e.target.value)} placeholder="e.g. diabetes-management" />
                <Input label="City" value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="e.g. Kolhapur" required />
                <Input label="Area" value={form.area} onChange={(e) => set("area", e.target.value)} placeholder="e.g. Rankala" required />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-slate-300">URL Slug</label>
                  <button type="button" onClick={() => setSlugLocked(!slugLocked)} className="text-xs text-slate-500 hover:text-teal-400 cursor-pointer">{slugLocked ? "🔒 Unlock" : "🔓 Lock"}</button>
                </div>
                <Input value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="e.g. diabetologist-in-kolhapur" disabled={slugLocked} hint="Used as: /your-slug" />
              </div>
              <Textarea label="Intro Paragraph" value={form.intro} onChange={(e) => set("intro", e.target.value)} rows={5} placeholder="Location-specific intro with keyword focus" />
            </Card>
            <Card className="p-6 space-y-5">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Content</h2>
              <ArrayField label="Why Choose Us Points" values={form.whyChooseUs} onChange={(v) => set("whyChooseUs", v)} placeholder="e.g. Dr. Kakare — 10+ years experience" />
              <ArrayField label="Nearby Landmarks" values={form.nearbyLandmarks} onChange={(v) => set("nearbyLandmarks", v)} placeholder="e.g. Near Rankala Lake" />
            </Card>
            <Card className="p-6">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-5">FAQs</h2>
              <FAQField values={form.faq} onChange={(v) => set("faq", v)} />
            </Card>
            <Card className="p-6 space-y-5">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">SEO</h2>
              <Input label="Meta Title" value={form.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} maxLength={70} />
              <Textarea label="Meta Description" value={form.metaDesc} onChange={(e) => set("metaDesc", e.target.value)} maxLength={160} rows={3} />
            </Card>
          </div>
          <div>
            <Card className="p-5 space-y-4">
              <Toggle label="Published" checked={form.isPublished} onChange={(v) => set("isPublished", v)} />
              <Btn type="submit" disabled={saving} className="w-full justify-center">
                <Save className="w-4 h-4" /> {saving ? "Saving..." : isNew ? "Create" : "Save"}
              </Btn>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
