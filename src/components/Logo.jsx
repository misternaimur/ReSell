/** @format */

import Link from "next/link";
import { ShoppingBag } from "@gravity-ui/icons";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2.5 no-underline">
      <div className="rounded-xl bg-primary p-2 text-on-primary transition-colors hover:bg-primary/90">
        <ShoppingBag className="text-xl" />
      </div>

      <span className="font-display text-xl font-semibold tracking-tight text-on-surface">
        NaiSell <span className="text-primary">Hub</span>
      </span>
    </Link>
  );
};

export default Logo;
