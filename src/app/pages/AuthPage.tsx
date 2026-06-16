import { useState } from "react";
import { useNavigate } from "react-router";
import { Eye, EyeOff, Sparkles, User, Mail, Lock } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Separator } from "../components/ui/separator";

interface AuthPageProps {
  onAuth: (user: { name: string; email: string }) => void;
}

interface SignInForm {
  email: string;
  password: string;
}

interface SignUpForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export function AuthPage({ onAuth }: AuthPageProps) {
  const navigate = useNavigate();

  // ── Sign In state ─────────────────────────────────────────────────────────
  const [signIn, setSignIn] = useState<SignInForm>({
    email: "",
    password: "",
  });
  const [signInErrors, setSignInErrors] = useState<Partial<SignInForm>>({});
  const [showSignInPassword, setShowSignInPassword] = useState(false);

  // ── Sign Up state ─────────────────────────────────────────────────────────
  const [signUp, setSignUp] = useState<SignUpForm>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [signUpErrors, setSignUpErrors] = useState<Partial<SignUpForm>>({});
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ── Validation ────────────────────────────────────────────────────────────
  function validateSignIn(): boolean {
    const errors: Partial<SignInForm> = {};
    if (!signIn.email.trim()) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(signIn.email))
      errors.email = "Enter a valid email";
    if (!signIn.password) errors.password = "Password is required";
    setSignInErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function validateSignUp(): boolean {
    const errors: Partial<SignUpForm> = {};
    if (!signUp.name.trim()) errors.name = "Name is required";
    if (!signUp.email.trim()) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(signUp.email))
      errors.email = "Enter a valid email";
    if (!signUp.password) errors.password = "Password is required";
    else if (signUp.password.length < 6)
      errors.password = "Password must be at least 6 characters";
    if (!signUp.confirmPassword)
      errors.confirmPassword = "Please confirm your password";
    else if (signUp.password !== signUp.confirmPassword)
      errors.confirmPassword = "Passwords do not match";
    setSignUpErrors(errors);
    return Object.keys(errors).length === 0;
  }

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateSignIn()) return;
    // Derive a display name from the email prefix
    const name = signIn.email.split("@")[0];
    onAuth({ name, email: signIn.email });
    navigate("/");
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateSignUp()) return;
    onAuth({ name: signUp.name, email: signUp.email });
    navigate("/");
  };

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

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/30 to-background px-4 py-16">
      <div className="w-full max-w-md space-y-6">
        {/* Brand header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Welcome to Millionaire Tech Store</h1>
          <p className="text-muted-foreground text-sm">
            Sign in to your account or create a new one
          </p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <Tabs defaultValue="signin">
              <TabsList className="w-full mb-6">
                <TabsTrigger value="signin" className="flex-1">
                  Sign In
                </TabsTrigger>
                <TabsTrigger value="signup" className="flex-1">
                  Sign Up
                </TabsTrigger>
              </TabsList>

              {/* ── Sign In Tab ── */}
              <TabsContent value="signin">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <Field
                    label="Email"
                    id="signin-email"
                    error={signInErrors.email}
                  >
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signin-email"
                        type="email"
                        className="pl-9"
                        value={signIn.email}
                        onChange={(e) =>
                          setSignIn((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </div>
                  </Field>

                  <Field
                    label="Password"
                    id="signin-password"
                    error={signInErrors.password}
                  >
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signin-password"
                        type={showSignInPassword ? "text" : "password"}
                        className="pl-9 pr-10"
                        value={signIn.password}
                        onChange={(e) =>
                          setSignIn((s) => ({
                            ...s,
                            password: e.target.value,
                          }))
                        }
                        placeholder="••••••••"
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() =>
                          setShowSignInPassword((v) => !v)
                        }
                        aria-label={
                          showSignInPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showSignInPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </Field>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      className="text-sm text-primary hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Sign In
                  </Button>

                  <Separator />

                  <p className="text-center text-sm text-muted-foreground">
                    Don't have an account?{" "}
                    <button
                      type="button"
                      className="text-primary hover:underline font-medium"
                      onClick={() => {
                        const trigger = document.querySelector<HTMLButtonElement>(
                          '[data-value="signup"]'
                        );
                        trigger?.click();
                      }}
                    >
                      Sign up
                    </button>
                  </p>
                </form>
              </TabsContent>

              {/* ── Sign Up Tab ── */}
              <TabsContent value="signup">
                <form onSubmit={handleSignUp} className="space-y-4">
                  <Field
                    label="Full Name"
                    id="signup-name"
                    error={signUpErrors.name}
                  >
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-name"
                        className="pl-9"
                        value={signUp.name}
                        onChange={(e) =>
                          setSignUp((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="John Doe"
                        autoComplete="name"
                      />
                    </div>
                  </Field>

                  <Field
                    label="Email"
                    id="signup-email"
                    error={signUpErrors.email}
                  >
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-email"
                        type="email"
                        className="pl-9"
                        value={signUp.email}
                        onChange={(e) =>
                          setSignUp((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </div>
                  </Field>

                  <Field
                    label="Password"
                    id="signup-password"
                    error={signUpErrors.password}
                  >
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-password"
                        type={showSignUpPassword ? "text" : "password"}
                        className="pl-9 pr-10"
                        value={signUp.password}
                        onChange={(e) =>
                          setSignUp((s) => ({
                            ...s,
                            password: e.target.value,
                          }))
                        }
                        placeholder="Min. 6 characters"
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() => setShowSignUpPassword((v) => !v)}
                        aria-label={
                          showSignUpPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showSignUpPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </Field>

                  <Field
                    label="Confirm Password"
                    id="signup-confirm"
                    error={signUpErrors.confirmPassword}
                  >
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-confirm"
                        type={showConfirmPassword ? "text" : "password"}
                        className="pl-9 pr-10"
                        value={signUp.confirmPassword}
                        onChange={(e) =>
                          setSignUp((s) => ({
                            ...s,
                            confirmPassword: e.target.value,
                          }))
                        }
                        placeholder="Repeat your password"
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() => setShowConfirmPassword((v) => !v)}
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </Field>

                  <Button type="submit" className="w-full" size="lg">
                    Create Account
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    By creating an account you agree to our{" "}
                    <span className="text-primary hover:underline cursor-pointer">
                      Terms of Service
                    </span>{" "}
                    and{" "}
                    <span className="text-primary hover:underline cursor-pointer">
                      Privacy Policy
                    </span>
                    .
                  </p>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
