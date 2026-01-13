import Link from 'next/link';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    resources: [
      { href: '/mca-updates', label: 'MCA Updates' },
      { href: '/articles', label: 'Articles & Guides' },
      { href: '/blogs', label: 'Blogs' },
      { href: '/company-formation', label: 'Company Formation' },
      { href: '/compliance-calendar', label: 'Compliance Calendar' }
    ],
    company: [
      { href: '/about', label: 'About Us' },
      { href: '/contact', label: 'Contact' },
      { href: '/disclaimer', label: 'Disclaimer' },
      { href: '/privacy-policy', label: 'Privacy Policy' }
    ]
  };

  return (
    <footer className="border-t bg-slate-900 text-slate-300 mt-16">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded bg-brand-600 text-white flex items-center justify-center text-sm font-bold">
                CL
              </span>
              <span className="font-bold text-white">CorpLawUpdates</span>
            </div>
            <p className="text-sm text-slate-400">
              Your trusted source for corporate law updates, MCA circulars, and compliance guidance.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-white mb-3">Resources</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-3">Company</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-white mb-3">Stay Updated</h3>
            <p className="text-sm text-slate-400 mb-3">
              Subscribe to get weekly compliance updates and MCA circulars.
            </p>
            <Link
              href="/"
              className="inline-block px-4 py-2 text-sm font-medium text-white bg-brand-600 rounded-md hover:bg-brand-700 transition-colors"
            >
              Subscribe
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div>
            © {currentYear} CorpLawUpdates. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-500">Made with ❤️ for legal professionals</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

