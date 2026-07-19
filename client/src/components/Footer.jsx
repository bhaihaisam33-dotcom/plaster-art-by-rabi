import { Link } from "react-router-dom";
import { FiInstagram, FiFacebook, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppLink } from "../utils/whatsapp.js";

const Footer = () => {
  return (
    <footer className="bg-ebony text-bone mt-10">
      <div className="container-px mx-auto max-w-7xl pt-12 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <span className="w-9 h-9 rounded-organic-sm bg-bronze flex items-center justify-center shrink-0">
                <span className="w-3.5 h-3.5 rounded-full bg-bone" />
              </span>
              <span className="font-display font-bold text-bone text-base">Plaster Art by Rabi</span>
            </Link>
            <p className="text-xs text-bone/55 leading-relaxed">
              Handcrafted plaster wall art, sculptures and custom casts — made by hand, piece by piece.
            </p>
            <div className="flex items-center gap-2.5 mt-4">
              <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full bg-bone/10 flex items-center justify-center hover:bg-bronze transition-colors">
                <FiInstagram size={14} />
              </a>
              <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-bone/10 flex items-center justify-center hover:bg-bronze transition-colors">
                <FiFacebook size={14} />
              </a>
              <a href={buildWhatsAppLink("Hi! I'd like to ask about a piece from Plaster Art by Rabi.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-8 h-8 rounded-full bg-bone/10 flex items-center justify-center hover:bg-[#25D366] transition-colors">
                <FaWhatsapp size={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-bone/40 mb-4">Shop</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-bone/65">
              <li><Link to="/shop" className="hover:text-bone transition-colors">All Products</Link></li>
              <li><Link to="/shop?category=wall-art" className="hover:text-bone transition-colors">Wall Art</Link></li>
              <li><Link to="/shop?category=sculptures" className="hover:text-bone transition-colors">Sculptures</Link></li>
              <li><Link to="/shop?category=decor-pieces" className="hover:text-bone transition-colors">Decor Pieces</Link></li>
              <li><Link to="/shop?category=custom-orders" className="hover:text-bone transition-colors">Custom Orders</Link></li>
              <li><Link to="/shop?sort=newest" className="hover:text-bone transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-bone/40 mb-4">Account</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-bone/65">
              <li><Link to="/login" className="hover:text-bone transition-colors">Sign In</Link></li>
              <li><Link to="/register" className="hover:text-bone transition-colors">Create Account</Link></li>
              <li><Link to="/dashboard" className="hover:text-bone transition-colors">Dashboard</Link></li>
              <li><Link to="/orders" className="hover:text-bone transition-colors">Order History</Link></li>
              <li><Link to="/wishlist" className="hover:text-bone transition-colors">Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-bone transition-colors">Cart</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-bone/40 mb-4">Info</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-bone/65">
              <li><Link to="/about" className="hover:text-bone transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-bone transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-bone/40 mb-4">Contact</h4>
            <ul className="flex flex-col gap-3 text-xs text-bone/65">
              <li className="flex items-start gap-2">
                <FiMail className="text-bronze shrink-0 mt-0.5" size={12} />
                <a href="mailto:tanveerrabi1122@gmail.com" className="hover:text-bone transition-colors break-all">
                  tanveerrabi1122@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FiPhone className="text-bronze shrink-0" size={12} />
                <a href="tel:03267498636" className="hover:text-bone transition-colors">0326 7498636</a>
              </li>
              <li className="flex items-center gap-2">
                <FaWhatsapp className="text-bronze shrink-0" size={12} />
                <a href={buildWhatsAppLink("Hi! I'd like to ask about a piece from Plaster Art by Rabi.")} target="_blank" rel="noopener noreferrer" className="hover:text-bone transition-colors">
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FiMapPin className="text-bronze shrink-0" size={12} />
                <span>Pakistan · ships nationwide</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-bone/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-bone/40">
          <span>© {new Date().getFullYear()} Plaster Art by Rabi. All rights reserved.</span>
          <span>Handcrafted with care, every single piece.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
