import Link from "next/link";
import { GraduationCap, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/70 mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="grid place-items-center w-8 h-8 rounded-lg bg-sky/15 text-sky">
              <GraduationCap size={18} />
            </span>
            <span className="font-semibold text-white">AspireAcademy</span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            AspireAcademy — From Dreams to Degrees. A student-focused education
            and admission guidance platform for Pakistan.
          </p>
          <a
            href="mailto:aspireacademypk@gmail.com"
            className="mt-4 inline-flex items-center gap-2 text-sm hover:text-sky"
          >
            <Mail size={15} /> aspireacademypk@gmail.com
          </a>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Product</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/merit-calculator" className="hover:text-sky">Merit Calculator</Link></li>
            <li><Link href="/universities" className="hover:text-sky">University Finder</Link></li>
            <li><Link href="/scholarships" className="hover:text-sky">Scholarships</Link></li>
            <li><Link href="/counselor" className="hover:text-sky">AI Counselor</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Resources</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/exams" className="hover:text-sky">Exam Guides</Link></li>
            <li><Link href="/blog" className="hover:text-sky">Blog</Link></li>
            <li><Link href="/blog" className="hover:text-sky">University Guides</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Company</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-sky">About</Link></li>
            <li><Link href="/contact" className="hover:text-sky">Contact / Support</Link></li>
            <li><Link href="/privacy" className="hover:text-sky">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-sky">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© 2026 AspireAcademy. All rights reserved.</p>
          <p>EN / اردو</p>
        </div>
      </div>
    </footer>
  );
}
