import { motion } from "motion/react";
import { Briefcase } from "lucide-react";
import { PERSONAL_INFO } from "../constants";

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-slate-50 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="p-3 bg-brand-primary/5 rounded-xl text-brand-primary border border-brand-primary/10">
            <Briefcase size={24} />
          </div>
          <h2 className="text-3xl text-brand-text">Kinh nghiệm làm việc</h2>
        </motion.div>
        
        <div className="space-y-12">
          {PERSONAL_INFO.experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 10 }}
              className="relative pl-8 border-l border-gray-200 pb-4 last:pb-0 group"
            >
              <div className="absolute left-[-4.5px] top-0 w-2 h-2 rounded-full bg-brand-primary group-hover:scale-150 transition-transform"></div>
              
              <div className="mb-1 text-xs font-bold text-brand-primary uppercase tracking-widest">
                {exp.period}
              </div>
              <h3 className="text-xl font-bold text-brand-text mb-1">{exp.company}</h3>
              <div className="text-brand-accent font-medium mb-4 italic text-sm">{exp.position}</div>
              <p className="text-brand-muted leading-relaxed text-sm">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
