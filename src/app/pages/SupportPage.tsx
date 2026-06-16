import { useState } from "react";
import { LifeBuoy, Mail, Phone, MapPin, MessageSquare, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { toast } from "sonner";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";

const CONTACT_CHANNELS = [
  {
    icon: Phone,
    label: "Phone",
    value: "08050714164",
    sub: "Mon–Sat, 9am–6pm",
  },
  {
    icon: Mail,
    label: "Email",
    value: "millionaireredlion@gmail.com",
    sub: "We reply within 24 hours",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "No.6 Kungi Street",
    sub: "Birnin Gwari L.G.A",
  },
];

interface SupportForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY: SupportForm = { name: "", email: "", subject: "", message: "" };

export function SupportPage() {
  const [form, setForm] = useState<SupportForm>(EMPTY);
  const [errors, setErrors] = useState<Partial<SupportForm>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const validate = () => {
    const e: Partial<SupportForm> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    try {
      await addDoc(collection(db, "messages"), {
        ...form,
        createdAt: serverTimestamp(),
        read: false,
      });
      setSubmitted(true);
      setForm(EMPTY);
      toast.success("Message sent! We'll get back to you within 24 hours.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <LifeBuoy className="h-7 w-7 text-primary" />
          <h1 className="text-3xl font-bold">Support</h1>
        </div>
        <p className="text-muted-foreground">
          We're here to help. Reach out through any of the channels below or send us a message.
        </p>
      </div>

      {/* Contact channels */}
      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {CONTACT_CHANNELS.map(({ icon: Icon, label, value, sub }) => (
          <div key={label} className="flex flex-col gap-3 p-5 rounded-xl border bg-card">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">{label}</p>
              <p className="text-sm font-medium">{value}</p>
              <p className="text-xs text-muted-foreground">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      <Separator className="my-8" />

      {/* Contact form */}
      <div className="max-w-2xl">
        <h2 className="text-xl font-semibold mb-1 flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" /> Send Us a Message
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Fill out the form and we'll get back to you within 24 hours.
        </p>

        {submitted ? (
          <div className="flex flex-col items-center text-center py-12 gap-4">
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8 text-green-500" />
            </div>
            <div>
              <p className="text-lg font-semibold">Message Received!</p>
              <p className="text-muted-foreground text-sm">
                Thanks for reaching out. We'll reply within 24 hours.
              </p>
            </div>
            <Button variant="outline" onClick={() => setSubmitted(false)}>
              Send Another Message
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" placeholder="What's this about?" value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} />
              {errors.subject && <p className="text-xs text-destructive">{errors.subject}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="message">Message</Label>
              <textarea
                id="message"
                rows={5}
                placeholder="Describe your issue or question in detail..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
              />
              {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
            </div>
            <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={sending}>
              {sending ? "Sending..." : "Send Message"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
