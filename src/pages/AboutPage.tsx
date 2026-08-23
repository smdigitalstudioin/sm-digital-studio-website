import { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { Target, Eye, Heart, ArrowRight, UserCheck, Wrench, Sparkles, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  const { siteSettings, techStack, timelineMilestones } = useSite();
  const [selectedTechCategory, setSelectedTechCategory] = useState<string>('All');

  const filteredTech = techStack
    .filter((item) => item.isPublished !== false)
    .filter((item) => {
      if (selectedTechCategory === 'All') return true;
      if (selectedTechCategory === 'Web Development') {
        return item.category === 'Web Development' || item.category === 'Frontend';
      }
      if (selectedTechCategory === 'Analytics') {
        return item.category === 'Analytics' || item.category === 'Analytics & Dashboards';
      }
      if (selectedTechCategory === 'Design') {
        return item.category === 'Design' || item.category === 'Design & Branding';
      }
      if (selectedTechCategory === 'Video') {
        return item.category === 'Video' || item.category === 'Video & Motion' || item.category === 'Video Editing';
      }
      if (selectedTechCategory === 'Deployment') {
        return item.category === 'Deployment' || item.category === 'Development & Deployment';
      }
      return item.category === selectedTechCategory;
    });

  const activeMilestones = timelineMilestones.filter((m) => m.isPublished !== false);

  const getExperienceBadge = (level?: string) => {
    const lvl = level || 'Intermediate (Proficient)';
    if (lvl.toLowerCase().includes('advanced') || lvl.toLowerCase().includes('primary')) {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-100 text-blue-800 inline-flex items-center gap-1.5 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
          <span>{lvl}</span>
        </span>
      );
    }
    if (lvl.toLowerCase().includes('intermediate') || lvl.toLowerCase().includes('proficient')) {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-teal-100 text-teal-800 inline-flex items-center gap-1.5 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
          <span>{lvl}</span>
        </span>
      );
    }
    return (
      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-700 inline-flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
        <span>{lvl}</span>
      </span>
    );
  };

  const categories = [
    'All',
    'Web Development',
    'Analytics',
    'Design',
    'Video',
    'Deployment',
  ];

  const CORE_VALUES = [
    {
      num: '01',
      title: 'Client First',
      description: "We understand the client's goals before designing the solution.",
    },
    {
      num: '02',
      title: 'Quality & Craft',
      description: 'We focus on clean design, reliable development, and attention to detail.',
    },
    {
      num: '03',
      title: 'Transparency',
      description: 'Clear communication, pricing, timelines, and project expectations.',
    },
    {
      num: '04',
      title: 'Innovation',
      description: 'We continuously explore better tools, technologies, and creative approaches.',
    },
    {
      num: '05',
      title: 'Continuous Learning',
      description: 'We improve our skills and processes with every project.',
    },
    {
      num: '06',
      title: 'Business Impact',
      description: 'We focus on solutions that provide practical value, not just visual appeal.',
    },
  ];

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen text-slate-900">
      {/* Hero Header */}
      <section className="bg-[#FAFAFC] py-16 sm:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-xs font-bold uppercase tracking-wider font-mono">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>SM DIGITAL STUDIO • DESIGN • DEVELOP • ANALYZE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-slate-900 max-w-4xl mx-auto">
            {siteSettings.aboutTitle || 'Building Digital Solutions with Design, Technology & Data'}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed font-normal">
            {siteSettings.aboutSubtitle ||
              'SM DIGITAL STUDIO is a digital solutions studio focused on creating modern websites, intelligent dashboards, impactful visual designs, and professional video content for businesses and growing brands.'}
          </p>
          <div className="pt-2">
            <span className="text-xs font-mono text-slate-400 font-semibold uppercase tracking-wider">
              Creative design. Modern technology. Meaningful business solutions.
            </span>
          </div>
        </div>
      </section>

      {/* Company Story & Mission */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Journey Story */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 font-mono">
              OUR JOURNEY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
              {siteSettings.journeyTitle || 'From a Creative Studio to a Digital Solutions Partner'}
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {siteSettings.journeyText1 ||
                'SM DIGITAL STUDIO began with a simple goal: bring creative design and practical technology together to help businesses build a stronger digital presence. What started with visual design has expanded into website development, business intelligence dashboards, and professional video solutions.'}
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {siteSettings.journeyText2 ||
                'Today, we combine design thinking, modern web technologies, analytics, and visual storytelling to deliver practical digital solutions. As we continue to grow, our focus remains on quality, transparency, continuous learning, and creating measurable value for every client.'}
            </p>

            <div className="p-6 rounded-2xl bg-[#0B132B] text-white space-y-2 mt-4 shadow-md">
              <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider">
                // STUDIO POSITIONING
              </span>
              <p className="text-sm font-semibold text-slate-200 leading-relaxed">
                We design and build purpose-driven digital solutions tailored specifically for businesses, startups, and growing brands.
              </p>
            </div>
          </div>

          {/* Right Column: Mission & Vision Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-start gap-4 hover:border-blue-300 transition-colors">
              <div className="p-3 rounded-2xl bg-blue-50 text-blue-600 shrink-0">
                <Target className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold font-heading text-slate-900">Mission Statement</h3>
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-600">Core</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {siteSettings.missionText ||
                    'To create accessible, modern, and effective digital solutions that help businesses communicate better, operate smarter, and grow with confidence.'}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-start gap-4 hover:border-teal-300 transition-colors">
              <div className="p-3 rounded-2xl bg-teal-50 text-teal-600 shrink-0">
                <Eye className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold font-heading text-slate-900">Vision Statement</h3>
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-teal-50 text-teal-600">Future</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {siteSettings.visionText ||
                    'To become a trusted digital solutions partner for businesses by combining creative thinking, modern technology, and data-driven insights.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Core Values Grid */}
      <section className="py-16 bg-[#FAFAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 font-mono">
              GUIDING PRINCIPLES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
              Our Core Values
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              The fundamental principles that guide our craft, client relationships, and project execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((val) => (
              <div
                key={val.num}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
                      {val.num}
                    </span>
                    <span className="text-xs font-mono text-slate-400 uppercase font-semibold">CORE VALUE</span>
                  </div>
                  <h3 className="text-base font-bold font-heading text-slate-900">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders & Leadership Section */}
      <section className="py-20 bg-[#FAFAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 font-mono">
              LEADERSHIP
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
              {siteSettings.foundersTitle || 'Meet the People Behind SM DIGITAL STUDIO'}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              {siteSettings.founderText ||
                'A hands-on creative and technology team focused on building practical digital solutions with thoughtful design, modern development, and data-driven thinking.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Founder 1: Sangamithran S. */}
            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between group hover:border-blue-300 hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white overflow-hidden shrink-0 flex items-center justify-center font-black text-2xl shadow-md border-2 border-white">
                    {siteSettings.founder1Photo ? (
                      <img
                        src={siteSettings.founder1Photo}
                        alt={siteSettings.founder1Name || 'Sangamithran S.'}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>SS</span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-bold font-heading text-slate-900">
                      {siteSettings.founder1Name || 'Sangamithran S.'}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-blue-600 font-mono">
                      {siteSettings.founder1Role || 'Co-Founder & Technology Lead'}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      Web Development • BI & Analytics • Tech Architecture
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-slate-600 text-xs sm:text-sm leading-relaxed">
                  <p>
                    {siteSettings.founder1Bio ||
                      'Focused on web development, data analytics, and emerging technologies, Sangamithran leads the technical direction of SM DIGITAL STUDIO. He works across modern web technologies, business intelligence, and digital product development with a focus on building practical and scalable solutions.'}
                  </p>
                </div>
              </div>

              {/* Founder 1 Quote */}
              <div className="pt-4 border-t border-slate-100 relative bg-blue-50/60 rounded-2xl p-4 border border-blue-100">
                <Quote className="w-4 h-4 text-blue-400 mb-1" />
                <p className="text-xs sm:text-sm font-medium text-slate-800 italic leading-relaxed">
                  &ldquo;{siteSettings.founder1Quote || 'Build with purpose. Learn continuously. Create work that delivers real value.'}&rdquo;
                </p>
              </div>
            </div>

            {/* Founder 2: Mukesh Kumar S */}
            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between group hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white overflow-hidden shrink-0 flex items-center justify-center font-black text-2xl shadow-md border-2 border-white">
                    {siteSettings.founder2Photo ? (
                      <img
                        src={siteSettings.founder2Photo}
                        alt={siteSettings.founder2Name || 'Mukesh Kumar S'}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>MK</span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-bold font-heading text-slate-900">
                      {siteSettings.founder2Name || 'Mukesh Kumar S'}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-emerald-600 font-mono">
                      {siteSettings.founder2Role || 'Co-Founder & Creative Lead'}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      Visual Communication • Graphic Design • Branding & Video
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-slate-600 text-xs sm:text-sm leading-relaxed">
                  <p>
                    {siteSettings.founder2Bio ||
                      'Leads the creative direction of SM DIGITAL STUDIO, focusing on visual communication, graphic design, branding, and digital content. With an emphasis on clean and purposeful design, the creative team works to turn business ideas into engaging visual experiences.'}
                  </p>
                </div>
              </div>

              {/* Founder 2 Quote */}
              <div className="pt-4 border-t border-slate-100 relative bg-emerald-50/60 rounded-2xl p-4 border border-emerald-100">
                <Quote className="w-4 h-4 text-emerald-400 mb-1" />
                <p className="text-xs sm:text-sm font-medium text-slate-800 italic leading-relaxed">
                  &ldquo;{siteSettings.founder2Quote || 'Good design doesn\'t just look better—it communicates better.'}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology & Tooling Matrix */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 font-mono">
            CAPABILITY SPECTRUM
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Technology & Tooling Matrix
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Our modern development and creative stack engineered for stability, performance, and commercial visual appeal.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedTechCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedTechCategory === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTech.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">{item.category}</span>
                </div>
                {item.subtitle && (
                  <p className="text-xs text-slate-500 leading-relaxed">{item.subtitle}</p>
                )}
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400 uppercase">PROFICIENCY</span>
                {getExperienceBadge(item.experienceLevel)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Studio Timeline Section */}
      {activeMilestones.length > 0 && (
        <section className="py-20 bg-[#FAFAFC] border-t border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14 space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 font-mono">
                STUDIO MILESTONES
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight text-slate-900">
                Studio Evolution & Milestones
              </h2>
            </div>

            <div className="relative border-l-2 border-slate-200 ml-4 md:ml-24 space-y-10">
              {activeMilestones.map((m) => (
                <div key={m.id} className="relative pl-8 group">
                  <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-xs" />
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-bold text-blue-600 tracking-wider uppercase">{m.year || m.period}</span>
                    <h3 className="text-base font-bold font-heading text-slate-900">{m.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">{m.desc || m.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="py-20 text-center max-w-4xl mx-auto px-4">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0B132B] text-white shadow-xl space-y-6">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading">
            Ready to Collaborate with SM DIGITAL STUDIO?
          </h3>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Let’s discuss how we can build high-performing digital solutions for your brand today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/request-quote"
              className="px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2"
            >
              <span>Request Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all border border-white/20"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
