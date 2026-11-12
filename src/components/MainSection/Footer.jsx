import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import logo from "@/assets/Color/png.png";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#Services" },
    { name: "About Us", href: "/#AboutUs" },
    { name: "Portfolio", href: "/#Portfolio" },
    { name: "Contact", href: "/contact-us" },
  ];

  const services = [
    { name: "Marketing", href: "/lead-generation" },
    { name: "Development", href: "/development" },
    { name: "Consulting", href: "/lead-generation" },
  ];

  const socials = [
    // { icon: Facebook, href: "#", label: "Facebook" },
    {
      icon: Instagram,
      href: "https://www.instagram.com/stallion_advertising/",
      label: "Instagram",
    },
    { icon: Linkedin, href: "https://www.linkedin.com/company/stallionadvertising/", label: "LinkedIn" },
  ];

  return (
    <footer className="relative overflow-hidden  text-white px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-8">
      {/* Giant background wordmark */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 -bottom-8 sm:-bottom-10 whitespace-nowrap font-black text-white/[0.03] text-[18vw] leading-none tracking-tight"
      >
        STALLION
      </span>

      {/* Floating card */}
      <div className="relative z-10 max-w-7xl mx-auto rounded-[2rem] border border-white/10 bg-white/[0.02] backdrop-blur-sm p-5 sm:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          {/* Brand */}
          <div>
            <div className="relative -ml-2 -mt-2 mb-1 h-14 w-36 overflow-hidden p-2">
              <img
                src={logo}
                alt="Stallion Advertising"
                className="absolute left-[-34px] top-[-68px] max-w-none w-[180px]"
              />
            </div>
            <p className="text-white leading-relaxed mt-2 mb-6 max-w-sm">
              Transforming businesses through innovative digital solutions. We
              create experiences that drive growth and deliver measurable
              results.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group w-9 h-9 rounded-lg bg-white/[0.03] hover:bg-[#bafc0c] flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-[#bafc0c] hover:scale-110 hover:shadow-[0_0_16px_rgba(186,252,12,0.4)]"
                >
                  <social.icon className="w-4 h-4 text-white group-hover:text-[#0a0c0d] transition-colors duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-black text-sm uppercase tracking-wider text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-0 text-white hover:text-[#bafc0c] transition-colors duration-300 text-sm"
                  >
                    <span className="w-0 group-hover:w-2.5 h-px bg-[#bafc0c] mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-black text-sm uppercase tracking-wider text-white mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-white hover:text-[#bafc0c] transition-colors duration-300 text-sm"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-black text-sm uppercase tracking-wider text-white mb-5">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-white">
                <MapPin className="w-4 h-4 text-[#65891c] shrink-0 mt-0.5" />
                <span>
                  MOHAMED SMIHA
                  <br />
                  20000 Casablanca
                </span>
              </li>
              <li className="flex items-center gap-2 text-white">
                <Phone className="w-4 h-4 text-[#65891c] shrink-0" />
                <a
                  href="tel:+212649557449"
                  className="hover:text-[#bafc0c] transition-colors"
                >
                  +212 649-557449
                </a>
              </li>
              <li className="flex items-center gap-2 text-white">
                <Mail className="w-4 h-4 text-[#65891c] shrink-0" />
                <a
                  href="mailto:advertisingstallion@gmail.com"
                  className="break-all hover:text-[#bafc0c] transition-colors"
                >
                  advertisingstallion@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white text-sm text-center md:text-left">
            &copy; {currentYear} Stallion Advertising. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a
              href="/privacy"
              className="text-white hover:text-[#bafc0c] underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-white hover:text-[#bafc0c] underline underline-offset-4 transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/cookies"
              className="text-white hover:text-[#bafc0c] underline underline-offset-4 transition-colors"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
