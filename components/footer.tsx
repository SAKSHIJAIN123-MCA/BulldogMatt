import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1: Framework */}
          <Link href="/" className="flex items-center space-x-2">
            {/* Next.js Image */}
            <Image
              src="/Bulldoglogo.png" // 👈 your image file path (e.g. /public/logo.png)
              alt="Life Framework Logo"
              width={280}
              height={280}
              className="rounded"
            />

            {/* Text */}
            {/* <span className="text-xl font-extrabold text-white">
              Life Framework
            </span> */}
          </Link>

          {/* Column 2: Offerings */}
          <div>
            <h4 className="text-xl font-Semibold mb-4 text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/#framework" className="hover:text-blue-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-blue-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/offerings" className="hover:text-blue-400">
                 Offerings
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-blue-400">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-blue-400">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-xl font-Semibold mb-4 text-white">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/offerings" className="hover:text-blue-400">
                  Nutrution for health and longevity
                </Link>
              </li>
              <li>
                <Link href="/offerings" className="hover:text-blue-400">
                  Nutrition for cognitive health
                </Link>
              </li>
              <li>
                <Link href="/offerings" className="hover:text-blue-400">
                  Nutrition for emotional wellbeing
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-blue-400">
                  Self Therapy - journaling, mental exercises etc
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-blue-400">
                  Mental Health Practices
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-blue-400">
                  Fitness
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-blue-400">
                  Martial Arts
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-blue-400">
                  Peptides and supplements
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Social */}
          <div>
            <h4 className="text-xl font-Semibold mb-4 text-white">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400 mb-6">
              <li>
                <Link href="/privacy-policy" className="hover:text-blue-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-blue-400"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
            <div>
              <h4 className="text-xl font-Semibold mb-4 text-white">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Email: contact@framework.com</li>
                <li>Phone: (555) 123-4567</li>
                <li>
                  <Link href="/contact-us" className="hover:text-blue-400">
                    Book a Call
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-700 text-center text-sm text-white">
          &copy; 2025 BullDogMat. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
