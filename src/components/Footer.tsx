import { PERSONAL_INFO } from "../constants";
import { Mail, Phone, MapPin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-4xl font-serif mb-6">Liên Hệ</h2>
            <p className="text-slate-400 mb-8 max-w-md">
              Tôi luôn sẵn sàng cho các cơ hội công việc mới và những thử thách thú vị. Đừng ngần ngại liên hệ với tôi qua các kênh dưới đây.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                  <Mail size={20} className="text-brand-primary" />
                </div>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-brand-primary transition-colors text-slate-300">
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                  <Phone size={20} className="text-brand-primary" />
                </div>
                <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:text-brand-primary transition-colors text-slate-300">
                  {PERSONAL_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                  <MapPin size={20} className="text-brand-primary" />
                </div>
                <span className="text-slate-300">{PERSONAL_INFO.address}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Họ và tên</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-primary transition-colors text-white"
                  placeholder="Tên của bạn"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-primary transition-colors text-white"
                  placeholder="Nhập Email"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Lời nhắn</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-primary transition-colors resize-none text-white"
                  placeholder="Tôi có thể giúp gì cho bạn?"
                ></textarea>
              </div>
              <button className="w-full py-4 bg-brand-primary text-white font-bold rounded-xl hover:bg-brand-accent transition-all">
                Gửi tin nhắn
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-500 tracking-widest uppercase">
          <div>© 2026 {PERSONAL_INFO.name}. All rights reserved.</div>
          <div className="flex items-center gap-2">
            {/* <Heart size={14} className="text-red-500 fill-red-500" />  */}
          </div>
        </div>
      </div>
    </footer>
  );
}
