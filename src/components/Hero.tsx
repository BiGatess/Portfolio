import { motion } from "motion/react";
import { PERSONAL_INFO } from "../constants";
import { Calendar, Phone, Mail, MapPin } from "lucide-react";
import profileImg from "../images/Anh1.jpg";

export default function Hero() {
  return (
    <section id="about" className="pt-20 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 bg-brand-primary/5 text-brand-primary text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-brand-primary/10">
            Thông Tin Cá Nhân
          </span>
          <h1 className="text-5xl md:text-7xl text-brand-text mb-6 leading-tight">
            Đỗ Thu Thanh
          </h1>

          <div className="space-y-4 mb-8 text-brand-muted">
            <div className="flex items-center gap-3">
              <Calendar size={18} className="text-brand-primary" />
              <span>Ngày sinh: {PERSONAL_INFO.dob}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-brand-primary" />
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="hover:text-brand-primary transition-colors"
              >
                {PERSONAL_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-brand-primary" />
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="hover:text-brand-primary transition-colors"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-brand-primary" />
              <span>Địa chỉ: {PERSONAL_INFO.address}</span>
            </div>
          </div>

          <p className="text-lg text-brand-muted leading-relaxed max-w-md">
            Hiện là sinh viên năm 3 Đại học Duy Tân, tôi là một người năng động,
            có khả năng thích nghi nhanh và kinh nghiệm dày dặn trong lĩnh vực
            dịch vụ khách hàng và quản lý.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl relative z-10 border border-gray-100">
            <img
              src={profileImg}
              alt="Đỗ Thu Thanh"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-brand-primary/10 rounded-2xl -z-0"></div>
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-brand-primary/5 rounded-full blur-3xl -z-0"></div>
        </motion.div>
      </div>
    </section>
  );
}
