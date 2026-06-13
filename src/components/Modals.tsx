import { X, GraduationCap, ArrowLeft, ArrowRight, BookOpen, Scale, Globe, Stethoscope, Bot, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ModalType } from '../App';

interface ModalsProps {
  activeModal: ModalType;
  setActiveModal: (modal: ModalType) => void;
  closeModals: () => void;
}

export default function Modals({ activeModal, setActiveModal, closeModals }: ModalsProps) {
  return (
    <AnimatePresence>
      {/* Islamiyat Modal */}
      {activeModal === 'islamiyat' && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
            className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] border border-slate-200 dark:border-slate-800"
          >
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative">
              <div className="flex items-center gap-3 text-brand-primary dark:text-brand-secondary">
                 <h2 className="text-3xl font-bold">إسلاميات</h2>
                 <span className="text-3xl">🕌</span>
              </div>
              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full border-none bg-transparent cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar text-right" dir="rtl">
              <section className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                  <GraduationCap className="text-brand-secondary w-5 h-5" />
                  الجامعات والمعاهد الإسلامية التي تُدرِّس علوم القرآن الكريم والسنة النبوية
                </h3>
                <button onClick={() => setActiveModal('universities')} className="group flex items-center justify-between w-full p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-brand-secondary dark:hover:border-brand-secondary transition-colors text-right cursor-pointer">
                  <span className="font-bold text-brand-primary dark:text-brand-secondary group-hover:text-brand-secondary dark:group-hover:text-cyan-400">تصفح قائمة الجامعات والمنح الدراسية</span>
                  <ArrowLeft className="text-slate-400 group-hover:text-brand-secondary group-hover:-translate-x-1 transition-all w-4 h-4" />
                </button>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
                  <BookOpen className="text-slate-700 dark:text-slate-300 w-5 h-5" />
                  <h3 className="text-xl font-bold text-brand-primary dark:text-brand-secondary">القرآن الكريم</h3>
                </div>
                <ul className="space-y-4 pr-2">
                  <li><a href="https://quran.com/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">Quran.com - تلاوة وترجمة</a></li>
                  <li><a href="https://surahquran.com/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">SurahQuran.com - المصحف الإلكتروني</a></li>
                  <li><a href="http://tanzil.net/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">Tanzil.net - تنزيل القرآن</a></li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-2xl">🌸</span>
                  <h3 className="text-xl font-bold text-brand-primary dark:text-brand-secondary">السنة النبوية</h3>
                </div>
                <ul className="space-y-4 pr-2">
                  <li><a href="https://sunnah.com/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">Sunnah.com - كتب الحديث</a></li>
                  <li><a href="https://dorar.net/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">دورار - موسوعة الأحاديث</a></li>
                  <li><a href="http://hadithcollection.com/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">HadithCollection.com</a></li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
                   <Scale className="text-slate-700 dark:text-slate-300 w-5 h-5" />
                   <h3 className="text-xl font-bold text-brand-primary dark:text-brand-secondary">الشريعة الإسلامية</h3>
                </div>
                <ul className="space-y-4 pr-2">
                  <li><a href="https://islamqa.info/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">الإسلام سؤال وجواب</a></li>
                  <li><a href="https://binbaz.org.sa/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">موقع الشيخ ابن باز</a></li>
                  <li><a href="https://alifta.gov.sa/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">اللجنة الدائمة للبحوث العلمية والإفتاء</a></li>
                  <li><a href="https://islamweb.net/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">إسلام ويب</a></li>
                </ul>
              </section>
            </div>

            <div className="p-6 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center gap-4 bg-slate-50 dark:bg-slate-800/50 w-full">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">تم تصميم هذا التطبيق من طرف BOUHLALA - M</p>
              <button onClick={closeModals} className="px-8 py-3 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold rounded-xl transition-colors shadow-md w-full max-w-[280px] border-none cursor-pointer">
                العودة إلى القائمة الرئيسية
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Universities Modal */}
      {activeModal === 'universities' && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
            className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-slate-200 dark:border-slate-800"
          >
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-brand-primary/5 dark:bg-slate-800/50">
              <button onClick={() => setActiveModal('islamiyat')} className="absolute right-6 top-6 p-2 text-slate-500 hover:text-brand-primary dark:hover:text-brand-secondary hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-full flex items-center gap-2 font-bold bg-transparent border-none cursor-pointer">
                <ArrowRight className="w-5 h-5" /> العودة
              </button>

              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer">
                <X className="w-6 h-6" />
              </button>
              
              <GraduationCap className="text-brand-secondary w-12 h-12 mb-3 mt-4" />
              <h2 className="text-xl md:text-2xl font-bold text-center text-brand-primary dark:text-brand-secondary leading-snug px-8">
                بعض أشهر الجامعات والمعاهد الإسلامية التي تُدرِّس علوم القرآن الكريم والسنة النبوية، وتُعد من المؤسسات المعروفة عالميًا في الدراسات الشرعية
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar text-right" dir="rtl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: 'جامعة الأزهر', desc: 'من أقدم وأشهر الجامعات الإسلامية في العالم، وتضم كليات متخصصة في: القرآن وعلومه، الحديث الشريف وعلومه، الشريعة الإسلامية، الدعوة الإسلامية.', url: 'https://azhar.edu.eg/' },
                  { title: 'الجامعة الإسلامية بالمدينة المنورة', desc: 'تشتهر بتدريس: السنة النبوية وعلوم الحديث، التفسير وعلوم القرآن، العقيدة والشريعة، وتوفر منحًا للطلاب الدوليين.', url: 'https://iu.edu.sa/' },
                  { title: 'جامعة أم القرى', desc: 'تضم كلية الدعوة وأصول الدين، وأقسامًا متخصصة في: القراءات، التفسير، السنة وعلومها.', url: 'https://uqu.edu.sa/' },
                  { title: 'جامعة القرآن الكريم والعلوم الإسلامية', desc: 'جامعة متخصصة في علوم القرآن والسنة واللغة العربية والشريعة الإسلامية.', url: 'https://quran-unv.edu.sd/' },
                  { title: 'جامعة قطر – كلية الشريعة', desc: 'توفر برامج: بكالوريوس في القرآن والسنة، ماجستير في التفسير وعلوم القرآن، السنة وعلوم الحديث.', url: 'https://www.qu.edu.qa/ar/sharia' },
                  { title: 'جامعة القصيم', desc: 'تضم برامج متقدمة في: السنة وعلومها، القرآن وعلومه، الدراسات الشرعية.', url: 'https://www.qu.edu.sa/' },
                  { title: 'الجامعة الإسلامية العالمية بماليزيا', desc: 'جامعة حديثة تجمع بين العلوم الشرعية والعلوم المعاصرة، وتستقبل طلابًا من مختلف الدول.', url: 'http://www.iium.edu.my/' },
                  { title: 'جامعة منهاج النبوة', desc: 'جامعة تهتم بدراسة القرآن والسنة وفق المنهج الشرعي، وتوفر الدراسة عن بُعد أيضًا.', url: 'https://www.google.com/search?q=جامعة+منهاج+النبوة' },
                ].map((uni, idx) => (
                  <a key={idx} href={uni.url} target="_blank" rel="noreferrer" className="group p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-brand-secondary transition-all hover:bg-white shadow-sm block">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center justify-between group-hover:text-brand-secondary transition-colors">
                      {uni.title} <ArrowLeft className="w-4 h-4 text-slate-400 rotate-45" />
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{uni.desc}</p>
                  </a>
                ))}
              </div>

              <div className="h-px bg-slate-200 dark:bg-slate-800 w-full my-8" />

              <div>
                 <h3 className="text-xl font-bold text-brand-primary dark:text-brand-secondary mb-6 flex items-center gap-2">
                   <Globe className="w-6 h-6" /> روابط إضافية مفيدة لطلبة العلم
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-emerald-50 dark:bg-emerald-900/10 p-5 rounded-2xl border border-emerald-100 dark:border-emerald-800/30">
                       <h4 className="font-bold text-emerald-800 dark:text-emerald-400 mb-4 border-b border-emerald-200 dark:border-emerald-800 pb-2">جامعات ومعاهد للدراسة عن بُعد</h4>
                       <ul className="space-y-3">
                         <li><a href="https://www.kiu.org/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors text-slate-700 dark:text-slate-300"><ArrowLeft className="w-3.5 h-3.5 text-emerald-500" /> جامعة المعرفة العالمية</a></li>
                         <li><a href="https://www.zadacademy.com/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors text-slate-700 dark:text-slate-300"><ArrowLeft className="w-3.5 h-3.5 text-emerald-500" /> أكاديمية زاد (برنامج علمي)</a></li>
                         <li><a href="https://www.mediu.edu.my/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors text-slate-700 dark:text-slate-300"><ArrowLeft className="w-3.5 h-3.5 text-emerald-500" /> جامعة المدينة العالمية</a></li>
                       </ul>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/10 p-5 rounded-2xl border border-blue-100 dark:border-blue-800/30">
                       <h4 className="font-bold text-blue-800 dark:text-blue-400 mb-4 border-b border-blue-200 dark:border-blue-800 pb-2">المنح والجامعات المجانية</h4>
                       <ul className="space-y-3">
                         <li><a href="https://www.google.com/search?q=أفضل+الجامعات+المجانية+للبكالوريوس+في+الشريعة+الإسلامية" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-blue-600 dark:hover:text-blue-300 transition-colors text-slate-700 dark:text-slate-300"><ArrowLeft className="w-3.5 h-3.5 text-blue-500" /> أفضل الجامعات المجانية لدراسة الشريعة</a></li>
                         <li><a href="https://www.google.com/search?q=منح+دراسية+مجانبة+ممولة+بالكامل+لدراسة+الشريعة+في+السعودية+أو+الدول+العربية" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-blue-600 dark:hover:text-blue-300 transition-colors text-slate-700 dark:text-slate-300"><ArrowLeft className="w-3.5 h-3.5 text-blue-500" /> جامعات توفر منحًا كاملة</a></li>
                       </ul>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Higher Studies Modal */}
      {activeModal === 'higherStudies' && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
            className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] border border-slate-200 dark:border-slate-800"
          >
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-brand-primary/5 dark:bg-slate-800/50">
              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer flex items-center justify-center">
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                 <Stethoscope className="w-8 h-8" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-center text-brand-primary dark:text-brand-secondary px-4 w-full" dir="rtl">
                كل تخصصات الطب البشري
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar text-right" dir="rtl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button onClick={() => setActiveModal('generalMedicine')} className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-800 transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-md text-right w-full cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm shrink-0">1</div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">تخصص الطب البشري (Medicine)</span>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-all group-hover:-translate-x-1 shrink-0" />
                </button>
                {[
                  { name: 'تخصص طب الأسنان (Dentistry)', num: 2 },
                  { name: 'تخصص الصيدلة (Pharmacy)', num: 3 },
                  { name: 'تخصص التمريض (Nursing)', num: 4 },
                  { name: 'تخصص العلوم الطبية التطبيقية', num: 5 },
                  { name: 'تخصص الطب البيطري', num: 6 },
                  { name: 'تخصص العلاج الطبيعي', num: 7 },
                  { name: 'تخصص التصوير الطبي والأشعة', num: 8 },
                ].map((field) => (
                  <a key={field.num} href={`/search/label/${field.name.split(' (')[0]}`} className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-800 transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm">{field.num}</div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{field.name}</span>
                    </div>
                    <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-all group-hover:-translate-x-1" />
                  </a>
                ))}
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center gap-4 bg-slate-50 dark:bg-slate-800/50 w-full">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">تم تصميم هذا التطبيق من طرف BOUHLALA - M</p>
              <button onClick={closeModals} className="px-8 py-3 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold rounded-xl transition-colors shadow-md w-full max-w-[280px] bg-transparent border-none cursor-pointer">
                العودة إلى القائمة الرئيسية
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* General Medicine Modal */}
      {activeModal === 'generalMedicine' && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
            className="bg-white dark:bg-slate-900 w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh] border border-slate-200 dark:border-slate-800"
          >
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-brand-primary/5 dark:bg-slate-800/50">
              <button onClick={() => setActiveModal('higherStudies')} className="absolute right-6 top-6 p-2 text-slate-500 hover:text-brand-primary dark:hover:text-brand-secondary hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-full flex items-center gap-2 font-bold bg-transparent border-none cursor-pointer">
                <ArrowRight className="w-5 h-5" /> العودة
              </button>

              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer">
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                 <Stethoscope className="w-8 h-8" />
              </div>
              
              <h2 className="text-xl md:text-2xl font-bold text-center text-brand-primary dark:text-brand-secondary leading-snug px-8 mb-2" dir="rtl">
                قائمة شاملة ومفيدة لطلاب الطب العام (Médecine Générale)
              </h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 text-center max-w-3xl font-medium" dir="rtl">
                 إذا كنت طالب طب عام، فهذه من أفضل المنصات والمراجع العالمية التي ينصح بها أساتذة الطب والطلاب حول العالم، وتساعدك في الدراسة السريرية والأكاديمية والتحضير للامتحانات.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar text-right space-y-8" dir="rtl">
              
              <div className="space-y-6 max-w-4xl mx-auto w-full">
                {/* 1. المراجع الطبية الأساسية */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-500" /> 1. المراجع الطبية الأساسية
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                     <a href="https://www.msdmanuals.com/professional" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">MSD Manuals Professional</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">يُعد من أشهر المراجع الطبية المجانية في العالم، ويحتوي على آلاف المقالات الطبية.</p>
                     </a>
                     <a href="https://www.merckmanuals.com/professional" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">Merck Manuals Professional</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">مرجع طبي موثوق يستخدمه الأطباء والطلاب منذ أكثر من قرن.</p>
                     </a>
                     <a href="https://www.amboss.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition lg:col-span-2">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">AMBOSS</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">منصة تعليمية متكاملة تجمع بين مكتبة طبية حديثة، آلاف الأسئلة، أدوات سريرية، ومراجعات للامتحانات.</p>
                     </a>
                     <a href="https://accessmedicine.mhmedical.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition lg:col-span-2">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">AccessMedicine (McGraw Hill)</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">مكتبة ضخمة تضم أشهر الكتب الطبية العالمية وتوفر حالات سريرية وفيديوهات تعليمية.</p>
                     </a>
                  </div>
                </div>

                {/* 2. أهم الكتب الطبية */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-500" /> 2. أهم الكتب الطبية
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">الطب الباطني</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                           <a href="https://accessmedicine.mhmedical.com/Book.aspx?bookid=3095" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Harrison's Principles of Internal Medicine</a>
                           <a href="https://www.intl.elsevierhealth.com/davidsons-principles-and-practice-of-medicine-9780702083471.html" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Davidson's Principles and Practice of Medicine</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">علم وظائف الأعضاء</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                          <a href="https://www.us.elsevierhealth.com/guyton-and-hall-textbook-of-medical-physiology-9780323597128.html" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Guyton and Hall Textbook of Medical Physiology</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">علم الأمراض</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                          <a href="https://www.us.elsevierhealth.com/robbins-and-cotran-pathologic-basis-of-disease-9780323531139.html" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Robbins and Cotran Pathologic Basis of Disease</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">التشريح</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                          <a href="https://www.us.elsevierhealth.com/grays-anatomy-for-students-9780323393041.html" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Gray's Anatomy for Students</a>
                          <a href="https://www.us.elsevierhealth.com/netter-atlas-of-human-anatomy-classic-regional-approach-9780323680424.html" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Netter Atlas of Human Anatomy</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 md:col-span-2 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">علم الأدوية</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                          <a href="https://accessmedicine.mhmedical.com/Book.aspx?bookid=2988" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Katzung Basic and Clinical Pharmacology</a>
                        </div>
                     </div>
                  </div>
                </div>

                {/* 3. منصات الفيديو التعليمية */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Monitor className="w-5 h-5 text-blue-500" /> 3. منصات الفيديو التعليمية
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                     <a href="https://www.osmosis.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">Osmosis</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">فيديوهات ورسوم توضيحية مبسطة تساعد على فهم الأمراض والفيزيولوجيا.</p>
                     </a>
                     <a href="https://www.lecturio.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">Lecturio Medical Education</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">دروس ومحاضرات واختبارات للطلاب.</p>
                     </a>
                     <a href="https://onlinemeded.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">OnlineMedEd</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">ممتاز للمرحلة السريرية والتدريب السريري ومراجعة معلوماتك.</p>
                     </a>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">قنوات يوتيوب موصى بها</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400" dir="ltr">Ninja Nerd, Osmosis, Strong Medicine, Armando Hasudungan, MedCram</p>
                     </div>
                  </div>
                </div>

                {/* 4. قواعد البيانات الطبية والبحث العلمي */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-blue-500" /> 4. قواعد البيانات الطبية والبحث العلمي
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                     <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">PubMed</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">أكبر قاعدة بيانات للأبحاث الطبية الحيوية في العالم.</p>
                     </a>
                     <a href="https://www.cochranelibrary.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">Cochrane Library</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">مصدر للمراجعات المنهجية المبنية على الدليل.</p>
                     </a>
                     <a href="https://scholar.google.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">Google Scholar</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">للبحث عن الدراسات والأبحاث العلمية.</p>
                     </a>
                     <a href="https://clinicaltrials.gov/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">ClinicalTrials.gov</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">قاعدة بيانات التجارب السريرية العالمية.</p>
                     </a>
                  </div>
                </div>

                {/* 5. تطبيقات مفيدة لطلاب الطب */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Monitor className="w-5 h-5 text-blue-500" /> 5. تطبيقات مفيدة لطلاب الطب
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                     <a href="https://apps.ankiweb.net/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition text-center">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400">Anki</h4>
                        <p className="text-xs mt-1 text-slate-600 dark:text-slate-400">المراجعة المتباعدة</p>
                     </a>
                     <a href="https://3d4medical.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition text-center">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400">Complete Anatomy</h4>
                        <p className="text-xs mt-1 text-slate-600 dark:text-slate-400">تشريح ثلاثي الأبعاد</p>
                     </a>
                     <a href="https://www.mdcalc.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition text-center">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400">MDCalc</h4>
                        <p className="text-xs mt-1 text-slate-600 dark:text-slate-400">حاسبات سريرية</p>
                     </a>
                     <a href="https://www.medscape.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition text-center">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400">Medscape</h4>
                        <p className="text-xs mt-1 text-slate-600 dark:text-slate-400">أخبار وأدوية</p>
                     </a>
                  </div>
                </div>

                {/* 6. أفضل الجامعات لدراسة الطب */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-blue-500" /> 6. أفضل الجامعات لدراسة الطب
                  </h3>
                  <div className="grid gap-2">
                     <a href="https://hms.harvard.edu/" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition flex items-center gap-3">
                         <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"/> <span className="font-semibold text-slate-800 dark:text-slate-200" dir="ltr">Harvard Medical School</span>
                     </a>
                     <a href="https://www.hopkinsmedicine.org/som" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition flex items-center gap-3">
                         <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"/> <span className="font-semibold text-slate-800 dark:text-slate-200" dir="ltr">Johns Hopkins University School of Medicine</span>
                     </a>
                     <a href="https://med.stanford.edu/" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition flex items-center gap-3">
                         <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"/> <span className="font-semibold text-slate-800 dark:text-slate-200" dir="ltr">Stanford School of Medicine</span>
                     </a>
                     <a href="https://www.medsci.ox.ac.uk/" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition flex items-center gap-3">
                         <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"/> <span className="font-semibold text-slate-800 dark:text-slate-200" dir="ltr">University of Oxford Medical Sciences Division</span>
                     </a>
                  </div>
                </div>

                {/* 7. خطة دراسة مقترحة لطالب الطب */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-blue-500" /> 7. خطة دراسة مقترحة لطالب الطب
                  </h3>
                  <div className="grid gap-4 md:grid-cols-3">
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700 pb-2 mb-2">السنة الأولى والثانية</h4>
                        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 list-disc list-inside">
                           <li>التشريح (Gray's + Netter)</li>
                           <li>الفيزيولوجيا (Guyton)</li>
                           <li>الكيمياء الحيوية</li>
                           <li>Anki يومياً</li>
                        </ul>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700 pb-2 mb-2">السنوات السريرية</h4>
                        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 list-disc list-inside" dir="ltr">
                           <li className="text-right">Harrison</li>
                           <li className="text-right">Davidson</li>
                           <li className="text-right">AMBOSS</li>
                           <li className="text-right">MSD Manuals</li>
                           <li className="text-right">الحالات السريرية</li>
                        </ul>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700 pb-2 mb-2">الامتياز والتدريب</h4>
                        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2 list-disc list-inside">
                           <li>قراءة الإرشادات السريرية الحديثة</li>
                           <li>متابعة PubMed</li>
                           <li>تعلم الطب المبني على الدليل (Evidence-Based Medicine)</li>
                        </ul>
                     </div>
                  </div>
                </div>

                {/* الخلاصة */}
                <div className="p-6 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/30 text-center">
                   <h3 className="text-xl font-bold text-blue-700 dark:text-blue-400 mb-3">الخلاصة</h3>
                   <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed max-w-2xl mx-auto">
                      إذا كنت ستختار 5 مصادر فقط، فاجعلها: <br/> <strong className="text-blue-600 dark:text-blue-300" dir="ltr">AMBOSS, MSD Manuals, Harrison's Principles of Internal Medicine, PubMed, Anki.</strong><br/> هذه المجموعة وحدها كافية لبناء أساس علمي قوي ومواكبة أحدث المعارف الطبية.
                   </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 lg:p-6 border-t border-slate-200 dark:border-slate-800 flex justify-center bg-slate-50 dark:bg-slate-800/50 w-full shrink-0">
              <button onClick={closeModals} className="px-10 py-3 bg-brand-primary dark:bg-brand-secondary text-white font-bold rounded-xl transition-transform hover:-translate-y-1 shadow-lg border-none cursor-pointer w-full md:w-auto">
                إغلاق القائمة
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

    </AnimatePresence>
  );
}
