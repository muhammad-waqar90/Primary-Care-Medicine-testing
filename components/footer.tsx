import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
  return (
    <footer 
      className="w-full bg-[#24076D]"
      style={{ height: '224px' }}
    >
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex-shrink-0">
          <Link href="/">
            <Image
              src="/images/logo-footer.svg"
              alt="PrimaryCare Medicine"
              width={180}
              height={50}
              className="w-auto h-auto"
            />
          </Link>
        </div>

        {/* Centre: Links and Copyright */}
        <div 
          className="flex flex-col items-center gap-2"
          style={{ fontFamily: "'Agenda', Inter, sans-serif" }}
        >
          <nav className="flex items-center gap-2 text-[14px] font-medium text-white">
            <Link
              href="/terms"
              className="hover:opacity-80 transition-opacity"
            >
              Terms
            </Link>
            <span>|</span>
            <Link
              href="/privacy"
              className="hover:opacity-80 transition-opacity"
            >
              Privacy
            </Link>
            <span>|</span>
            <Link
              href="/cookies"
              className="hover:opacity-80 transition-opacity"
            >
              Cookies
            </Link>
          </nav>
          <p className="text-[14px] font-medium text-white">
            © 2026 Itroadway. All rights reserved.
          </p>
        </div>

        {/* Right: Follow Us and Social Icons */}
        <div 
          className="flex items-center gap-4"
          style={{ fontFamily: "'Agenda', Inter, sans-serif" }}
        >
          <span className="text-[14px] font-medium text-white">Follow Us</span>
          <div className="flex items-center gap-3">
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on LinkedIn"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/icon-linkedin.png"
                alt="LinkedIn"
                width={25}
                height={25}
                className="w-auto h-[25px]"
              />
            </Link>
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on X"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/icon-x.png"
                alt="X"
                width={25}
                height={25}
                className="w-auto h-[25px]"
              />
            </Link>
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Facebook"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/icon-facebook.png"
                alt="Facebook"
                width={25}
                height={25}
                className="w-auto h-[25px]"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
