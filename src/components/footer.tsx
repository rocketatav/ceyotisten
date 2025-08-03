import Link from "next/link";
import { Twitter, Instagram, Facebook } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-6 py-8 md:px-10">
        <div className="flex flex-col items-center justify-between sm:flex-row">
          <Link href="#" className="flex items-center gap-2" prefetch={false}>
            <Image src="https://placehold.co/120x40.png" alt="Vitality Hub Logo" width={120} height={40} data-ai-hint="logo" />
          </Link>
          <p className="mt-4 text-sm text-muted-foreground sm:mt-0">
            © {new Date().getFullYear()} Vitality Hub. All rights reserved.
          </p>
          <div className="mt-4 flex space-x-4 sm:mt-0">
            <Link href="#" className="text-muted-foreground hover:text-primary" prefetch={false} aria-label="Twitter">
              <Twitter className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary" prefetch={false} aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary" prefetch={false} aria-label="Facebook">
              <Facebook className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
