import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Plus, Pencil, Trash2, GripVertical } from "lucide-react";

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

  const filteredItems = selectedCategory === "all"
    ? items : items.filter((i) => i.category_id === selectedCategory);

  // Category CRUD
  const saveCategory = async () => {
    if (!catForm.name.trim()) return;
    if (editingCat) {
      const { error } = await supabase.from("menu_categories")
        .update({ name: catForm.name, subtitle: catForm.subtitle || null })
        .eq("id", editingCat.id);
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Category updated" });
    } else {
      const { error } = await supabase.from("menu_categories")
        .insert({ name: catForm.name, subtitle: catForm.subtitle || null, sort_order: categories.length + 1 });
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Category created" });
    }
    setCatDialogOpen(false);
    setCatForm({ name: "", subtitle: "" });
    setEditingCat(null);
    fetchData();
  };

  const deleteCategory = async (id: string) => {
    const { error } = await supabase.from("menu_categories").delete().eq("id", id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Category deleted" });
    fetchData();
  };

  // Item CRUD
  const saveItem = async () => {
    if (!itemForm.name.trim() || !itemForm.category_id) return;
    const payload = {
      ...itemForm,
      price: Number(itemForm.price),
      image_url: itemForm.image_url || null,
      description: itemForm.description || null,
    };
    if (editingItem) {
      const { error } = await supabase.from("menu_items").update(payload).eq("id", editingItem.id);
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Item updated" });
    } else {
      const { error } = await supabase.from("menu_items")
        .insert({ ...payload, sort_order: items.length + 1 });
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Item added" });
    }
    setItemDialogOpen(false);
    setItemForm(emptyItem);
    setEditingItem(null);
    fetchData();
  };

  const deleteItem = async (id: string) => {
    const { error } = await supabase.from("menu_items").delete().eq("id", id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Item deleted" });
    fetchData();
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
    setEditingCat(cat);
    setCatForm({ name: cat.name, subtitle: cat.subtitle || "" });
    setCatDialogOpen(true);
  };

  if (loading) return <div className="py-10 text-center text-muted-foreground">Loading menu...</div>;

  return (
    <div className="space-y-6">
      {/* Categories section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-semibold text-foreground">Categories</h3>
          <Dialog open={catDialogOpen} onOpenChange={(o) => { setCatDialogOpen(o); if (!o) { setEditingCat(null); setCatForm({ name: "", subtitle: "" }); } }}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-saffron text-warm-brown hover:bg-gold">
                <Plus className="w-4 h-4 mr-1" /> Add Category
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingCat ? "Edit Category" : "New Category"}</DialogTitle>
                <DialogDescription>{editingCat ? "Update category details." : "Create a new menu category."}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Name</Label>
                  <Input value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} placeholder="e.g. Starters" />
                </div>
                <div>
                  <Label>Subtitle</Label>
                  <Input value={catForm.subtitle} onChange={(e) => setCatForm({ ...catForm, subtitle: e.target.value })} placeholder="e.g. Begin your culinary journey" />
                </div>
                <Button onClick={saveCategory} className="w-full bg-saffron text-warm-brown hover:bg-gold">{editingCat ? "Update" : "Create"}</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <div key={cat.id} className="flex items-center gap-1 bg-muted rounded-full pl-4 pr-1 py-1 text-sm font-body">
              <span className="text-foreground">{cat.name}</span>
              <button onClick={() => openEditCat(cat)} className="p-1 hover:bg-accent rounded-full"><Pencil className="w-3 h-3" /></button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <button className="p-1 hover:bg-destructive/10 rounded-full text-destructive"><Trash2 className="w-3 h-3" /></button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete "{cat.name}"?</AlertDialogTitle>
                    <AlertDialogDescription>This will also delete all items in this category.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => deleteCategory(cat.id)} className="bg-destructive text-destructive-foreground">Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ))}
        </div>
      </div>

      {/* Items section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h3 className="font-display text-lg font-semibold text-foreground">Menu Items</h3>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40 h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <Dialog open={itemDialogOpen} onOpenChange={(o) => { setItemDialogOpen(o); if (!o) { setEditingItem(null); setItemForm(emptyItem); } }}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-saffron text-warm-brown hover:bg-gold">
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
                    <SelectContent>
                      {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Name</Label>
                  <Input value={itemForm.name} onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })} placeholder="Dish name" />
                </div>
                <div>
                  <Label>Description</Label>
                  <Input value={itemForm.description || ""} onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })} placeholder="Short description" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Price (₹)</Label>
                    <Input type="number" value={itemForm.price} onChange={(e) => setItemForm({ ...itemForm, price: Number(e.target.value) })} />
                  </div>
                  <div>
                    <Label>Image URL</Label>
                    <Input value={itemForm.image_url || ""} onChange={(e) => setItemForm({ ...itemForm, image_url: e.target.value })} placeholder="https://..." />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Switch checked={itemForm.is_veg} onCheckedChange={(v) => setItemForm({ ...itemForm, is_veg: v })} />
                    <Label>Vegetarian</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch checked={itemForm.is_spicy} onCheckedChange={(v) => setItemForm({ ...itemForm, is_spicy: v })} />
                    <Label>Spicy</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch checked={itemForm.is_bestseller} onCheckedChange={(v) => setItemForm({ ...itemForm, is_bestseller: v })} />
                    <Label>Bestseller</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch checked={itemForm.is_available} onCheckedChange={(v) => setItemForm({ ...itemForm, is_available: v })} />
                    <Label>Available</Label>
                  </div>
                </div>
                <Button onClick={saveItem} className="w-full bg-saffron text-warm-brown hover:bg-gold">{editingItem ? "Update" : "Add Item"}</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-2">
          {filteredItems.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">No items found</p>
          ) : filteredItems.map((item) => {
            const cat = categories.find((c) => c.id === item.category_id);
            return (
              <div key={item.id} className={`flex items-center gap-4 p-3 rounded-lg border border-border/50 ${!item.is_available ? 'opacity-50' : ''} bg-card`}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display font-semibold text-sm text-foreground">{item.name}</span>
                    {item.is_veg ? (
                      <span className="w-3 h-3 rounded-sm border-2 border-green-600 flex items-center justify-center"><span className="w-1 h-1 rounded-full bg-green-600" /></span>
                    ) : (
                      <span className="w-3 h-3 rounded-sm border-2 border-spice-red flex items-center justify-center"><span className="w-1 h-1 rounded-full bg-spice-red" /></span>
                    )}
                    {!item.is_available && <span className="text-[10px] bg-destructive/10 text-destructive px-1.5 py-0.5 rounded font-body">Sold Out</span>}
                    {item.is_bestseller && <span className="text-[10px] bg-saffron/10 text-saffron px-1.5 py-0.5 rounded font-body">Bestseller</span>}
                  </div>
                  <p className="text-xs text-muted-foreground font-body">{cat?.name} · ₹{item.price}</p>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Switch checked={item.is_available} onCheckedChange={() => toggleAvailability(item)} />
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEditItem(item)}>
                    <Pencil className="w-3.5 h-3.5" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10">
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
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AdminMenuManager;
