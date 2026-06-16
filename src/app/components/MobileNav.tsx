import { X, Home, ShoppingBag, Tag, Info, Heart, User, LogOut } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  cartItemsCount: number;
  wishlistCount: number;
  user: { name: string; email: string } | null;
  onSignOut: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Shop", href: "/shop", icon: ShoppingBag },
  { label: "Deals", href: "/deals", icon: Tag },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "About", href: "/#about", icon: Info },
];

export function MobileNav({
  isOpen,
  onClose,
  cartItemsCount,
  wishlistCount,
  user,
  onSignOut,
}: MobileNavProps) {
  const location = useLocation();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleAbout = () => {
    onClose();
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 z-50 w-72 bg-background border-r shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <span className="text-lg font-bold">Millionaire Tech Store</span>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close menu">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* User info */}
        {user ? (
          <div className="px-5 py-4 bg-muted/40 border-b">
            <p className="font-semibold text-sm">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>
        ) : (
          <div className="px-5 py-4 border-b">
            <Link to="/auth" onClick={onClose}>
              <Button className="w-full" size="sm">
                Sign In / Sign Up
              </Button>
            </Link>
          </div>
        )}

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_LINKS.map(({ label, href, icon: Icon }) => {
            const isActive = location.pathname === href;
            if (label === "About") {
              return (
                <button
                  key={href}
                  onClick={handleAbout}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors w-full text-foreground/70 hover:bg-accent hover:text-foreground"
                >
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  {label}
                </button>
              );
            }
            return (
              <Link
                key={href}
                to={href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {label}
                {label === "Wishlist" && wishlistCount > 0 && (
                  <Badge variant="secondary" className="ml-auto text-xs">
                    {wishlistCount}
                  </Badge>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        {user && (
          <>
            <Separator />
            <div className="px-3 py-4">
              <button
                onClick={() => {
                  onSignOut();
                  onClose();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors w-full"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
