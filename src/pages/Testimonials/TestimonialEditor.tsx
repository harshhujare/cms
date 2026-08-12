import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft, Star } from "lucide-react";
import { testimonialsApi } from "../../api/client";
import { PageHeader, Card, Btn, Breadcrumb, Input, Textarea, Toggle } from "../../components/Layout";
import toast from "react-hot-toast";

const emptyForm = {
  name: "",
  rating: 5,
  quote: "",
  service: "General Care",
  date: new Date().toISOString().split("T")[0],
  isPublished: true,
};

export function TestimonialEditor() {
  const { id } = useParams();
  const isNew = !id || id === "new";
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isNew) {
      testimonialsApi.getAll().then((res) => {
        const t = res.data.data.find((t: any) => t._id === id);
        if (t) setForm({ ...t, date: new Date(t.date).toISOString().split("T")[0] });
      });
    }
  }, [id, isNew]);

  const set = (key: string, value: unknown) => setForm((p) => ({ ...p, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isNew) {
        await testimonialsApi.create(form);
        toast.success("Testimonial created!");
      } else {
        await testimonialsApi.update(id!, form);
        toast.success("Updated!");
      }
      navigate("/testimonials");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <Breadcrumb items={[{ label: "Dashboard", to: "/" }, { label: "Testimonials", to: "/testimonials" }, { label: isNew ? "New" : "Edit" }]} />
      <PageHeader title={isNew ? "Add Testimonial" : "Edit Testimonial"} action={<Btn variant="secondary" onClick={() => navigate("/testimonials")}><ArrowLeft className="w-4 h-4" /> Back</Btn>} />
      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <Card className="p-6 space-y-5">
              <Input label="Patient Name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Ramesh P." required />
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((r) => (
                    <button key={r} type="button" onClick={() => set("rating", r)} className="cursor-pointer">
                      <Star className={`w-7 h-7 transition-colors ${r <= form.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-700 hover:text-yellow-600"}`} />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-slate-400 self-center">{form.rating}/5</span>
                </div>
              </div>
              <Textarea label="Patient Quote" value={form.quote} onChange={(e) => set("quote", e.target.value)} placeholder="Patient's review text..." rows={4} required maxLength={1000} />
              <Input label="Service" value={form.service} onChange={(e) => set("service", e.target.value)} placeholder="e.g. Diabetes Management" />
              <Input label="Date" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} />
            </Card>
          </div>
          <div>
            <Card className="p-5 space-y-4">
              <Toggle label="Published" checked={form.isPublished} onChange={(v) => set("isPublished", v)} />
              <Btn type="submit" disabled={saving} className="w-full justify-center">
                <Save className="w-4 h-4" />
                {saving ? "Saving..." : isNew ? "Create" : "Save Changes"}
              </Btn>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
