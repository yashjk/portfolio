import { socials } from "../constants";

const CONTACT_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScf_LXq_SdecumPYRXGfu8vgf5FqwRVdny17ASHW1L8Tsfmiw/viewform?usp=dialog";
const linkFocus = "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050813]";
const descriptions = {
  GitHub: "Code & projects",
  LinkedIn: "Professional profile",
  X: "Thoughts & updates",
  Instagram: "Beyond the code",
};

const Contact = () => (
  <section className="relative max-container" aria-labelledby="contact-heading">
    <p className="mb-4 text-sm uppercase tracking-[0.3em] text-blue-300/80">Contact</p>
    <h1 id="contact-heading" className="head-text">
      Let’s <span className="blue-gradient_text">connect.</span>
    </h1>
    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
      Have a role, a project, or an idea in mind? I’d love to hear about it.
    </p>

    <div className="mt-10 grid gap-6 md:grid-cols-2">
      <div className="flex flex-col rounded-2xl border border-blue-300/20 bg-slate-900/70 p-6 shadow-2xl backdrop-blur-md sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">Start a conversation</p>
        <h2 className="mt-4 text-2xl font-semibold text-white">Tell me what you’re working on.</h2>
        <p className="mt-4 leading-relaxed text-slate-300">
          Share a little about yourself and what you have in mind through my contact form.
          Prefer email? You can reach me directly, too.
        </p>
        <a href={CONTACT_FORM_URL} target="_blank" rel="noopener noreferrer"
          aria-label="Open contact form (opens in a new tab)"
          className={`mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#00c6ff] to-[#0072ff] px-5 py-3 text-center font-semibold text-white transition hover:brightness-110 ${linkFocus}`}>
          Open contact form <span aria-hidden="true">↗</span>
        </a>
        <p className="mt-3 text-center text-sm text-slate-400">Opens Google Forms in a new tab.</p>
        <a href="mailto:injose.joshi@gmail.com"
          className={`mt-5 inline-flex min-h-11 items-center justify-center rounded-lg px-3 py-2 text-sm font-medium text-blue-200 transition hover:text-white ${linkFocus}`}>
          Send an email instead <span className="ml-2" aria-hidden="true">→</span>
        </a>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-md sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-blue-300/25 bg-blue-400/10 font-semibold text-blue-200" aria-hidden="true">YJ</div>
          <div>
            <h2 className="text-xl font-semibold text-white">Yash Joshi</h2>
            <p className="mt-1 text-sm text-slate-400">Full-stack software engineer</p>
          </div>
        </div>
        <dl className="mt-7 space-y-5">
          <div>
            <dt className="text-xs uppercase tracking-widest text-slate-400">Email</dt>
            <dd className="mt-1"><a href="mailto:injose.joshi@gmail.com" className={`inline-block min-h-11 break-all rounded py-2 text-blue-200 transition hover:text-white ${linkFocus}`}>injose.joshi@gmail.com</a></dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-slate-400">Phone</dt>
            <dd className="mt-1"><a href="tel:+917715962489" className={`inline-block min-h-11 rounded py-2 text-blue-200 transition hover:text-white ${linkFocus}`}>+91 77159 62489</a></dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-slate-400">Based in</dt>
            <dd className="mt-2 text-slate-200">Mumbai, India <span className="text-sm text-slate-400">(IST · UTC+5:30)</span></dd>
          </div>
        </dl>
      </div>
    </div>

    <div className="mt-10">
      <h2 className="text-lg font-semibold text-white">Find me elsewhere</h2>
      <ul className="mt-4 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {socials.map((social) => (
          <li key={social.name}>
            <a href={social.link} target="_blank" rel="noopener noreferrer"
              aria-label={`${social.name} (opens in a new tab)`}
              className={`flex h-full min-h-20 items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/60 px-5 py-4 backdrop-blur-md transition hover:border-blue-300/40 hover:bg-slate-800/80 ${linkFocus}`}>
              <span><span className="block font-medium text-slate-100">{social.name}</span><span className="mt-1 block text-xs text-slate-400">{descriptions[social.name]}</span></span>
              <span className="text-blue-300" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Contact;
