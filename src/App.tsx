/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronRight, CheckCircle, Video, Clock, MessageSquare, Star, ShieldCheck, Zap, Lock, Target, Radio, Send, Loader2 } from 'lucide-react';

const App = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  // --- إعدادات الربط ---
  // 1. حط هنا رابط Web App اللي غاتخرجو من Google Apps Script
  const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbw1N3OL9f07GvMZmUa0CvFj3PCWMsKN5pybGahwuheKboqe5taSqfpoiFud6L3USA-f/exec"; 
  // 2. حط هنا الـ Token ديال البوت (Telegram)
  const TELEGRAM_BOT_TOKEN = "8268161527:AAF9viqnFdaWFmTWvS0zamr_WtmBn9iZmZc"; 
  // 3. حط هنا الـ Chat ID ديالك
  const TELEGRAM_CHAT_ID = "6983717553"; 
  // 4. رقم الواتساب
  const WHATSAPP_NUMBER = "212609593271";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const formData = {
      name: name,
      phone: phone,
      date: new Date().toLocaleString('ar-MA'),
      sheetName: "Sheet2" // هادي هي اللي كتقول للسكربت يمشي لـ Sheet2
    };

    try {
      // 1. الإرسال لـ Google Sheets (بواسطة Apps Script)
      if (GOOGLE_SHEET_URL) {
        await fetch(GOOGLE_SHEET_URL, {
          method: 'POST',
          mode: 'no-cors', // مهمة بزاف باش مايوقعش مشكل CORS
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      }

      // 2. الإرسال لـ Telegram
      if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
        const text = `🚀 *طلب تسجيل جديد (الزاوية 2)*\n\n👤 *الإسم:* ${name}\n📱 *الهاتف:* ${phone}\n📅 *التاريخ:* ${formData.date}`;
        await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: text,
            parse_mode: 'Markdown'
          })
        });
      }

      // 3. التحويل للواتساب
      const waMsg = `السلام عليكم، بغيت نتسجل في باك 6 تداريب. الإسم: ${name}, الهاتف: ${phone}`;
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`;
      window.open(waUrl, '_blank');
      
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 dir-rtl selection:bg-blue-100" dir="rtl">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse-soft { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.05); } }
        .animate-pulse-soft { animation: pulse-soft 2s infinite ease-in-out; }
      `}} />

      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-black text-blue-700 tracking-tighter uppercase">ORANUSS ACADEMY</div>
          <div className="text-xl font-black text-slate-800 tracking-tighter uppercase border-r-2 border-slate-200 pr-4">KELMA TEAM</div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-20 lg:py-32 bg-slate-950 text-white overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center lg:text-right">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-400 text-sm font-bold px-4 py-1.5 rounded-full mb-6 border border-blue-600/30">
              <Target size={16} /> مشروع تعليمي وتطبيقي كيركّز على النتائج
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-[1.2]">
              ملّك أسرار التسويق الحقيقي في <span className="text-blue-500 underline decoration-blue-500/30">أقوى عرض</span> تطبيقي بالمغرب
            </h1>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed font-light">
              6 تداريب متكاملة كتاخدك من الجذور حتى لأدق التفاصيل العملية. كنرافقوك خطوة بخطوة وكنطبّقو على مشاريع حقيقية باش تبني استراتيجية تناسبك.
            </p>
            <a href="#register" className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-5 rounded-2xl font-bold text-xl inline-flex items-center gap-3 transition-all transform hover:scale-105 shadow-[0_20px_40px_rgba(37,99,235,0.3)]">
              احجز مقعدك الآن <ChevronRight size={24} />
            </a>
          </div>
        </div>
        <div className="absolute top-1/2 -left-20 w-96 h-96 bg-blue-600/10 blur-[150px] rounded-full"></div>
      </section>

      {/* Modern High-End Features (Refined Design) */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-10">
            {/* Live Sessions */}
            <div className="group relative p-1 rounded-[2.5rem] bg-white shadow-xl shadow-slate-200/50 border border-slate-100 transition-all duration-500 hover:-translate-y-2">
              <div className="p-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-blue-600 text-white rounded-3xl flex items-center justify-center mb-8 rotate-3 group-hover:rotate-0 transition-transform shadow-lg shadow-blue-200">
                  <Radio size={40} className="animate-pulse-soft" />
                </div>
                <h3 className="text-2xl font-black mb-4 text-slate-800 tracking-tight">حصص مباشرة (Live)</h3>
                <p className="text-slate-500 leading-relaxed font-medium text-sm">حصص عبر <span className="text-blue-600 font-bold">Google Meet</span> بمواعيد محددة. كتشوف التطبيق المباشر وكتتفاعل مع الكوتش في الحين.</p>
                <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-4 py-1.5 rounded-full">تفاعل حي ومباشر</div>
              </div>
            </div>

            {/* Private Contact */}
            <div className="group relative p-1 rounded-[2.5rem] bg-white shadow-xl shadow-slate-200/50 border border-slate-100 transition-all duration-500 hover:-translate-y-2 md:translate-y-8">
              <div className="p-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-orange-500 text-white rounded-3xl flex items-center justify-center mb-8 -rotate-3 group-hover:rotate-0 transition-transform shadow-lg shadow-orange-200">
                  <Lock size={38} />
                </div>
                <h3 className="text-2xl font-black mb-4 text-slate-800 tracking-tight">تواصل مباشر وخاص</h3>
                <p className="text-slate-500 leading-relaxed font-medium text-sm">عندك الحق تواصل مباشرة في <span className="text-orange-600 font-bold">الخاص</span> مع الكوتش ديالك باش يجاوبك ويصلح ليك الأخطاء الشخصية.</p>
                <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-4 py-1.5 rounded-full">سرية وخصوصية تامة</div>
              </div>
            </div>

            {/* Lifetime Access */}
            <div className="group relative p-1 rounded-[2.5rem] bg-white shadow-xl shadow-slate-200/50 border border-slate-100 transition-all duration-500 hover:-translate-y-2">
              <div className="p-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-green-600 text-white rounded-3xl flex items-center justify-center mb-8 rotate-6 group-hover:rotate-0 transition-transform shadow-lg shadow-green-200">
                  <Clock size={38} />
                </div>
                <h3 className="text-2xl font-black mb-4 text-slate-800 tracking-tight">تسجيلات مدى الحياة</h3>
                <p className="text-slate-500 leading-relaxed font-medium text-sm">إلى فاتك اللايف، كاع الحصص كيبقاو مسجلين عندك بـ <span className="text-green-600 font-bold">جودة عالية</span> تقدر ترجع ليهم في أي وقت.</p>
                <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-green-600 uppercase tracking-widest bg-green-50 px-4 py-1.5 rounded-full">أرشيفك الخاص للأبد</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black mb-4 italic tracking-tighter">6 مهارات كيكملو بعضياتهم</h2>
            <p className="text-slate-400">من الفكرة حتى للمبيعة الأولى، حنا معاك.</p>
          </div>
          
          <div className="space-y-8">
            <div className="p-8 md:p-12 rounded-[2.5rem] bg-blue-600 text-white shadow-2xl relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm"><Zap size={32} /></div>
                  <h4 className="font-black text-3xl uppercase tracking-tight">Oranuss Marketing</h4>
                </div>
                <p className="text-blue-100 mb-8 text-xl font-light italic">"التسويق الحقيقي لي كيدخل الفلوس، ماشي غير نظريات."</p>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  {[
                    "أسرار سيكولوجية الشراء والقرار",
                    "الكتابات الإعلانية (Copywriting) رابحة",
                    "سكريبتات الفيديوهات الإعلانية المؤثرة",
                    "صناعة العروض القوية (Offers)",
                    "الاستراتيجية التسويقية المتكاملة",
                    "الفرق الذكي بين المحتوى والإعلان"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 bg-white/10 p-3 rounded-xl border border-white/10 hover:bg-white/20 transition-colors">
                      <CheckCircle size={18} className="text-blue-200 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Media Buying الاحترافي (FB, IG, TikTok)",
                "إدارة السوشيال ميديا وبناء الهوية",
                "أدوات الذكاء الاصطناعي (AI Tools)",
                "الأوتوميشن (Automation)",
                "فن الإغلاق (Closing) وإقناع الزبناء"
              ].map((t, i) => (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-4 hover:border-blue-200 transition-all cursor-default group">
                  <div className="bg-blue-600 text-white p-1.5 rounded-lg group-hover:scale-110 transition-transform"><CheckCircle size={18} /></div>
                  <span className="font-bold text-slate-700">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="register" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white p-10 md:p-16 rounded-[3rem] border border-slate-200 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-black text-center mb-4 italic tracking-tight">حجز مكانك الآن</h3>
              <p className="text-center text-slate-500 mb-12 text-sm">طرح سؤالك بوضوح.. شارك تطبيقك.. وخذ Feedback حقيقي.</p>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="relative group">
                  <label className="block text-xs font-bold text-slate-400 mb-2 mr-2 uppercase tracking-widest transition-colors group-focus-within:text-blue-600">الإسم الكامل</label>
                  <input 
                    type="text" required placeholder="الإسم ديالك هنا"
                    className="w-full px-8 py-5 rounded-2xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-blue-600 outline-none transition-all text-right shadow-inner"
                    value={name} onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="relative group">
                  <label className="block text-xs font-bold text-slate-400 mb-2 mr-2 uppercase tracking-widest transition-colors group-focus-within:text-blue-600">رقم الهاتف</label>
                  <input 
                    type="tel" required placeholder="06XXXXXXXX"
                    className="w-full px-8 py-5 rounded-2xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-blue-600 outline-none transition-all text-right shadow-inner font-mono"
                    value={phone} onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                
                <button 
                  type="submit" disabled={isSubmitting}
                  className="w-full bg-slate-900 hover:bg-blue-600 text-white py-6 rounded-2xl font-black text-xl shadow-xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50 group overflow-hidden"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" size={24} /> : (
                    <>
                      <span>إرسال الطلب وبدأ التكوين</span>
                      <Send size={24} className="group-hover:translate-x-[-5px] group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>

                {status === 'success' && <div className="p-4 bg-green-50 text-green-700 rounded-xl text-center font-bold animate-bounce mt-4">تم الحجز! جاري التحويل للواتساب...</div>}
                {status === 'error' && <div className="p-4 bg-red-50 text-red-700 rounded-xl text-center font-bold mt-4">مشكل تقني! تواصل معنا مباشرة.</div>}
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-16 bg-white border-t border-slate-100 text-center">
        <div className="flex justify-center gap-6 mb-6 font-black tracking-tighter uppercase text-sm">
          <span className="text-blue-700">ORANUSS ACADEMY</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-800">KELMA TEAM</span>
        </div>
        <p className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-bold italic mb-4">جميع الحقوق محفوظة © 2026</p>
      </footer>
    </div>
  );
};

export default App;

