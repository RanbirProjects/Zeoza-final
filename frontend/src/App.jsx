import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { motion, AnimatePresence, MotionConfig, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)
const Globe = lazy(() => import('./Globe.jsx'))

const EMAIL = 'zeoza.solutions@gmail.com', PHONE = '8095220805', LINKEDIN = 'https://www.linkedin.com/in/zeoza/'
const GMAIL = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + EMAIL
const WA = 'https://wa.me/918095220805?text=' + encodeURIComponent('Hello ZeOza, I would like to know more about your collection services.')
const Ic = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
const WaIcon = () => <Ic d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
const MailIcon = () => <Ic d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
const InIcon = () => <Ic d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
const PhIcon = () => <Ic d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1z" />
const Socials = () => <div className="soc">{[['w', WA, 'WhatsApp', <WaIcon />], ['g', GMAIL, 'Gmail', <MailIcon />], ['l', LINKEDIN, 'LinkedIn', <InIcon />], ['p', `tel:+91${PHONE}`, 'Call', <PhIcon />]].map(([c, h, t, i]) => <motion.a key={c} className={c} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={t} title={t} whileHover={{ y: -5, scale: 1.12 }} whileTap={{ scale: .92 }}>{i}</motion.a>)}</div>

const NAV = [['services', 'Services'], ['process', 'Workflow'], ['analytics', 'Analytics'], ['industries', 'Industries'], ['contact', 'Contact']]
const BANKS = [['State Bank of India', 'sbi.co.in'], ['HDFC Bank', 'hdfcbank.com'], ['ICICI Bank', 'icicibank.com'], ['Axis Bank', 'axisbank.com'], ['Kotak', 'kotak.com'], ['Bank of Baroda', 'bankofbaroda.in'], ['Canara Bank', 'canarabank.com'], ['Bajaj Finance', 'bajajfinserv.in'], ['Tata Capital', 'tatacapital.com'], ['Muthoot Finance', 'muthootfinance.com'], ['Shriram Finance', 'shriramfinance.in'], ['L&T Finance', 'ltfinance.com']]
const SERV = [['◈', 'Early-stage collections', 'Friendly reminders before an account turns overdue.', ['Multilingual teams', 'Payment links', 'Promise-to-pay tracking']], ['⬡', 'Late-stage and NPA recovery', 'Structured negotiation and settlements for older cases.', ['Settlement desk', 'Field visits', 'Restructure options']], ['◎', 'Skip tracing', 'Find borrowers who moved, using lawful sources only.', ['Address checks', 'Contact refresh', 'Employment checks']], ['⌘', 'Legal coordination', 'Notices and legal routes through empanelled advocates.', ['Section 138 NI Act', 'SARFAESI support', 'Lok Adalat']], ['⟡', 'Digital collections', 'WhatsApp, SMS, IVR and payment-link journeys.', ['UPI and e-NACH', 'Auto reminders', 'Live dashboard']], ['◇', 'Compliance and audit', 'Call recordings and complaint tracking for lender audits.', ['Call QA', 'Agent KYC', 'Audit reports']]]
const STEPS = [['Onboard', 'Agreement, secure portfolio transfer and clear rules of engagement.'], ['Segment', 'Accounts scored by age, amount and behaviour, then routed by channel.'], ['Engage', 'Trained teams reach borrowers within RBI hours, in their language.'], ['Resolve', 'Payment plans or settlements confirmed against your records.'], ['Report', 'Daily MIS, recordings and audit-ready reports.']]
const IND = [['Banks', 'Public, private and cooperative banks.'], ['NBFCs', 'Retail, vehicle, gold and personal finance.'], ['Fintech and BNPL', 'Digital-first lenders and platforms.'], ['Housing finance', 'Secured home and property loans.'], ['Microfinance', 'Group and field-based lending.'], ['Consumer durables', 'EMI-based purchase finance.']]
const DATA = { Early: [38, 46, 52, 58, 63, 69, 72, 78, 81, 84, 88, 91], Mid: [22, 28, 31, 40, 44, 49, 55, 58, 63, 66, 70, 74], Late: [10, 14, 17, 21, 26, 28, 33, 38, 41, 45, 50, 54] }

function Words({ text, as: T = 'h2', className }) {
  return <T className={className} aria-label={text}>{text.split(' ').map((w, i) => <span className="wd" key={i} aria-hidden="true"><motion.span initial={{ y: '110%', opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .8, delay: i * .06, ease: [.2, .8, .2, 1] }}>{w}&nbsp;</motion.span></span>)}</T>
}
const NODES = [[60, 140], [150, 60], [170, 200], [270, 110], [320, 230], [390, 60], [440, 160], [520, 90], [540, 230], [620, 150], [700, 70], [720, 210]]
const EDGES = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [3, 6], [4, 6], [5, 7], [6, 7], [6, 8], [7, 9], [8, 9], [9, 10], [9, 11]]
function Network({ x, y }) {
  return <motion.svg className="net" viewBox="0 0 780 290" style={{ x, y }} aria-hidden="true">
    {EDGES.map(([a, b], i) => <g key={i}><line x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} /><circle r="2.5" className="pk"><animateMotion dur={`${3 + i % 4}s`} repeatCount="indefinite" path={`M${NODES[a]} L${NODES[b]}`} /></circle></g>)}
    {NODES.map(([cx, cy], i) => <circle key={i} className="nd" cx={cx} cy={cy} r={i % 4 === 0 ? 7 : 4.5} />)}</motion.svg>
}
function Hero({ go }) {
  const mx = useMotionValue(0), my = useMotionValue(0), sx = useSpring(mx, { stiffness: 50, damping: 18 }), sy = useSpring(my, { stiffness: 50, damping: 18 })
  const bx = useTransform(sx, [-.5, .5], [-26, 26]), by = useTransform(sy, [-.5, .5], [-18, 18]), ry = useTransform(sx, [-.5, .5], [-12, 12]), rx = useTransform(sy, [-.5, .5], [9, -9])
  const [g, setG] = useState(false)
  useEffect(() => { setG(innerWidth > 960 && !matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])
  const pts = DATA.Early.map((v, i) => `${i ? 'L' : 'M'}${i * 22} ${80 - v * .75}`).join('')
  return <section className="hero" id="top" onMouseMove={e => { mx.set(e.clientX / innerWidth - .5); my.set(e.clientY / innerHeight - .5) }}>
    <div className="aur" /><Network x={bx} y={by} />
    <div className="wrap hero-g">
      <div className="hero-c">
        <motion.p className="pill" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}>RBI-aligned recovery partner · Pan-India</motion.p>
        <h1 aria-label="Enterprise recovery, engineered for trust.">{'Enterprise recovery, engineered for trust.'.split(' ').map((w, i) => <span className="wd" key={i} aria-hidden="true"><motion.span initial={{ y: '110%', filter: 'blur(10px)' }} animate={{ y: 0, filter: 'blur(0px)' }} transition={{ duration: .9, delay: .35 + i * .09, ease: [.2, .8, .2, 1] }}>{w}&nbsp;</motion.span></span>)}</h1>
        <motion.p className="lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>ZeOza helps banks, NBFCs and fintechs collect, resolve and grow through ethical, data-led recovery operations.</motion.p>
        <motion.div className="cta" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
          <motion.button className="btn" onClick={() => go('contact')} whileHover={{ y: -3 }} whileTap={{ scale: .96 }}>Talk to our team</motion.button>
          <motion.button className="btn ghost" onClick={() => go('process')} whileHover={{ y: -3 }} whileTap={{ scale: .96 }}>See the workflow</motion.button></motion.div>
      </div>
      <div className="stage">
        {g && <Suspense fallback={null}><Globe /></Suspense>}
        <motion.div className="dash glass" style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7, duration: 1 }}>
          <h4>Recovery overview <small>Sample data</small></h4>
          <svg viewBox="0 0 242 90" className="spark"><defs><linearGradient id="sg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#19e6d4" stopOpacity=".4" /><stop offset="1" stopColor="#19e6d4" stopOpacity="0" /></linearGradient></defs><motion.path d={pts + 'L242 90L0 90Z'} fill="url(#sg)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }} /><motion.path d={pts} fill="none" stroke="#19e6d4" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 1.6, ease: 'easeInOut' }} /></svg>
          {[['Early', 84], ['Mid', 64], ['Late', 47]].map(([l, v], i) => <div className="bar" key={l}><span>{l}</span><i><motion.u initial={{ width: 0 }} animate={{ width: v + '%' }} transition={{ delay: 1.2 + i * .15, duration: 1 }} /></i></div>)}
        </motion.div>
        <motion.div className="chip glass c1" animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }}>Promise-to-pay tracked</motion.div>
        <motion.div className="chip glass c2" animate={{ y: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity }}>Contact window 8 AM – 7 PM</motion.div>
      </div>
    </div>
    <div className="mq" aria-label="Banks and NBFCs we support"><div className="trk">{[...BANKS, ...BANKS].map(([n, d], i) => <span className="lg" key={i}><img loading="lazy" alt="" src={`https://www.google.com/s2/favicons?domain=${d}&sz=64`} onError={e => e.currentTarget.style.display = 'none'} />{n}</span>)}</div></div>
  </section>
}
function Card({ s, i }) {
  const [o, setO] = useState(false)
  return <motion.article layout className={'card glass' + (o ? ' open' : '')} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: (i % 3) * .08, duration: .7 }} whileHover={{ y: -6 }}
    onMouseMove={e => { const b = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', e.clientX - b.left + 'px'); e.currentTarget.style.setProperty('--my', e.clientY - b.top + 'px') }}>
    <button className="ch" onClick={() => setO(!o)} aria-expanded={o}><em>{s[0]}</em><h3>{s[1]}</h3><span>{o ? '−' : '+'}</span></button><p>{s[2]}</p>
    <AnimatePresence>{o && <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{s[3].map(x => <li key={x}>{x}</li>)}</motion.ul>}</AnimatePresence></motion.article>
}
function Workflow() {
  const r = useRef()
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { r.current.querySelectorAll('.st').forEach(s => s.classList.add('on')); return }
    const c = gsap.context(() => {
      gsap.fromTo('.wfl u', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: r.current, start: 'top 65%', end: 'bottom 70%', scrub: true } })
      gsap.utils.toArray('.st').forEach(s => ScrollTrigger.create({ trigger: s, start: 'top 72%', onEnter: () => s.classList.add('on'), onLeaveBack: () => s.classList.remove('on') }))
      gsap.to('.hero-c', { yPercent: -14, opacity: .15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    }, r); return () => c.revert()
  }, [])
  return <div className="wf" ref={r}><div className="wfl"><u /></div>{STEPS.map(([t, d], i) => <div className="st" key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></div>)}</div>
}
function Analytics() {
  const [k, setK] = useState('Early'), v = DATA[k]
  const line = v.map((y, i) => `${i ? 'L' : 'M'}${i * 54} ${200 - y * 1.9}`).join('')
  return <div className="an glass">
    <div className="tabs" role="tablist">{Object.keys(DATA).map(x => <button key={x} role="tab" aria-selected={k === x} className={k === x ? 'on' : ''} onClick={() => setK(x)}>{x} stage{k === x && <motion.i layoutId="tab" />}</button>)}</div>
    <div className="an-g">
      <svg viewBox="0 0 594 210" className="ch-svg" role="img" aria-label={`${k} stage recovery trend, sample data`}><defs><linearGradient id="ag" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#19e6d4" stopOpacity=".35" /><stop offset="1" stopColor="#19e6d4" stopOpacity="0" /></linearGradient></defs>
        {[0, 1, 2, 3].map(i => <line key={i} x1="0" x2="594" y1={i * 60 + 10} y2={i * 60 + 10} className="gl" />)}
        <motion.path animate={{ d: line + 'L594 210L0 210Z' }} fill="url(#ag)" transition={{ duration: .8 }} /><motion.path animate={{ d: line }} fill="none" stroke="#19e6d4" strokeWidth="3" strokeLinecap="round" transition={{ duration: .8 }} />
        {v.map((y, i) => <motion.circle key={i} r="4" fill="#060d1f" stroke="#19e6d4" strokeWidth="2" animate={{ cx: i * 54, cy: 200 - y * 1.9 }} transition={{ duration: .8 }} />)}</svg>
      <div className="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" className="rb" /><motion.circle cx="60" cy="60" r="50" className="rf" pathLength="100" strokeDasharray="100" animate={{ strokeDashoffset: 100 - v[11] }} transition={{ duration: 1 }} /></svg><AnimatePresence mode="wait"><motion.b key={k} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }}>{v[11]}%</motion.b></AnimatePresence><small>Illustrative resolution rate</small></div>
    </div></div>
}
function Contact() {
  const [f, setF] = useState({ name: '', phone: '', email: '', service: SERV[0][1], message: '' }), [st, setSt] = useState(null), set = k => e => setF({ ...f, [k]: e.target.value })
  async function send(e) {
    e.preventDefault()
    if (!/^[6-9]\d{9}$/.test(f.phone)) return setSt({ t: 'err', m: 'Enter a valid 10-digit mobile number.' })
    setSt({ t: 'wait', m: 'Sending…' })
    try {
      const r = await fetch((import.meta.env.VITE_API_URL || '') + '/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
      if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) throw 0
      setSt({ t: 'ok', m: 'Thank you. The ZeOza team will call you within one working day.' }); setF({ ...f, name: '', phone: '', email: '', message: '' })
    } catch { window.open(`${GMAIL}&su=${encodeURIComponent('ZeOza enquiry: ' + f.service)}&body=${encodeURIComponent(`Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\n${f.message}`)}`, '_blank'); setSt({ t: 'ok', m: 'Gmail opened with your enquiry. Press Send to reach us.' }) }
  }
  return <form className="glass fm" onSubmit={send}>
    {[['name', 'Your name', 'text'], ['phone', 'Mobile number', 'tel'], ['email', 'Work email', 'email']].map(([k, l, t]) => <label className="fl" key={k}><input type={t} placeholder=" " required={k !== 'email'} maxLength={k === 'phone' ? 10 : 80} value={f[k]} onChange={set(k)} /><span>{l}</span></label>)}
    <label className="fl"><select value={f.service} onChange={set('service')}>{SERV.map(s => <option key={s[1]}>{s[1]}</option>)}</select><span className="up">Service</span></label>
    <label className="fl"><textarea rows="3" placeholder=" " value={f.message} onChange={set('message')} /><span>Portfolio size, loan types, location</span></label>
    <motion.button className="btn" disabled={st?.t === 'wait'} whileHover={{ y: -3 }} whileTap={{ scale: .96 }}>Send enquiry</motion.button>
    <AnimatePresence>{st && <motion.p key={st.m} className={'msg ' + st.t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} role="status">{st.m}</motion.p>}</AnimatePresence></form>
}

export default function App() {
  const lenis = useRef(), [cv, setCv] = useState(false), [act, setAct] = useState(''), { scrollYProgress } = useScroll()
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis({ lerp: .09 }); lenis.current = l; l.on('scroll', ScrollTrigger.update)
    const t = ms => l.raf(ms * 1000); gsap.ticker.add(t); gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(t); l.destroy(); lenis.current = null }
  }, [])
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setAct(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(([id]) => o.observe(document.getElementById(id))); return () => o.disconnect()
  }, [])
  const go = id => { setCv(true); setTimeout(() => { const el = document.getElementById(id); lenis.current ? lenis.current.scrollTo(el, { immediate: true }) : el.scrollIntoView(); setTimeout(() => setCv(false), 90) }, 560) }
  return <MotionConfig reducedMotion="user">
    <motion.i className="prog" style={{ scaleX: scrollYProgress }} />
    <AnimatePresence>{cv && <motion.div className="curtain" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: .55, ease: [.76, 0, .24, 1] }}><img src="/logo.png" alt="ZeOza" /></motion.div>}</AnimatePresence>
    <header className="nav glass"><div className="wrap nav-in"><button className="logo" onClick={() => go('top')} aria-label="ZeOza home"><img src="/logo.png" alt="ZeOza" /></button>
      <nav>{NAV.map(([id, t]) => <button key={id} className={act === id ? 'on' : ''} onClick={() => go(id)}>{t}</button>)}</nav>
      <motion.button className="btn sm" onClick={() => go('contact')} whileHover={{ y: -2 }} whileTap={{ scale: .95 }}>Get in touch</motion.button></div></header>
    <main>
      <Hero go={go} />
      <section className="sec" id="services"><div className="wrap"><Words text="Recovery services built for scale" /><p className="sub">Open any card to see what is included.</p><div className="grid">{SERV.map((s, i) => <Card s={s} i={i} key={s[1]} />)}</div></div></section>
      <section className="sec alt" id="process"><div className="wrap"><Words text="Five steps from onboarding to reporting" /><Workflow /></div></section>
      <section className="sec" id="analytics"><div className="wrap"><Words text="Recovery you can measure" /><p className="sub">Switch the delinquency stage to explore the trend. Sample data for illustration.</p><Analytics /></div></section>
      <section className="sec light" id="industries"><div className="wrap"><Words text="Industries we support" /><div className="grid">{IND.map(([t, d], i) => <motion.div className="ind" key={t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * .08 }} whileHover={{ y: -8 }}><h3>{t}</h3><p>{d}</p></motion.div>)}</div></div></section>
      <section className="sec contact" id="contact"><div className="aur" /><div className="wrap two"><div><Words text="Talk to ZeOza" /><p className="sub">Tell us about your portfolio and we will suggest a plan. Our team replies within one working day.</p>
        <p><a href={GMAIL} target="_blank" rel="noreferrer">{EMAIL}</a></p><p><a href={`tel:+91${PHONE}`}>+91 {PHONE}</a></p><Socials /></div><Contact /></div></section>
    </main>
    <footer><div className="wrap foot"><div><button className="logo" onClick={() => go('top')} aria-label="ZeOza home"><img src="/logo.png" alt="ZeOza" /></button><p>Collect · Resolve · Grow</p><Socials /></div>
      <div><h4>Explore</h4>{NAV.map(([id, t]) => <button key={id} onClick={() => go(id)}>{t}</button>)}</div>
      <div><h4>Contact</h4><a href={GMAIL} target="_blank" rel="noreferrer">{EMAIL}</a><a href={`tel:+91${PHONE}`}>+91 {PHONE}</a><p>Founder: Mr Sabir Ali</p><p>Co-Founder: Ranbir Singh</p></div></div>
      <p className="copy">© {new Date().getFullYear()} ZeOza. All rights reserved. Bank names and logos belong to their owners.</p></footer>
    <a className="wa" href={WA} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WaIcon /></a>
  </MotionConfig>
}
