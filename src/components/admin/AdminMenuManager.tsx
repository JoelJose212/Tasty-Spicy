import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Plus, Pencil, Trash2, Flame, Leaf, Star, Search } from "lucide-react";
import ImageUpload from "@/components/admin/ImageUpload";

type Category = { id: string; name: string; subtitle: string | null; sort_order: number };
type MenuItem = {
  id: string; category_id: string; name: string; description: string | null;
  price: number; image_url: string | null; is_veg: boolean; is_spicy: boolean;
  is_bestseller: boolean; is_available: boolean; sort_order: number;
};

const emptyItem: Omit<MenuItem, "id" | "sort_order"> = {
  category_id: "", name: "", description: "", price: 0,
  image_url: "", is_veg: false, is_spicy: false, is_bestseller: false, is_available: true,
};

const AdminMenuManager = () => {
  const { toast } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [itemDialogOpen, setItemDialogOpen] = useState(false);
  const [catDialogOpen, setCatDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [itemForm, setItemForm] = useState(emptyItem);
  const [catForm, setCatForm] = useState({ name: "", subtitle: "" });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const [{ data: cats }, { data: menuItems }] = await Promise.all([
      supabase.from("menu_categories").select("*").order("sort_order"),
      supabase.from("menu_items").select("*").order("sort_order"),
    ]);
    setCategories((cats as unknown as Category[]) || []);
    setItems((menuItems as unknown as MenuItem[]) || []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const filteredItems = items
    .filter((i) => selectedCategory === "all" || i.category_id === selectedCategory)
    .filter((i) => !searchQuery || i.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const saveCategory = async () => {
    if (!catForm.name.trim()) return;
    if (editingCat) {
      const { error } = await supabase.from("menu_categories").update({ name: catForm.name, subtitle: catForm.subtitle || null }).eq("id", editingCat.id);
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Category updated" });
    } else {
      const { error } = await supabase.from("menu_categories").insert({ name: catForm.name, subtitle: catForm.subtitle || null, sort_order: categories.length + 1 });
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Category created" });
    }
    setCatDialogOpen(false); setCatForm({ name: "", subtitle: "" }); setEditingCat(null); fetchData();
  };

  const deleteCategory = async (id: string) => {
    const { error } = await supabase.from("menu_categories").delete().eq("id", id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Category deleted" }); fetchData();
  };

  const saveItem = async () => {
    if (!itemForm.name.trim() || !itemForm.category_id) return;
    const payload = { ...itemForm, price: Number(itemForm.price), image_url: itemForm.image_url || null, description: itemForm.description || null };
    if (editingItem) {
      const { error } = await supabase.from("menu_items").update(payload).eq("id", editingItem.id);
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Item updated" });
    } else {
      const { error } = await supabase.from("menu_items").insert({ ...payload, sort_order: items.length + 1 });
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Item added" });
    }
    setItemDialogOpen(false); setItemForm(emptyItem); setEditingItem(null); fetchData();
  };

  const deleteItem = async (id: string) => {
    const { error } = await supabase.from("menu_items").delete().eq("id", id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Item deleted" }); fetchData();
  };

  const toggleAvailability = async (item: MenuItem) => {
    await supabase.from("menu_items").update({ is_available: !item.is_available }).eq("id", item.id);
    fetchData();
  };

  const openEditItem = (item: MenuItem) => {
    setEditingItem(item);
    setItemForm({
      category_id: item.category_id, name: item.name, description: item.description || "",
      price: item.price, image_url: item.image_url || "", is_veg: item.is_veg,
      is_spicy: item.is_spicy, is_bestseller: item.is_bestseller, is_available: item.is_available,
    });
    setItemDialogOpen(true);
  };

  const openEditCat = (cat: Category) => {
    setEditingCat(cat); setCatForm({ name: cat.name, subtitle: cat.subtitle || "" }); setCatDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => <div key={i} className="h-16 rounded-xl bg-muted animate-pulse" />)}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-base font-semibold text-foreground">Categories</h3>
          <Dialog open={catDialogOpen} onOpenChange={(o) => { setCatDialogOpen(o); if (!o) { setEditingCat(null); setCatForm({ name: "", subtitle: "" }); } }}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline" className="rounded-lg text-xs">
                <Plus className="w-3.5 h-3.5 mr-1" /> Add
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingCat ? "Edit Category" : "New Category"}</DialogTitle>
                <DialogDescription>{editingCat ? "Update category details." : "Create a new menu category."}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div><Label>Name</Label><Input value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} placeholder="e.g. Starters" /></div>
                <div><Label>Subtitle</Label><Input value={catForm.subtitle} onChange={(e) => setCatForm({ ...catForm, subtitle: e.target.value })} placeholder="e.g. Begin your culinary journey" /></div>
                <Button onClick={saveCategory} className="w-full bg-saffron text-warm-brown hover:bg-gold">{editingCat ? "Update" : "Create"}</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs font-body transition-all ${
              selectedCategory === "all"
                ? "bg-saffron text-warm-brown shadow-sm font-semibold"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            All ({items.length})
          </button>
          {categories.map((cat) => {
            const count = items.filter((i) => i.category_id === cat.id).length;
            const isActive = selectedCategory === cat.id;
            return (
              <div key={cat.id} className="flex items-center gap-0.5">
                <button
                  onClick={() => setSelectedCategory(isActive ? "all" : cat.id)}
                  className={`px-4 py-2 rounded-l-xl text-xs font-body transition-all ${
                    isActive
                      ? "bg-saffron text-warm-brown shadow-sm font-semibold"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {cat.name} ({count})
                </button>
                <button onClick={() => openEditCat(cat)} className="px-1.5 py-2 bg-muted hover:bg-accent rounded-r-xl transition-colors">
                  <Pencil className="w-3 h-3 text-muted-foreground" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Search + Add Item */}
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search menu items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-xl"
          />
        </div>
        <Dialog open={itemDialogOpen} onOpenChange={(o) => { setItemDialogOpen(o); if (!o) { setEditingItem(null); setItemForm(emptyItem); } }}>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-saffron text-warm-brown hover:bg-gold rounded-lg">
              <Plus className="w-4 h-4 mr-1" /> Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingItem ? "Edit Item" : "New Menu Item"}</DialogTitle>
              <DialogDescription>{editingItem ? "Update menu item details." : "Add a new dish to the menu."}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Category</Label>
                <Select value={itemForm.category_id} onValueChange={(v) => setItemForm({ ...itemForm, category_id: v })}>
                  <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>{categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label>Name</Label><Input value={itemForm.name} onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })} placeholder="Dish name" /></div>
              <div><Label>Description</Label><Input value={itemForm.description || ""} onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })} placeholder="Short description" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Price (₹)</Label><Input type="number" value={itemForm.price} onChange={(e) => setItemForm({ ...itemForm, price: Number(e.target.value) })} /></div>
                <div><Label>Image URL</Label><Input value={itemForm.image_url || ""} onChange={(e) => setItemForm({ ...itemForm, image_url: e.target.value })} placeholder="https://..." /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2"><Switch checked={itemForm.is_veg} onCheckedChange={(v) => setItemForm({ ...itemForm, is_veg: v })} /><Label>Vegetarian</Label></div>
                <div className="flex items-center gap-2"><Switch checked={itemForm.is_spicy} onCheckedChange={(v) => setItemForm({ ...itemForm, is_spicy: v })} /><Label>Spicy</Label></div>
                <div className="flex items-center gap-2"><Switch checked={itemForm.is_bestseller} onCheckedChange={(v) => setItemForm({ ...itemForm, is_bestseller: v })} /><Label>Bestseller</Label></div>
                <div className="flex items-center gap-2"><Switch checked={itemForm.is_available} onCheckedChange={(v) => setItemForm({ ...itemForm, is_available: v })} /><Label>Available</Label></div>
              </div>
              <Button onClick={saveItem} className="w-full bg-saffron text-warm-brown hover:bg-gold">{editingItem ? "Update" : "Add Item"}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Items Grid */}
      <AnimatePresence mode="popLayout">
        {filteredItems.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-12 font-body">No items found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredItems.map((item, i) => {
              const cat = categories.find((c) => c.id === item.category_id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.02 }}
                  className={`flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-card hover:shadow-warm transition-all duration-200 group ${!item.is_available ? "opacity-50" : ""}`}
                >
                  {/* Thumbnail */}
                  {item.image_url && (
                    <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                      <img src={item.image_url} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                      <span className="font-display font-semibold text-sm text-foreground">{item.name}</span>
                      {item.is_veg ? (
                        <Leaf className="w-3.5 h-3.5 text-green-600" />
                      ) : (
                        <span className="w-3 h-3 rounded-sm border-2 border-spice-red flex items-center justify-center"><span className="w-1 h-1 rounded-full bg-spice-red" /></span>
                      )}
                      {item.is_spicy && <Flame className="w-3.5 h-3.5 text-spice-red" />}
                      {item.is_bestseller && <Star className="w-3.5 h-3.5 text-saffron fill-saffron" />}
                      {!item.is_available && <Badge variant="outline" className="text-[9px] border-destructive/30 text-destructive bg-destructive/5">Sold Out</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground font-body">{cat?.name} · <span className="text-saffron font-semibold">₹{item.price}</span></p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity">
                    <Switch checked={item.is_available} onCheckedChange={() => toggleAvailability(item)} />
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => openEditItem(item)}>
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10 rounded-lg">
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete "{item.name}"?</AlertDialogTitle>
                          <AlertDialogDescription>This item will be permanently removed from the menu.</AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => deleteItem(item.id)} className="bg-destructive text-destructive-foreground">Delete</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminMenuManager;
