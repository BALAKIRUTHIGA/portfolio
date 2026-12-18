import { useEffect, useState } from 'react';

function useApi(url) {
  const [state, setState] = useState({ data: null, error: false });
  useEffect(() => {
    let alive = true;
    fetch(url)
      .then((r) => { if (!r.ok) throw new Error('failed'); return r.json(); })
      .then((data) => alive && setState({ data, error: false }))
      .catch(() => alive && setState({ data: null, error: true }));
    return () => { alive = false; };
  }, [url]);
  return state;
}

function Nav() {
  return (
    <header className="nav">
      <div className="wrap bar">
        <a className="logo" href="#top">Bala Kiruthiga</a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const [noImg, setNoImg] = useState(false);
  const [hasResume, setHasResume] = useState(false);

  useEffect(() => {
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((r) => {
        const type = r.headers.get('content-type') || '';
        setHasResume(r.ok && type.includes('pdf'));
      })
      .catch(() => {});
  }, []);

  return (
    <section className="hero wrap">
      <div>
        <h1>I build web apps from the database up.</h1>
        <p className="lead">
          I’m Bala Kiruthiga M, a B.Tech Information Technology student and aspiring full-stack
          developer. I learn by building practical tools that people on my campus actually use.
        </p>
        <div className="btns">
          <a className="btn fill" href="#projects">See my projects</a>
          <a className="btn" href="#contact">Contact me</a>
          {hasResume && <a className="btn" href="/resume.pdf" download>Download resume</a>}
        </div>
      </div>
      <div className={'photo' + (noImg ? ' noimg' : '')}>
        <img src="/images/profile.jpg" alt="Portrait of Bala Kiruthiga M" width="320" height="320"
             onError={() => setNoImg(true)} />
        <span aria-hidden="true">BK</span>
      </div>
    </section>
  );
}

function About() {
  const { data, error } = useApi('/api/skills');
  return (
    <section id="about" className="wrap">
      <h2>About me</h2>
      <p className="body">
        I’m a second-year B.Tech Information Technology student at Alagappa Chettiar Government
        College of Engineering and Technology (ACGCET). I’m working towards a career in software
        and full-stack development, and I enjoy understanding how things work before I build them.
      </p>
      <div className="skills">
        {error && <p className="muted">Skills could not be loaded. Please refresh the page.</p>}
        {!error && !data && <p className="muted">Loading skills…</p>}
        {data && data.map((s) => (
          <div className="skill" key={s.category}>
            <h3>{s.category}</h3>
            <p>{s.items}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ p }) {
  return (
    <article className="project">
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <p className="tech"><b>Built with: </b>{p.tech}</p>
      {(p.github_url || p.live_url) && (
        <div className="plinks">
          {p.github_url && <a href={p.github_url} target="_blank" rel="noopener noreferrer">Source code</a>}
          {p.live_url && <a href={p.live_url} target="_blank" rel="noopener noreferrer">Live demo</a>}
        </div>
      )}
    </article>
  );
}

function Projects() {
  const { data, error } = useApi('/api/projects');
  return (
    <section id="projects" className="wrap">
      <h2>Projects</h2>
      <div className="projects">
        {error && <p className="muted">Projects could not be loaded. Please refresh the page.</p>}
        {!error && !data && <p className="muted">Loading projects…</p>}
        {data && data.length === 0 && <p className="muted">Projects will appear here soon.</p>}
        {data && data.map((p) => <ProjectCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="wrap">
      <h2>Education</h2>
      <div className="edu">
        <h3>B.Tech Information Technology</h3>
        <p>Alagappa Chettiar Government College of Engineering and Technology (ACGCET)</p>
        <p className="muted">Currently in second year</p>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const data = { name: form.name.trim(), email: form.email.trim(), message: form.message.trim() };
    if (!data.name || !data.email || !data.message) {
      setStatus({ type: 'err', text: 'Please fill in your name, email and message.' });
      return;
    }
    setSending(true);
    setStatus({ type: '', text: '' });
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Something went wrong.');
      setForm({ name: '', email: '', message: '' });
      setStatus({ type: 'ok', text: 'Message sent. Thank you, I will reply soon.' });
    } catch (err) {
      setStatus({ type: 'err', text: err.message || 'Could not send your message. Please try again.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="wrap">
      <h2>Contact me</h2>
      <div className="contact">
        <div className="links">
          <a href="mailto:kirthi122006@gmail.com"><small>Email</small><b>kirthi122006@gmail.com</b></a>
          <a href="tel:+918248140375"><small>Phone</small><b>8248140375</b></a>
        </div>
        <form onSubmit={submit} noValidate>
          <label>Name
            <input name="name" value={form.name} onChange={change} autoComplete="name" maxLength={100} required />
          </label>
          <label>Email
            <input name="email" type="email" value={form.email} onChange={change} autoComplete="email" maxLength={150} required />
          </label>
          <label>Message
            <textarea name="message" rows={5} value={form.message} onChange={change} maxLength={2000} required />
          </label>
          <button className="btn fill" type="submit" disabled={sending}>
            {sending ? 'Sending…' : 'Send message'}
          </button>
          <p role="status" className={'status ' + status.type}>{status.text}</p>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <About />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer><div className="wrap">© 2026 Bala Kiruthiga M</div></footer>
    </>
  );
}
