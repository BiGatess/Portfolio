import { motion } from "motion/react";
import { GraduationCap, Sparkles, CheckCircle2 } from "lucide-react";
import { PERSONAL_INFO } from "../constants";

export default function EducationSkills() {
  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-white rounded-xl text-brand-primary border border-gray-100 shadow-sm">
              <GraduationCap size={24} />
            </div>
            <h2 className="text-3xl text-brand-text">Trình độ học vấn</h2>
          </div>
          
          <motion.div 
            className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm"
            whileHover={{ y: -5, borderColor: "var(--color-brand-primary)" }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 className="text-xl font-bold mb-2 text-brand-text">Đại Học Duy Tân</h3>
            <h3 className="text-xl font-bold mb-2 text-brand-text">Ngành Kinh Doanh Thương Mại</h3>
            <p className="text-brand-primary font-medium mb-4">{PERSONAL_INFO.education}</p>
            <p className="text-brand-muted text-sm leading-relaxed">
              Đang theo học và phát triển các kỹ năng chuyên môn, tích cực tham gia các hoạt động thực tiễn để trau dồi kinh nghiệm.
            </p>
          </motion.div>
        </motion.div>
        
        {/* Skills - Progress Bar Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-white rounded-xl text-brand-primary border border-gray-100 shadow-sm">
              <Sparkles size={24} />
            </div>
            <h2 className="text-3xl text-brand-text">Kỹ năng & Ngôn ngữ</h2>
          </div>
          
          <div className="space-y-8">
            {PERSONAL_INFO.skills.map((skill, index) => (
              <div key={index} className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold tracking-widest uppercase">
                  <span className="text-brand-text">{skill.name}</span>
                  <span className="text-brand-primary">{skill.level}%</span>
                </div>
                <div className="h-[2px] w-full bg-gray-100 relative">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="absolute top-0 left-0 h-full bg-brand-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
