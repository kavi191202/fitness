
import {
  Dumbbell,
  Camera,
  Users,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import CurrentYear from "./CurrentYear";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Facilities", href: "#facilities" },
  { name: "Services", href: "#services" },
  { name: "Membership", href: "#membership" },
  { name: "Our Trainers", href: "#trainers" },
  { name: "Gallery", href: "#gallery" },
  { name: "Blog", href: "#blog" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

const services = [
  "Personal Training",
  "Fitness Training",
  "Group Fitness",
  "Nutrition Coaching",
];

export default function Footer() {
  return (
    <footer className="bg-[#17152b] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="flex items-center gap-2 text-2xl font-black tracking-widest"
            >
              <Dumbbell size={28} className="text-[#a99acb]" />
              FITBEGIN
            </a>

            <p className="mt-6 text-sm leading-8 text-gray-300">
              Transform your body and mind with FITBEGIN.
              Start your fitness journey with expert trainers,
              personalized workout plans and modern gym facilities.
            </p>

            {/* Social Media */}
            <div className="mt-7 flex gap-3">
              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#8171b5]"
              >
                <Users size={18} />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#8171b5]"
              >
                <Camera size={18} />
              </a>

              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#8171b5]"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-7 text-lg font-bold">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2 text-sm text-gray-300 transition hover:translate-x-1 hover:text-[#a99acb]"
                  >
                    <ArrowUpRight size={14} />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-7 text-lg font-bold">
              Our Services
            </h3>

            <ul className="space-y-5">
              {services.map((service) => (
                <li
                  key={service}
                  className="text-sm text-gray-300 transition hover:text-[#a99acb]"
                >
                  <a href="#services">{service}</a>
                </li>
              ))}
            </ul>

            <a
              href="#membership"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#8171b5] px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#17152b]"
            >
              Join Now <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="mb-7 text-lg font-bold">
              Contact Us
            </h3>

            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin size={20} className="shrink-0 text-[#a99acb]" />
                <span className="text-sm leading-7 text-gray-300">
                  Cuddalore, Tamil Nadu, India
                </span>
              </li>

              <li className="flex gap-4">
                <Phone size={20} className="shrink-0 text-[#a99acb]" />
                <a
                  href="tel:+919876543210"
                  className="text-sm text-gray-300 hover:text-white"
                >
                  +91 98765 43210
                </a>
              </li>

              <li className="flex gap-4">
                <Mail size={20} className="shrink-0 text-[#a99acb]" />
                <a
                  href="mailto:hello@fitbegin.com"
                  className="break-all text-sm text-gray-300 hover:text-white"
                >
                  hello@fitbegin.com
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-7 text-center sm:flex-row lg:px-10">

          <p className="text-xs text-gray-400">
            {/* © {new Date().getFullYear()} FITBEGIN. All Rights Reserved. */}
             ©  <CurrentYear /> FITBEGIN. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-xs text-gray-400">
            <a href="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </a>

            <a href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </a>
          </div>

        </div>
      </div>

    </footer>
  );
}
