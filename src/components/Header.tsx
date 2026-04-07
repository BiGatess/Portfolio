import { motion } from "motion/react";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { PERSONAL_INFO } from "../constants";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-brand-primary font-serif text-xl font-bold tracking-tight"
        >
          {PERSONAL_INFO.name}
        </motion.div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#about" className="hover:text-brand-primary transition-colors">Giới thiệu</a>
          <a href="#experience" className="hover:text-brand-primary transition-colors">Kinh nghiệm</a>
          <a href="#education" className="hover:text-brand-primary transition-colors">Học vấn & Kỹ năng</a>
          <a href="#contact" className="px-4 py-2 bg-brand-primary text-white rounded-full hover:bg-opacity-90 transition-all">Liên hệ</a>
        </nav>
        
        <div className="md:hidden flex items-center gap-4">
           <a href={`mailto:${PERSONAL_INFO.email}`} className="p-2 text-brand-primary">
             <Mail size={20} />
           </a>
        </div>
      </div>
    </header>
  );
}
