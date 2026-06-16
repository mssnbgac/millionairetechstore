import { useState, useEffect, useRef } from "react";
import {
  collection, addDoc, updateDoc, deleteDoc, doc,
  onSnapshot, serverTimestamp, query, orderBy,
} from "firebase/firestore";
import {
  ref, uploadBytesResumable, getDownloadURL, deleteObject,
} from "firebase/storage";
import { db, storage } from "../lib/firebase";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Card, CardContent, CardHeader, CardTitle,
} from "../components/ui/card";
import {
  Package, MessageSquare, Trash2, Pencil, Plus,
  Upload, X, CheckCircle2, Clock, Eye,
} from "lucide-react";
import { toast } from "sonner";

// ── Types ─────────────────────────────────────────────────────────────────────
interface AdminProduct {
  id?: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  brand: string;
  description: string;
  image: string;
  inStock: boolean;
  stockCount: number;
  isOnSale: boolean;
  rating: number;
  reviewCount: number;
}

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: { seconds: number } | null;
  read: boolean;
}

const EMPTY_PRODUCT: Omit<AdminProduct, "id"> = {
  name: "", price: 0, originalPrice: 0, category: "", brand: "",
  description: "", image: "", inStock: true, stockCount: 0,
  isOnSale: false, rating: 0, reviewCount: 0,
};

const CATEGORIES = [
  "Audio", "Cameras", "Laptops", "Smartphones", "Tablets", "Wearables", "Other",
];

// ── Simple auth gate ──────────────────────────────────────────────────────────
const ADMIN_PASSWORD = "techstore2025";

function AdminAuth({ onAuth }: { onAuth: () => void }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);
  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) { onAuth(); }
    else { setErr(true); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader><CardTitle className="flex items-center gap-2"><Package className="h-5 w-5" /> Admin Access</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handle} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="pw">Password</Label>
              <Input id="pw" type="password" value={pw}
                onChange={(e) => { setPw(e.target.value); setErr(false); }}
                placeholder="Enter admin password" autoFocus />
              {err && <p className="text-xs text-destructive">Incorrect password</p>}
            </div>
            <Button type="submit" className="w-full">Enter</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// ── Product form ──────────────────────────────────────────────────────────────
function ProductForm({
  initial, onSave, onCancel,
}: {
  initial?: AdminProduct;
  onSave: (p: Omit<AdminProduct, "id">, imageFile?: File) => Promise<void>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Omit<AdminProduct, "id">>(
    initial ? { ...initial } : { ...EMPTY_PRODUCT }
  );
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>(initial?.image ?? "");
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const set = (k: keyof typeof form, v: unknown) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category) {
      toast.error("Name, price and category are required.");
      return;
    }
    setSaving(true);
    await onSave(form, imageFile ?? undefined);
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Image upload */}
      <div className="space-y-2">
        <Label>Product Image</Label>
        <div
          className="border-2 border-dashed rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer hover:bg-muted/30 transition-colors"
          onClick={() => fileRef.current?.click()}
        >
          {preview ? (
            <img src={preview} alt="preview" className="w-full max-h-48 object-contain rounded-lg" />
          ) : (
            <>
              <Upload className="h-8 w-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Click to upload image</p>
            </>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
        {preview && (
          <p className="text-xs text-muted-foreground truncate">
            Or use URL: <Input className="mt-1" placeholder="https://..." value={form.image}
              onChange={(e) => { set("image", e.target.value); setPreview(e.target.value); }} />
          </p>
        )}
        {!preview && (
          <Input placeholder="Or paste image URL" value={form.image}
            onChange={(e) => { set("image", e.target.value); setPreview(e.target.value); }} />
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Product Name *</Label>
          <Input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. iPhone 15 Pro" />
        </div>
        <div className="space-y-1.5">
          <Label>Brand</Label>
          <Input value={form.brand} onChange={(e) => set("brand", e.target.value)} placeholder="e.g. Apple" />
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label>Price ($) *</Label>
          <Input type="number" min="0" step="0.01" value={form.price || ""}
            onChange={(e) => set("price", parseFloat(e.target.value) || 0)} />
        </div>
        <div className="space-y-1.5">
          <Label>Original Price ($)</Label>
          <Input type="number" min="0" step="0.01" value={form.originalPrice || ""}
            onChange={(e) => set("originalPrice", parseFloat(e.target.value) || 0)} />
        </div>
        <div className="space-y-1.5">
          <Label>Stock Count</Label>
          <Input type="number" min="0" value={form.stockCount || ""}
            onChange={(e) => set("stockCount", parseInt(e.target.value) || 0)} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Category *</Label>
          <select
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">Select category</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label>Rating (0–5)</Label>
          <Input type="number" min="0" max="5" step="0.1" value={form.rating || ""}
            onChange={(e) => set("rating", parseFloat(e.target.value) || 0)} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Description</Label>
        <textarea
          rows={3}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Product description..."
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
        />
      </div>

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 cursor-pointer text-sm">
          <input type="checkbox" checked={form.inStock}
            onChange={(e) => set("inStock", e.target.checked)}
            className="rounded" />
          In Stock
        </label>
        <label className="flex items-center gap-2 cursor-pointer text-sm">
          <input type="checkbox" checked={form.isOnSale}
            onChange={(e) => set("isOnSale", e.target.checked)}
            className="rounded" />
          On Sale
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : initial ? "Update Product" : "Add Product"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}

// ── Main Admin Page ───────────────────────────────────────────────────────────
export function AdminPage() {
  const [authed, setAuthed] = useState(() => {
    try { return sessionStorage.getItem("admin_authed") === "1"; } catch { return false; }
  });
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [editing, setEditing] = useState<AdminProduct | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedMsg, setSelectedMsg] = useState<Message | null>(null);

  const handleAuth = () => {
    setAuthed(true);
    try { sessionStorage.setItem("admin_authed", "1"); } catch {}
  };

  // Live listeners
  useEffect(() => {
    if (!authed) return;

    const unsub1 = onSnapshot(
      query(collection(db, "products"), orderBy("createdAt", "desc")),
      (snap) => setProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() } as AdminProduct)))
    );

    const unsub2 = onSnapshot(
      query(collection(db, "messages"), orderBy("createdAt", "desc")),
      (snap) => setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Message)))
    );

    return () => { unsub1(); unsub2(); };
  }, [authed]);

  if (!authed) return <AdminAuth onAuth={handleAuth} />;

  // ── Save product (add or update) ──────────────────────────────────────────
  const handleSave = async (
    formData: Omit<AdminProduct, "id">,
    imageFile?: File,
    existingId?: string
  ) => {
    try {
      let imageUrl = formData.image;

      // Upload image if file selected
      if (imageFile) {
        const storageRef = ref(storage, `products/${Date.now()}_${imageFile.name}`);
        const task = uploadBytesResumable(storageRef, imageFile);
        await new Promise<void>((resolve, reject) => {
          task.on("state_changed", null, reject, resolve);
        });
        imageUrl = await getDownloadURL(task.snapshot.ref);
      }

      const payload = {
        ...formData,
        image: imageUrl,
        images: [imageUrl],
        specs: {},
        updatedAt: serverTimestamp(),
      };

      if (existingId) {
        await updateDoc(doc(db, "products", existingId), payload);
        toast.success("Product updated.");
      } else {
        await addDoc(collection(db, "products"), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        toast.success("Product added.");
      }

      setShowForm(false);
      setEditing(null);
    } catch (err) {
      console.error(err);
      toast.error("Failed to save product.");
    }
  };

  const handleDelete = async (product: AdminProduct) => {
    if (!confirm(`Delete "${product.name}"?`)) return;
    try {
      await deleteDoc(doc(db, "products", product.id!));
      // Try to delete image from storage
      if (product.image?.includes("firebasestorage")) {
        try { await deleteObject(ref(storage, product.image)); } catch {}
      }
      toast.success("Product deleted.");
    } catch {
      toast.error("Failed to delete product.");
    }
  };

  const handleMarkRead = async (msg: Message) => {
    await updateDoc(doc(db, "messages", msg.id), { read: true });
    setSelectedMsg({ ...msg, read: true });
  };

  const handleDeleteMsg = async (id: string) => {
    await deleteDoc(doc(db, "messages", id));
    setSelectedMsg(null);
    toast.success("Message deleted.");
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  const formatDate = (ts: { seconds: number } | null) => {
    if (!ts) return "—";
    return new Date(ts.seconds * 1000).toLocaleString();
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Package className="h-7 w-7 text-primary" /> Admin Dashboard
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Manage products and customer messages</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => {
          sessionStorage.removeItem("admin_authed");
          setAuthed(false);
        }}>Sign Out</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Products", value: products.length, icon: Package },
          { label: "In Stock", value: products.filter((p) => p.inStock).length, icon: CheckCircle2 },
          { label: "On Sale", value: products.filter((p) => p.isOnSale).length, icon: Package },
          { label: "Unread Messages", value: unreadCount, icon: MessageSquare },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="p-4 rounded-xl border bg-card flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="products">
        <TabsList className="mb-6">
          <TabsTrigger value="products" className="flex items-center gap-2">
            <Package className="h-4 w-4" /> Products
          </TabsTrigger>
          <TabsTrigger value="messages" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" /> Messages
            {unreadCount > 0 && (
              <Badge variant="destructive" className="h-5 w-5 p-0 flex items-center justify-center text-xs">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        {/* ── Products Tab ── */}
        <TabsContent value="products">
          {showForm || editing ? (
            <div className="border rounded-xl p-6 bg-card">
              <h2 className="text-lg font-semibold mb-4">
                {editing ? "Edit Product" : "Add New Product"}
              </h2>
              <ProductForm
                initial={editing ?? undefined}
                onSave={(data, file) => handleSave(data, file, editing?.id)}
                onCancel={() => { setShowForm(false); setEditing(null); }}
              />
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">{products.length} product{products.length !== 1 ? "s" : ""}</p>
                <Button onClick={() => setShowForm(true)}>
                  <Plus className="h-4 w-4 mr-2" /> Add Product
                </Button>
              </div>

              {products.length === 0 ? (
                <div className="text-center py-16 border rounded-xl text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p className="font-medium">No products yet</p>
                  <p className="text-sm">Click "Add Product" to get started</p>
                </div>
              ) : (
                <div className="border rounded-xl overflow-hidden">
                  {products.map((p, i) => (
                    <div
                      key={p.id}
                      className={`flex items-center gap-4 px-4 py-3 ${i % 2 === 0 ? "bg-muted/20" : "bg-card"}`}
                    >
                      <img
                        src={p.image || "https://placehold.co/48"}
                        alt={p.name}
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0 border"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.category} · {p.brand}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="font-semibold text-sm">${p.price}</span>
                        <Badge variant={p.inStock ? "secondary" : "destructive"} className="text-xs hidden sm:inline-flex">
                          {p.inStock ? "In Stock" : "Out"}
                        </Badge>
                        {p.isOnSale && <Badge variant="outline" className="text-xs hidden sm:inline-flex">Sale</Badge>}
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <Button variant="ghost" size="icon" onClick={() => setEditing(p)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"
                          onClick={() => handleDelete(p)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </TabsContent>

        {/* ── Messages Tab ── */}
        <TabsContent value="messages">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Message list */}
            <div className="border rounded-xl overflow-hidden">
              {messages.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p className="font-medium">No messages yet</p>
                </div>
              ) : (
                messages.map((msg, i) => (
                  <button
                    key={msg.id}
                    onClick={() => { setSelectedMsg(msg); if (!msg.read) handleMarkRead(msg); }}
                    className={`w-full text-left px-4 py-3 border-b last:border-0 transition-colors hover:bg-muted/30 ${
                      selectedMsg?.id === msg.id ? "bg-primary/5 border-l-2 border-l-primary" : ""
                    } ${i % 2 === 0 ? "bg-muted/10" : "bg-card"}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className={`text-sm truncate ${!msg.read ? "font-semibold" : "font-medium"}`}>
                            {msg.name}
                          </p>
                          {!msg.read && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{msg.subject}</p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0 text-xs text-muted-foreground">
                        {msg.read ? <Eye className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{formatDate(msg.createdAt)}</p>
                  </button>
                ))
              )}
            </div>

            {/* Message detail */}
            <div className="border rounded-xl p-5 bg-card min-h-[200px]">
              {selectedMsg ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-base">{selectedMsg.subject}</h3>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive flex-shrink-0"
                      onClick={() => handleDeleteMsg(selectedMsg.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <Separator />
                  <div className="space-y-1 text-sm">
                    <p><span className="text-muted-foreground">From:</span> <span className="font-medium">{selectedMsg.name}</span></p>
                    <p><span className="text-muted-foreground">Email:</span>{" "}
                      <a href={`mailto:${selectedMsg.email}`} className="text-primary hover:underline">{selectedMsg.email}</a>
                    </p>
                    <p><span className="text-muted-foreground">Date:</span> {formatDate(selectedMsg.createdAt)}</p>
                  </div>
                  <Separator />
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{selectedMsg.message}</p>
                  <Button size="sm" onClick={() => window.open(`mailto:${selectedMsg.email}?subject=Re: ${selectedMsg.subject}`)}>
                    Reply via Email
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground py-10">
                  <MessageSquare className="h-10 w-10 mb-2 opacity-30" />
                  <p className="text-sm">Select a message to read it</p>
                </div>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
