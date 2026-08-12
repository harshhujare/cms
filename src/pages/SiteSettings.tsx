import { useEffect, useState } from "react";
import { settingsApi, uploadApi } from "../api/client";
import { PageHeader, Card, Btn, Input, Textarea } from "../components/Layout";
import { Save, Upload } from "lucide-react";
import toast from "react-hot-toast";

function ImageField({ label, value, folder, onSave }: { label: string; value: string; folder: string; onSave: (url: string) => void }) {
  const [uploading, setUploading] = useState(false);
  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadApi.uploadImage(file, folder);
      onSave(res.data.data.url);
      toast.success("Image uploaded");
    } catch { toast.error("Upload failed"); }
    finally { setUploading(false); }
  };
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
      <div className="flex gap-3 items-center">
        {value ? (
          <img src={value} alt={label} className="w-16 h-16 object-cover rounded-lg border border-slate-700 flex-shrink-0" />
        ) : (
          <div className="w-16 h-16 bg-slate-800 rounded-lg border border-dashed border-slate-700 flex-shrink-0" />
        )}
        <div>
          <input type="file" accept="image/*" onChange={handleFile} id={`img-${label}`} className="hidden" />
          <label htmlFor={`img-${label}`} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs bg-slate-700 hover:bg-slate-600 text-slate-100 cursor-pointer">
            <Upload className="w-3 h-3" /> {uploading ? "Uploading..." : value ? "Change" : "Upload"}
          </label>
          {value && <p className="text-xs text-slate-600 mt-1 truncate max-w-[180px]">{value.split("/").pop()}</p>}
        </div>
      </div>
    </div>
  );
}

export function SiteSettingsPage() {
  const [settings, setSettings] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsApi.get().then((r) => setSettings(r.data.data));
  }, []);

  const set = (path: string, value: unknown) => {
    setSettings((prev: any) => {
      const keys = path.split(".");
      const copy = { ...prev };
      let cur: any = copy;
      for (let i = 0; i < keys.length - 1; i++) {
        cur[keys[i]] = { ...cur[keys[i]] };
        cur = cur[keys[i]];
      }
      cur[keys[keys.length - 1]] = value;
      return copy;
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await settingsApi.update(settings);
      toast.success("Settings saved!");
    } catch { toast.error("Save failed"); }
    finally { setSaving(false); }
  };

  if (!settings) return <div className="flex justify-center py-16"><div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <PageHeader title="Site Settings" description="Global hospital information, images, and SEO configuration"
        action={<Btn onClick={handleSave} disabled={saving}><Save className="w-4 h-4" />{saving ? "Saving..." : "Save All Settings"}</Btn>}
      />

      <div className="space-y-6">
        {/* General */}
        <Card className="p-6 space-y-4">
          <h2 className="text-sm font-semibold text-teal-400 uppercase tracking-wide">General</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Hospital Name" value={settings.hospitalName || ""} onChange={(e) => set("hospitalName", e.target.value)} />
            <Input label="Tagline" value={settings.tagline || ""} onChange={(e) => set("tagline", e.target.value)} />
            <Input label="Main Phone" value={settings.phone || ""} onChange={(e) => set("phone", e.target.value)} placeholder="+91 98765 43210" />
            <Input label="Emergency Phone" value={settings.emergencyPhone || ""} onChange={(e) => set("emergencyPhone", e.target.value)} />
            <Input label="Email" value={settings.email || ""} onChange={(e) => set("email", e.target.value)} />
            <Input label="Opening Hours" value={settings.openingHours || ""} onChange={(e) => set("openingHours", e.target.value)} placeholder="24 Hours, 7 Days a Week" />
          </div>
        </Card>

        {/* Address */}
        <Card className="p-6 space-y-4">
          <h2 className="text-sm font-semibold text-teal-400 uppercase tracking-wide">Address</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Street / Location Description" value={settings.address?.street || ""} onChange={(e) => set("address.street", e.target.value)} className="sm:col-span-2" />
            <Input label="Area / Locality" value={settings.address?.area || ""} onChange={(e) => set("address.area", e.target.value)} />
            <Input label="City" value={settings.address?.city || ""} onChange={(e) => set("address.city", e.target.value)} />
            <Input label="State" value={settings.address?.state || ""} onChange={(e) => set("address.state", e.target.value)} />
            <Input label="Pincode" value={settings.address?.pincode || ""} onChange={(e) => set("address.pincode", e.target.value)} />
          </div>
        </Card>

        {/* Maps */}
        <Card className="p-6 space-y-4">
          <h2 className="text-sm font-semibold text-teal-400 uppercase tracking-wide">Google Maps</h2>
          <Textarea label="Maps Embed URL (paste the src from Google Maps embed code)" value={settings.googleMapsEmbedUrl || ""} onChange={(e) => set("googleMapsEmbedUrl", e.target.value)} rows={2} placeholder="https://www.google.com/maps/embed?pb=..." />
          <Input label="Directions URL (google.com/maps link)" value={settings.googleMapsDirectionsUrl || ""} onChange={(e) => set("googleMapsDirectionsUrl", e.target.value)} />
        </Card>

        {/* Social */}
        <Card className="p-6 space-y-4">
          <h2 className="text-sm font-semibold text-teal-400 uppercase tracking-wide">Social Links</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <Input label="Facebook" value={settings.socialLinks?.facebook || ""} onChange={(e) => set("socialLinks.facebook", e.target.value)} placeholder="https://facebook.com/..." />
            <Input label="Instagram" value={settings.socialLinks?.instagram || ""} onChange={(e) => set("socialLinks.instagram", e.target.value)} placeholder="https://instagram.com/..." />
            <Input label="YouTube" value={settings.socialLinks?.youtube || ""} onChange={(e) => set("socialLinks.youtube", e.target.value)} placeholder="https://youtube.com/..." />
          </div>
        </Card>

        {/* SEO */}
        <Card className="p-6 space-y-4">
          <h2 className="text-sm font-semibold text-teal-400 uppercase tracking-wide">SEO</h2>
          <Input label="Website Base URL" value={settings.seo?.baseUrl || ""} onChange={(e) => set("seo.baseUrl", e.target.value)} placeholder="https://sunshinehospitalkolhapur.in" />
          <ImageField label="Default OG Image (1200×630)" value={settings.seo?.defaultOgImage || ""} folder="og" onSave={(url) => set("seo.defaultOgImage", url)} />
        </Card>

        {/* Images */}
        <Card className="p-6 space-y-5">
          <h2 className="text-sm font-semibold text-teal-400 uppercase tracking-wide">Website Images</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ImageField label="Hero Main Image" value={settings.heroImages?.main || ""} folder="hero" onSave={(url) => set("heroImages.main", url)} />
            <ImageField label="Doctor Portrait" value={settings.heroImages?.doctor || ""} folder="doctor" onSave={(url) => set("heroImages.doctor", url)} />
            <ImageField label="Facility — Clean Room" value={settings.facilityImages?.clean || ""} folder="facilities" onSave={(url) => set("facilityImages.clean", url)} />
            <ImageField label="Facility — Accessibility" value={settings.facilityImages?.wheelchair || ""} folder="facilities" onSave={(url) => set("facilityImages.wheelchair", url)} />
            <ImageField label="Facility — Staff" value={settings.facilityImages?.staff || ""} folder="facilities" onSave={(url) => set("facilityImages.staff", url)} />
          </div>
        </Card>

        {/* Rating & Stats */}
        <Card className="p-6 space-y-4">
          <h2 className="text-sm font-semibold text-teal-400 uppercase tracking-wide">Rating & Stats</h2>
          <div className="grid grid-cols-3 gap-4">
            <Input label="Rating Value" type="number" step="0.1" min="1" max="5" value={settings.aggregateRating?.ratingValue || ""} onChange={(e) => set("aggregateRating.ratingValue", parseFloat(e.target.value))} />
            <Input label="Review Count" type="number" value={settings.aggregateRating?.reviewCount || ""} onChange={(e) => set("aggregateRating.reviewCount", parseInt(e.target.value))} />
            <Input label="Rating Source" value={settings.aggregateRating?.source || ""} onChange={(e) => set("aggregateRating.source", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">Homepage Stats (4 items)</label>
            <div className="grid sm:grid-cols-2 gap-3">
              {(settings.stats || []).map((stat: any, i: number) => (
                <div key={i} className="flex gap-2">
                  <Input value={stat.value} onChange={(e) => { const s = [...settings.stats]; s[i] = { ...s[i], value: e.target.value }; set("stats", s); }} placeholder="4.8★" className="w-28" />
                  <Input value={stat.label} onChange={(e) => { const s = [...settings.stats]; s[i] = { ...s[i], label: e.target.value }; set("stats", s); }} placeholder="Patient Rating" className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="flex justify-end">
          <Btn onClick={handleSave} disabled={saving}>
            <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save All Settings"}
          </Btn>
        </div>
      </div>
    </div>
  );
}
