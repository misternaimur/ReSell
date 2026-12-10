/** @format */

"use client";

import { useSession, authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaHome,
  FaSignOutAlt,
  FaThLarge,
  FaShoppingBag,
  FaHeart,
  FaHistory,
  FaUser,
  FaPlusSquare,
  FaBoxes,
  FaClipboardList,
  FaChartBar,
  FaUsers,
  FaCheckCircle,
} from "react-icons/fa";

const DashboardSideBar = () => {
  const { data: session, isPending } = useSession();
  const pathname = usePathname();

  const handleLogout = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            window.location.href = "/auth/login";
          },
        },
      });
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  const buyerMenu = [
    {
      key: "overview",
      label: "Overview",
      icon: FaThLarge,
      href: "/dashboard/buyer",
    },
    {
      key: "orders",
      label: "My orders",
      icon: FaShoppingBag,
      href: "/dashboard/buyer/orders",
    },
    {
      key: "wishlist",
      label: "Wishlist",
      icon: FaHeart,
      href: "/dashboard/buyer/wishlist",
    },
    {
      key: "payments",
      label: "Payment history",
      icon: FaHistory,
      href: "/dashboard/buyer/payments",
    },
    {
      key: "profile",
      label: "Profile management",
      icon: FaUser,
      href: "/dashboard/buyer/profile",
    },
  ];

  const sellerMenu = [
    {
      key: "overview",
      label: "Overview",
      icon: FaThLarge,
      href: "/dashboard/seller",
    },
    {
      key: "add-product",
      label: "Add product",
      icon: FaPlusSquare,
      href: "/dashboard/seller/addproducts",
    },
    {
      key: "my-products",
      label: "My products",
      icon: FaBoxes,
      href: "/dashboard/seller/myproducts",
    },
    {
      key: "manage-orders",
      label: "Manage orders",
      icon: FaClipboardList,
      href: "/dashboard/seller/manageorders",
    },
    {
      key: "analytics",
      label: "Sales analytics",
      icon: FaChartBar,
      href: "/dashboard/seller/analytics",
    },
  ];

  const adminMenu = [
    {
      key: "overview",
      label: "Overview",
      icon: FaThLarge,
      href: "/dashboard/admin",
    },
    {
      key: "users",
      label: "Manage users",
      icon: FaUsers,
      href: "/dashboard/admin/users",
    },
    {
      key: "products",
      label: "Manage products",
      icon: FaCheckCircle,
      href: "/dashboard/admin/products",
    },
    {
      key: "orders",
      label: "Manage orders",
      icon: FaClipboardList,
      href: "/dashboard/admin/orders",
    },
    {
      key: "analytics",
      label: "Platform analytics",
      icon: FaChartBar,
      href: "/dashboard/admin/analytics",
    },
  ];

  const role = isPending ? null : session?.user?.role?.toLowerCase() || "buyer";

  const menuItems =
    role === "admin"
      ? adminMenu
      : role === "seller"
        ? sellerMenu
        : role === "buyer"
          ? buyerMenu
          : [];

  const activeTheme =
    role === "admin"
      ? "text-secondary bg-secondary/15 border-secondary/30"
      : "text-primary bg-primary/15 border-primary/30";

  const activeIconTheme =
    role === "admin"
      ? "bg-secondary text-on-secondary"
      : "bg-primary text-on-primary";

  const roleBadgeColor =
    role === "admin"
      ? "text-secondary bg-secondary/10 border-secondary/20"
      : "text-primary bg-primary/10 border-primary/20";

  return (
    <aside className="sticky top-0 h-screen w-64 shrink-0 border-r border-outline-variant">
      <div className="flex h-full flex-col bg-surface-container-low">
        <div className="flex items-center gap-2 border-b border-outline-variant/60 px-6 py-5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-on-primary">
            N
          </div>
          <span className="font-display text-lg font-semibold tracking-tight text-on-surface">
            NaiSell <span className="text-primary">Hub</span>
          </span>
        </div>

        <div className="border-b border-outline-variant/60 px-5 py-4">
          <div className="flex items-center gap-3 rounded-xl border border-outline-variant/40 bg-surface-container-high/40 p-2">
            {session?.user?.image ? (
              <Image
                src={session.user.image}
                alt="Profile"
                width={36}
                height={36}
                className="rounded-lg border border-outline-variant object-cover"
              />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-high text-sm font-semibold text-on-surface-variant">
                {session?.user?.name ? session.user.name[0].toUpperCase() : "U"}
              </div>
            )}
            <div className="overflow-hidden grow">
              <p className="truncate text-sm font-semibold leading-tight text-on-surface">
                {isPending
                  ? "Loading..."
                  : session?.user?.name || "Anonymous user"}
              </p>
              <span
                className={`mt-1 inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${roleBadgeColor}`}
              >
                {role}
              </span>
            </div>
          </div>
        </div>

        <nav className="grow space-y-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 font-sans text-xs font-semibold text-on-surface-variant">
            {role} menu
          </p>
          {menuItems?.map(({ key, label, icon: Icon, href }) => {
            const isActive =
              href === `/dashboard/${role}`
                ? pathname === href
                : pathname.startsWith(href);

            return (
              <Link
                key={key}
                href={href}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 font-sans text-xs font-semibold transition-colors duration-200 ${
                  isActive
                    ? activeTheme
                    : "border border-transparent text-on-surface-variant hover:bg-on-surface/5 hover:text-on-surface"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isActive
                      ? activeIconTheme
                      : "bg-surface-container-high text-on-surface-variant"
                  }`}
                >
                  <Icon size={14} />
                </span>
                <span className="grow">{label}</span>

                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-outline-variant/60 px-3 py-4">
          <Link
            href="/"
            className="flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2 font-sans text-xs font-semibold text-on-surface-variant transition-colors duration-150 hover:bg-on-surface/5 hover:text-on-surface"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-surface-container text-on-surface-variant">
              <FaHome size={13} />
            </span>
            Back to site
          </Link>
          <button
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3 py-2 font-sans text-xs font-semibold text-on-primary-variant transition-colors duration-150 hover:bg-error/5 hover:text-error"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-surface-container text-on-surface-variant">
              <FaSignOutAlt size={13} />
            </span>
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSideBar;
