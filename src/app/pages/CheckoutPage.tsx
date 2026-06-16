import { useState } from "react";
import { useNavigate, Link } from "react-router";
import {
  Check,
  CreditCard,
  MapPin,
  Package,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { CartItem } from "../store/useStore";

interface CheckoutPageProps {
  cartItems: CartItem[];
  onClearCart: () => void;
}

type Step = 1 | 2 | 3;

interface ShippingForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface PaymentForm {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

const EMPTY_SHIPPING: ShippingForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
  country: "US",
};

const EMPTY_PAYMENT: PaymentForm = {
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
};

function formatCardNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

function generateOrderNumber() {
  return Math.floor(10000000 + Math.random() * 90000000).toString();
}

const STEPS = [
  { id: 1 as Step, label: "Shipping", icon: MapPin },
  { id: 2 as Step, label: "Payment", icon: CreditCard },
  { id: 3 as Step, label: "Confirmation", icon: Package },
];

export function CheckoutPage({ cartItems, onClearCart }: CheckoutPageProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(1);
  const [shipping, setShipping] = useState<ShippingForm>(EMPTY_SHIPPING);
  const [payment, setPayment] = useState<PaymentForm>(EMPTY_PAYMENT);
  const [shippingErrors, setShippingErrors] = useState<
    Partial<ShippingForm>
  >({});
  const [paymentErrors, setPaymentErrors] = useState<Partial<PaymentForm>>(
    {}
  );
  const [orderNumber] = useState(generateOrderNumber);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const total = subtotal; // free shipping

  // ── Validation ──────────────────────────────────────────────────────────
  function validateShipping(): boolean {
    const errors: Partial<ShippingForm> = {};
    if (!shipping.firstName.trim()) errors.firstName = "Required";
    if (!shipping.lastName.trim()) errors.lastName = "Required";
    if (!shipping.email.trim()) errors.email = "Required";
    if (!shipping.address.trim()) errors.address = "Required";
    if (!shipping.city.trim()) errors.city = "Required";
    if (!shipping.state.trim()) errors.state = "Required";
    if (!shipping.zipCode.trim()) errors.zipCode = "Required";
    setShippingErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function validatePayment(): boolean {
    const errors: Partial<PaymentForm> = {};
    if (!payment.cardName.trim()) errors.cardName = "Required";
    if (payment.cardNumber.replace(/\s/g, "").length < 16)
      errors.cardNumber = "Enter a valid 16-digit card number";
    if (payment.expiry.length < 5) errors.expiry = "Enter MM/YY";
    if (payment.cvv.length < 3) errors.cvv = "Enter 3-digit CVV";
    setPaymentErrors(errors);
    return Object.keys(errors).length === 0;
  }

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateShipping()) setStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validatePayment()) {
      onClearCart();
      setStep(3);
    }
  };

  // ── Step Indicator ────────────────────────────────────────────────────────
  const StepIndicator = () => (
    <div className="flex items-center justify-center mb-10">
      {STEPS.map((s, idx) => (
        <div key={s.id} className="flex items-center">
          <div className="flex flex-col items-center gap-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                step > s.id
                  ? "bg-primary border-primary text-primary-foreground"
                  : step === s.id
                  ? "border-primary text-primary bg-primary/10"
                  : "border-muted-foreground/30 text-muted-foreground"
              }`}
            >
              {step > s.id ? (
                <Check className="h-5 w-5" />
              ) : (
                <s.icon className="h-4 w-4" />
              )}
            </div>
            <span
              className={`text-xs font-medium ${
                step >= s.id ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {s.label}
            </span>
          </div>
          {idx < STEPS.length - 1 && (
            <div
              className={`h-0.5 w-16 sm:w-24 mx-2 mb-5 transition-colors ${
                step > s.id ? "bg-primary" : "bg-muted-foreground/20"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  // ── Order Summary ─────────────────────────────────────────────────────────
  const OrderSummary = () => (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <ShoppingBag className="h-4 w-4" /> Order Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-3 items-center">
              <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  Qty: {item.quantity}
                </p>
              </div>
              <span className="text-sm font-semibold flex-shrink-0">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <Separator />

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <Badge variant="secondary" className="text-xs">
              Free
            </Badge>
          </div>
        </div>

        <Separator />

        <div className="flex justify-between font-bold text-base">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </CardContent>
    </Card>
  );

  // ── Field helper ──────────────────────────────────────────────────────────
  function Field({
    label,
    id,
    error,
    children,
  }: {
    label: string;
    id: string;
    error?: string;
    children: React.ReactNode;
  }) {
    return (
      <div className="space-y-1.5">
        <Label htmlFor={id}>{label}</Label>
        {children}
        {error && <p className="text-xs text-destructive">{error}</p>}
      </div>
    );
  }

  // ── STEP 1: Shipping ──────────────────────────────────────────────────────
  if (step === 1) {
    return (
      <div className="container mx-auto px-4 py-10">
        <StepIndicator />
        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" /> Shipping
                  Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleShippingSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field
                      label="First Name"
                      id="firstName"
                      error={shippingErrors.firstName}
                    >
                      <Input
                        id="firstName"
                        value={shipping.firstName}
                        onChange={(e) =>
                          setShipping((s) => ({
                            ...s,
                            firstName: e.target.value,
                          }))
                        }
                        placeholder="John"
                      />
                    </Field>
                    <Field
                      label="Last Name"
                      id="lastName"
                      error={shippingErrors.lastName}
                    >
                      <Input
                        id="lastName"
                        value={shipping.lastName}
                        onChange={(e) =>
                          setShipping((s) => ({
                            ...s,
                            lastName: e.target.value,
                          }))
                        }
                        placeholder="Doe"
                      />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field
                      label="Email"
                      id="email"
                      error={shippingErrors.email}
                    >
                      <Input
                        id="email"
                        type="email"
                        value={shipping.email}
                        onChange={(e) =>
                          setShipping((s) => ({
                            ...s,
                            email: e.target.value,
                          }))
                        }
                        placeholder="john@example.com"
                      />
                    </Field>
                    <Field label="Phone" id="phone">
                      <Input
                        id="phone"
                        type="tel"
                        value={shipping.phone}
                        onChange={(e) =>
                          setShipping((s) => ({
                            ...s,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="+1 (555) 000-0000"
                      />
                    </Field>
                  </div>

                  <Field
                    label="Street Address"
                    id="address"
                    error={shippingErrors.address}
                  >
                    <Input
                      id="address"
                      value={shipping.address}
                      onChange={(e) =>
                        setShipping((s) => ({
                          ...s,
                          address: e.target.value,
                        }))
                      }
                      placeholder="123 Main Street, Apt 4B"
                    />
                  </Field>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <Field
                      label="City"
                      id="city"
                      error={shippingErrors.city}
                    >
                      <Input
                        id="city"
                        value={shipping.city}
                        onChange={(e) =>
                          setShipping((s) => ({
                            ...s,
                            city: e.target.value,
                          }))
                        }
                        placeholder="New York"
                      />
                    </Field>
                    <Field
                      label="State / Province"
                      id="state"
                      error={shippingErrors.state}
                    >
                      <Input
                        id="state"
                        value={shipping.state}
                        onChange={(e) =>
                          setShipping((s) => ({
                            ...s,
                            state: e.target.value,
                          }))
                        }
                        placeholder="NY"
                      />
                    </Field>
                    <Field
                      label="ZIP / Postal Code"
                      id="zipCode"
                      error={shippingErrors.zipCode}
                    >
                      <Input
                        id="zipCode"
                        value={shipping.zipCode}
                        onChange={(e) =>
                          setShipping((s) => ({
                            ...s,
                            zipCode: e.target.value,
                          }))
                        }
                        placeholder="10001"
                      />
                    </Field>
                  </div>

                  <Field label="Country" id="country">
                    <select
                      id="country"
                      value={shipping.country}
                      onChange={(e) =>
                        setShipping((s) => ({
                          ...s,
                          country: e.target.value,
                        }))
                      }
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="PK">Pakistan</option>
                      <option value="IN">India</option>
                    </select>
                  </Field>

                  <Button type="submit" size="lg" className="w-full">
                    Continue to Payment{" "}
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <OrderSummary />
          </div>
        </div>
      </div>
    );
  }

  // ── STEP 2: Payment ───────────────────────────────────────────────────────
  if (step === 2) {
    return (
      <div className="container mx-auto px-4 py-10">
        <StepIndicator />
        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" /> Payment
                  Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePaymentSubmit} className="space-y-5">
                  <Field
                    label="Name on Card"
                    id="cardName"
                    error={paymentErrors.cardName}
                  >
                    <Input
                      id="cardName"
                      value={payment.cardName}
                      onChange={(e) =>
                        setPayment((p) => ({
                          ...p,
                          cardName: e.target.value,
                        }))
                      }
                      placeholder="John Doe"
                    />
                  </Field>

                  <Field
                    label="Card Number"
                    id="cardNumber"
                    error={paymentErrors.cardNumber}
                  >
                    <Input
                      id="cardNumber"
                      value={payment.cardNumber}
                      onChange={(e) =>
                        setPayment((p) => ({
                          ...p,
                          cardNumber: formatCardNumber(e.target.value),
                        }))
                      }
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                  </Field>

                  <div className="grid grid-cols-2 gap-4">
                    <Field
                      label="Expiry Date"
                      id="expiry"
                      error={paymentErrors.expiry}
                    >
                      <Input
                        id="expiry"
                        value={payment.expiry}
                        onChange={(e) =>
                          setPayment((p) => ({
                            ...p,
                            expiry: formatExpiry(e.target.value),
                          }))
                        }
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </Field>
                    <Field
                      label="CVV"
                      id="cvv"
                      error={paymentErrors.cvv}
                    >
                      <Input
                        id="cvv"
                        value={payment.cvv}
                        onChange={(e) =>
                          setPayment((p) => ({
                            ...p,
                            cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                          }))
                        }
                        placeholder="123"
                        maxLength={4}
                        type="password"
                      />
                    </Field>
                  </div>

                  <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 text-sm text-muted-foreground">
                    <CreditCard className="h-4 w-4 flex-shrink-0" />
                    <span>
                      Your payment information is encrypted and secure.
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="flex-1"
                      onClick={() => setStep(1)}
                    >
                      Back
                    </Button>
                    <Button type="submit" size="lg" className="flex-1">
                      Place Order <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1 space-y-4">
            <OrderSummary />
            {/* Shipping summary */}
            <Card>
              <CardContent className="pt-4 pb-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  Shipping to
                </p>
                <p className="text-sm font-medium">
                  {shipping.firstName} {shipping.lastName}
                </p>
                <p className="text-sm text-muted-foreground">
                  {shipping.address}
                </p>
                <p className="text-sm text-muted-foreground">
                  {shipping.city}, {shipping.state} {shipping.zipCode}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // ── STEP 3: Confirmation ──────────────────────────────────────────────────
  return (
    <div className="container mx-auto px-4 py-16">
      <StepIndicator />
      <div className="max-w-lg mx-auto text-center space-y-6">
        {/* Success animation */}
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center">
              <Check className="h-8 w-8 text-white" strokeWidth={3} />
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground">
            Thank you for your purchase. We've received your order and will
            start processing it right away.
          </p>
        </div>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Order Number
              </span>
              <Badge variant="secondary" className="font-mono text-sm">
                #{orderNumber}
              </Badge>
            </div>
            <Separator />
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Estimated Delivery
              </span>
              <span className="text-sm font-medium">5–7 Business Days</span>
            </div>
            <Separator />
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Order Total
              </span>
              <span className="font-bold">${total.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>

        <p className="text-sm text-muted-foreground">
          A confirmation email has been sent to{" "}
          <span className="font-medium text-foreground">
            {shipping.email || "your email"}
          </span>
          .
        </p>

        <Button size="lg" className="w-full" asChild>
          <Link to="/">
            <ShoppingBag className="h-4 w-4 mr-2" /> Continue Shopping
          </Link>
        </Button>
      </div>
    </div>
  );
}
