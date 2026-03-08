import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Plus, Pencil, Trash2, ChefHat, Award } from "lucide-react";
import ImageUpload from "@/components/admin/ImageUpload";

type Chef = {
  id: string; name: string; role: string; specialty: string | null;
  experience: string | null; image_url: string | null; is_active: boolean; sort_order: number;
};

const emptyChef = { name: "", role: "", specialty: "", experience: "", image_url: "", is_active: true };

const AdminChefManager = () => {
  const { toast } = useToast();
  const [chefs, setChefs] = useState<Chef[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Chef | null>(null);
  const [form, setForm] = useState(emptyChef);
  const [loading, setLoading] = useState(true);

  const fetchChefs = async () => {
    setLoading(true);
    const { data } = await supabase.from("chefs").select("*").order("sort_order");
    setChefs((data as unknown as Chef[]) || []);
    setLoading(false);
  };

  useEffect(() => { fetchChefs(); }, []);

  const saveChef = async () => {
    if (!form.name.trim() || !form.role.trim()) return;
    const payload = {
      name: form.name, role: form.role, specialty: form.specialty || null,
      experience: form.experience || null, image_url: form.image_url || null, is_active: form.is_active,
    };
    if (editing) {
      const { error } = await supabase.from("chefs").update(payload).eq("id", editing.id);
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Chef updated" });
    } else {
      const { error } = await supabase.from("chefs").insert({ ...payload, sort_order: chefs.length + 1 });
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Chef added" });
    }
    setDialogOpen(false);
    setForm(emptyChef);
    setEditing(null);
    fetchChefs();
  };

  const deleteChef = async (id: string) => {
    await supabase.from("chefs").delete().eq("id", id);
    toast({ title: "Chef removed" });
    fetchChefs();
  };

  const toggleActive = async (chef: Chef) => {
    await supabase.from("chefs").update({ is_active: !chef.is_active }).eq("id", chef.id);
    fetchChefs();
  };

  const openEdit = (chef: Chef) => {
    setEditing(chef);
    setForm({
      name: chef.name, role: chef.role, specialty: chef.specialty || "",
      experience: chef.experience || "", image_url: chef.image_url || "", is_active: chef.is_active,
    });
    setDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-48 rounded-xl bg-muted animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">Chef Profiles</h3>
          <p className="text-muted-foreground font-body text-xs">{chefs.length} team members</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) { setEditing(null); setForm(emptyChef); } }}>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-saffron text-warm-brown hover:bg-gold rounded-lg">
              <Plus className="w-4 h-4 mr-1" /> Add Chef
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Chef" : "New Chef"}</DialogTitle>
              <DialogDescription>{editing ? "Update chef profile details." : "Add a new chef to the team."}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Chef name" /></div>
              <div><Label>Role</Label><Input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. Head Chef" /></div>
              <div><Label>Specialty</Label><Input value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} placeholder="e.g. North Indian Cuisine" /></div>
              <div><Label>Experience</Label><Input value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="e.g. 18 years" /></div>
              <div><Label>Image URL</Label><Input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." /></div>
              <div className="flex items-center gap-2">
                <Switch checked={form.is_active} onCheckedChange={(v) => setForm({ ...form, is_active: v })} />
                <Label>Active</Label>
              </div>
              <Button onClick={saveChef} className="w-full bg-saffron text-warm-brown hover:bg-gold">{editing ? "Update" : "Add Chef"}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {chefs.map((chef, i) => (
          <motion.div
            key={chef.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-warm transition-all duration-300 group ${!chef.is_active ? "opacity-50" : ""}`}
          >
            {/* Chef avatar area */}
            <div className="h-3 bg-gradient-to-r from-saffron via-gold to-turmeric" />
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-saffron/15 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    {chef.image_url ? (
                      <img src={chef.image_url} alt={chef.name} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <ChefHat className="w-5 h-5 text-saffron" />
                    )}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground">{chef.name}</p>
                    <p className="text-saffron font-body text-xs font-medium">{chef.role}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg" onClick={() => openEdit(chef)}>
                    <Pencil className="w-3 h-3" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive rounded-lg"><Trash2 className="w-3 h-3" /></Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Remove {chef.name}?</AlertDialogTitle>
                        <AlertDialogDescription>This chef will be permanently removed from the team.</AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deleteChef(chef.id)} className="bg-destructive text-destructive-foreground">Remove</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>

              {chef.specialty && (
                <div className="flex items-center gap-1.5 mb-1">
                  <Award className="w-3 h-3 text-gold" />
                  <p className="text-muted-foreground font-body text-xs">{chef.specialty}</p>
                </div>
              )}
              {chef.experience && (
                <p className="text-muted-foreground font-body text-xs mb-3">{chef.experience} of experience</p>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-border/50">
                <div className="flex items-center gap-2">
                  <Switch checked={chef.is_active} onCheckedChange={() => toggleActive(chef)} />
                  <span className="text-xs font-body text-muted-foreground">{chef.is_active ? "Active" : "Inactive"}</span>
                </div>
                <div className={`w-2 h-2 rounded-full ${chef.is_active ? "bg-green-500" : "bg-muted-foreground"}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminChefManager;
