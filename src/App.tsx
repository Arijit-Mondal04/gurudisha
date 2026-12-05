import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Plus, Minus } from 'lucide-react';

// ===== EDIT HERE =====
const WEB3FORMS_KEY = 'ccc06bff-26f0-41d7-8716-cb3854c5e80d';
const WHATSAPP_NUMBER = '919999999999'; // 91 + your 10-digit number
const SERVICE_AREA = 'Belgharia & Nearby Areas';
const SHOW_WHATSAPP = false; // Change to true whenever you're ready

type RoleTab = 'parent' | 'tutor';

interface FormStatus {
  type: 'idle' | 'loading' | 'success' | 'error';
  message: string;
}

const ASSURANCE_CARDS = [
  {
    num: '01',
    title: '100% ID & Degree Verified',
    desc: 'Every tutor goes through Aadhaar and qualification verification before visiting your home.',
  },
  {
    num: '02',
    title: 'Free Replacement Guarantee',
    desc: "If your child doesn't connect with the tutor in the first week, we assign a new one at zero extra cost.",
  },
  {
    num: '03',
    title: 'Fee Protection',
    desc: 'Your initial tuition fees are protected through GuruDisha—no risk of a tutor disappearing mid-month.',
  },
  {
    num: '04',
    title: 'Hyperlocal Matching',
    desc: 'We match you with tutors living within 3–4 km so classes stay punctual and consistent.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Share Your Requirements',
    desc: "Fill out the 1-minute form below with your child's class, board, subjects, and locality.",
  },
  {
    num: '02',
    title: 'Review Verified Profiles',
    desc: 'Within 24–48 hours, we send you 2–3 pre-screened nearby tutor profiles with qualifications and experience.',
  },
  {
    num: '03',
    title: 'Confirm & Start Learning',
    desc: 'Choose your preferred tutor, pay securely through GuruDisha, and begin regular home classes right away.',
  },
];

const FAQS = [
  {
    q: "What if we aren't happy with the tutor after starting?",
    a: "We don't offer unpaid demo classes so tutors can focus 100% on serious students. Instead, we protect parents with a Free Replacement Guarantee—if the match isn't right in the first week, we replace the tutor at no extra cost.",
  },
  {
    q: 'How do you verify tutors?',
    a: 'Every tutor submits a government ID (Aadhaar), college/degree proof, and completes a quick screening call with our team before their profile is shared with any parent.',
  },
  {
    q: 'How do monthly fee payments work?',
    a: "For the first two months, parents pay the tuition fee securely to GuruDisha via UPI, and we disburse the tutor's share. This ensures complete fee protection and replacement coverage.",
  },
  {
    q: 'What is the commission for tutors?',
    a: "Registration is 100% free. Once you are matched and start teaching, GuruDisha charges 1 month's tuition fee split across 2 instalments (50% in Month 1, 50% in Month 2). From Month 3 onwards, you keep 100% of your fees.",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<RoleTab>('tutor');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [status, setStatus] = useState<FormStatus>({ type: 'idle', message: '' });

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20GuruDisha%2C%20I%20am%20looking%20for%20a%20home%20tutor.`;

  const scrollToForm = (role: RoleTab) => {
    setActiveTab(role);
    setStatus({ type: 'idle', message: '' });
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>, subject: string) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', WEB3FORMS_KEY);
    formData.append('subject', subject);

    setStatus({ type: 'loading', message: 'Submitting your details...' });

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setStatus({
          type: 'success',
          message: 'Received! Our team will reach out to you on WhatsApp within 24 hours.',
        });
        form.reset();
      } else {
        setStatus({
          type: 'error',
          message: 'Something went wrong. Please message us directly on WhatsApp.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error. Please message us directly on WhatsApp.',
      });
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20';

  return (
    <div className="min-h-screen bg-cream text-navy antialiased">
      {/* 1. NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-border/70 bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 shadow-xs">
              <img src="/logo.png" alt="GuruDisha Logo" className="h-full w-full object-contain" />
            </div>
            <span className="text-xl font-bold tracking-tight text-navy">GuruDisha</span>
          </a>

          <nav className="flex items-center gap-8">
            <a href="#how-it-works" className="hidden text-sm font-medium text-navy/80 transition hover:text-teal md:inline">
              How It Works
            </a>
            <a href="#for-tutors" className="hidden text-sm font-medium text-navy/80 transition hover:text-teal md:inline">
              For Tutors
            </a>
            <a href="#faq" className="hidden text-sm font-medium text-navy/80 transition hover:text-teal md:inline">
              FAQs
            </a>
            <button
              onClick={() => scrollToForm('parent')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-dark"
            >
              Find a tutor <ArrowUpRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden bg-white px-6 py-16 lg:py-24">
        {/* Soft organic sage circle behind the right arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-24 hidden h-[520px] w-[520px] rounded-full bg-sage-circle lg:block"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-teal uppercase">
              <span className="h-2 w-2 rounded-full bg-teal" />
              Verified Tutors / Belgharia &amp; Nearby
            </div>

            <h1 className="font-serif text-4xl leading-[1.12] font-normal text-navy sm:text-5xl lg:text-[3.5rem]">
              Verified Home Tutors in Your Neighbourhood — Zero Hassle.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
              Background-checked private tutors for CBSE, ICSE &amp; State Boards (Class 1–12).
              Verified profiles, transparent fees, and a guaranteed free replacement if it’s not a fit.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => scrollToForm('parent')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-dark"
              >
                Find a tutor <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => scrollToForm('tutor')}
                className="cursor-pointer rounded-lg border border-border bg-cream px-6 py-3 text-sm font-semibold text-navy transition hover:bg-slate-100"
              >
                Register as teacher
              </button>
            </div>

            <p className="mt-6 text-xs font-medium text-teal">
              100% ID &amp; degree verified &nbsp;·&nbsp; Local tutors, personal attention
            </p>
          </div>

          {/* Right Arch Card */}
          <div className="lg:col-span-6 lg:pl-8">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-t-[160px] rounded-b-2xl bg-navy px-8 pt-20 pb-14 text-white shadow-xl sm:px-12 sm:pt-24 sm:pb-16">
              {/* Subtle arch ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-6 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full border border-white/10"
              />

              <div className="relative z-10">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-slate-300 uppercase">
                  A little guidance.
                </p>
                <h2 className="mt-4 font-serif text-4xl leading-tight font-normal text-white sm:text-[2.75rem]">
                  A world of possibility.
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-slate-300">
                  The right teacher.
                  <br />
                  Right in your neighbourhood.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {['CBSE', 'ICSE', 'State Boards'].map((board) => (
                    <span
                      key={board}
                      className="rounded-full border border-white/25 px-3.5 py-1 text-xs font-medium text-slate-200"
                    >
                      {board}
                    </span>
                  ))}
                </div>

                <p className="mt-8 text-xs font-bold tracking-widest text-amber uppercase">
                  Class 1–12
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ASSURANCE CARDS */}
      <section className="bg-white px-6 pt-4 pb-20">
        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ASSURANCE_CARDS.map((card) => (
            <div
              key={card.num}
              className="rounded-2xl border border-border bg-white p-7 transition hover:border-teal/40 hover:shadow-sm"
            >
              <p className="text-xs font-bold text-teal">{card.num}</p>
              <h3 className="mt-4 text-lg font-bold leading-snug text-navy">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="border-t border-border/60 bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-wider text-teal uppercase">
                A simple path forward
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal text-navy sm:text-4xl">
                How GuruDisha Works
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Skip random WhatsApp forwards and unverified listings. Start classes in 3 simple steps.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.num} className="group">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-teal">{step.num}</span>
                  <ArrowUpRight className="h-5 w-5 text-teal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOR TUTORS BANNER */}
      <section id="for-tutors" className="bg-white px-6 py-12 pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-navy px-8 py-14 text-white sm:px-14 sm:py-16">
          {/* Decorative concentric circles on right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-16 h-[420px] w-[420px] rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-4 h-[320px] w-[320px] rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-10 h-[220px] w-[220px] rounded-full border border-white/10"
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-slate-300 uppercase">
                For the teachers who make a difference
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-tight font-normal text-white sm:text-4xl">
                Teach Near Your Home. Zero Registration or Lead Fees.
              </h2>
              <p className="mt-4 text-sm text-slate-300 sm:text-base">
                Stop paying for “coins” just to unlock parent phone numbers that never pick up.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>₹0 registration fee and ₹0 lead charges</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>Verified, genuine parent requests near your locality</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>1 month’s fee split over 2 months—paid only after you start earning</span>
                </li>
              </ul>

              <button
                onClick={() => scrollToForm('tutor')}
                className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-amber px-6 py-3 text-sm font-bold text-navy transition hover:brightness-95"
              >
                Register as teacher <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. REGISTRATION SECTION */}
      <section id="apply" className="relative overflow-hidden bg-sage px-6 py-20 lg:py-24">
        {/* Decorative concentric circles on left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -left-40 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-navy/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -left-28 h-[400px] w-[400px] -translate-y-1/2 rounded-full border border-navy/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -left-16 h-[280px] w-[280px] -translate-y-1/2 rounded-full border border-navy/10"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-wider text-teal uppercase">Let’s get started</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight font-normal text-navy sm:text-5xl">
              Get Started with GuruDisha
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              Select your role below and we’ll reach out on WhatsApp within 24 hours.
            </p>

          {SHOW_WHATSAPP && (
            <div className="mt-8">
              <p className="text-xs text-muted">Prefer a conversation?</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-bold text-teal hover:underline"
              >
                Chat on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}
          </div>
          

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 grid grid-cols-2 rounded-xl bg-cream p-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('parent');
                    setStatus({ type: 'idle', message: '' });
                  }}
                  className={`cursor-pointer rounded-lg py-2.5 text-sm font-semibold transition ${
                    activeTab === 'parent' ? 'bg-navy text-white shadow-xs' : 'text-muted hover:text-navy'
                  }`}
                >
                  I’m a Parent
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('tutor');
                    setStatus({ type: 'idle', message: '' });
                  }}
                  className={`cursor-pointer rounded-lg py-2.5 text-sm font-semibold transition ${
                    activeTab === 'tutor' ? 'bg-navy text-white shadow-xs' : 'text-muted hover:text-navy'
                  }`}
                >
                  I’m a Teacher
                </button>
              </div>

              {activeTab === 'parent' ? (
                <form
                  onSubmit={(e) => handleSubmit(e, 'New Parent Request - GuruDisha')}
                  className="space-y-4"
                >
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">Parent’s Name</label>
                    <input name="parent_name" required placeholder="e.g., Rahul Chatterjee" className={inputClass} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">WhatsApp / Phone Number</label>
                    <input type="tel" name="phone" required placeholder="e.g., 98300 XXXXX" className={inputClass} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">Student’s Class &amp; Board</label>
                    <input name="class_board" required placeholder="e.g., Class 10, ICSE" className={inputClass} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">Subjects Needed</label>
                    <input name="subjects" required placeholder="e.g., Maths & Science" className={inputClass} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">Locality / Area &amp; Pincode</label>
                    <input name="locality" required placeholder="e.g., Belgharia, 700056" className={inputClass} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">
                      Monthly Budget &amp; Preferred Days (Optional)
                    </label>
                    <input name="budget_notes" placeholder="e.g., ₹3,500/month, 3 days a week" className={inputClass} />
                  </div>
                  <button
                    type="submit"
                    disabled={status.type === 'loading'}
                    className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-teal py-3 text-sm font-semibold text-white transition hover:bg-teal-dark disabled:opacity-60"
                  >
                    {status.type === 'loading' ? 'Submitting...' : 'Request Verified Tutors'}
                    {status.type !== 'loading' && <ArrowUpRight className="h-4 w-4" />}
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={(e) => handleSubmit(e, 'New Tutor Registration - GuruDisha')}
                  className="space-y-4"
                >
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">Full Name</label>
                    <input name="tutor_name" required placeholder="e.g., Ananya Sen" className={inputClass} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">WhatsApp / Phone Number</label>
                    <input type="tel" name="phone" required placeholder="e.g., 98300 XXXXX" className={inputClass} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">
                      Highest Qualification / Current College
                    </label>
                    <input
                      name="qualification"
                      required
                      placeholder="e.g., B.Tech 3rd Year / M.Sc Maths"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">
                      Classes &amp; Subjects You Teach
                    </label>
                    <input
                      name="subjects"
                      required
                      placeholder="e.g., Class 6–10 Maths, Physics"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">Areas You Can Travel To</label>
                    <input
                      name="areas"
                      required
                      placeholder="e.g., Belgharia, Dunlop, Sodepur"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy">Teaching Experience</label>
                    <select name="experience" required className={inputClass}>
                      <option value="Fresher">Fresher (Ready to start)</option>
                      <option value="1-2 years">1–2 Years</option>
                      <option value="3+ years">3+ Years</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={status.type === 'loading'}
                    className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-teal py-3 text-sm font-semibold text-white transition hover:bg-teal-dark disabled:opacity-60"
                  >
                    {status.type === 'loading' ? 'Submitting...' : 'Register as Teacher (₹0 Fee)'}
                    {status.type !== 'loading' && <ArrowUpRight className="h-4 w-4" />}
                  </button>
                </form>
              )}

              {status.type !== 'idle' && (
                <div
                  className={`mt-4 rounded-lg px-4 py-3 text-sm font-medium ${
                    status.type === 'success'
                      ? 'bg-sage text-teal-dark'
                      : status.type === 'error'
                        ? 'bg-red-50 text-red-700'
                        : 'bg-cream text-muted'
                  }`}
                >
                  {status.message}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="bg-cream px-6 py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold tracking-wider text-teal uppercase">Here to help</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight font-normal text-navy">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-border border-b border-border lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5 first:pt-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-bold text-navy"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-teal" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-teal" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-muted">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-navy px-6 py-12 text-slate-300">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-8 pb-8 md:flex-row md:items-center">
            <a href="#" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5">
                <img src="/logo.png" alt="GuruDisha Logo" className="h-full w-full object-contain" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">GuruDisha</span>
            </a>

            <div className="text-sm leading-relaxed text-slate-300">
              <p className="font-medium text-white">Verified Home Tutors</p>
              <p>Serving {SERVICE_AREA}</p>
            </div>

            <div className="text-sm text-slate-300">
              Contact:{' '}
              <a href="mailto:contact.gurudisha@gmail.com" className="text-white hover:underline">
                contact.gurudisha@gmail.com
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>© 2026 GuruDisha. All rights reserved.</p>
          {SHOW_WHATSAPP && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-white hover:text-amber"
            >
              Chat on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          </div>
        </div>
      </footer>
    </div>
  );
}