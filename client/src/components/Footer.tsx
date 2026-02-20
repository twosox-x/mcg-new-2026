import { Link } from "wouter";
import logo from "@assets/Logo_1771574218894.png";
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <img src={logo} alt="MCG Career College" className="h-12 bg-white/10 p-2 rounded-lg" />
            <p className="text-white/80 text-sm leading-relaxed">
              Empowering students with practical skills and career-focused education. Your future starts here.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent hover:text-white transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-display">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Programs", href: "/programs" },
                { label: "Admissions", href: "/contact" },
                { label: "About Us", href: "/about" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-white/70 hover:text-accent transition-colors cursor-pointer text-sm">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-display">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-white/70 text-sm">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>Montreal Campus<br/>123 Education Blvd, Suite 200</span>
              </li>
              <li className="flex items-center space-x-3 text-white/70 text-sm">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>(514) 555-0123</span>
              </li>
              <li className="flex items-center space-x-3 text-white/70 text-sm">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>admissions@mcgcollege.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-display">Newsletter</h4>
            <p className="text-white/70 text-sm mb-4">Stay updated with our latest news and events.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter email" 
                className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm w-full focus:outline-none focus:border-accent text-white placeholder:text-white/40"
              />
              <button className="bg-accent text-white px-3 py-2 rounded-lg font-bold text-sm hover:bg-accent/90 transition-colors">
                Go
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} MCG Career College. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
