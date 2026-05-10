import { useState } from "react";

const S = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}

:root{
  --ink:#18120E;
  --bg:#FDF8F2;
  --warm:#F0E8DC;
  --border:#E2D9CC;
  --accent:#C2714F;
  --accent2:#8B4A6B;
  --muted:#9A8878;
  --card:#FFFFFF;
}

html{scroll-behavior:smooth;}
body{background:var(--bg);color:var(--ink);font-family:'DM Sans',sans-serif;overflow-x:hidden;}

/* NAV */
nav{
  position:fixed;top:0;left:0;right:0;z-index:100;
  display:flex;align-items:center;justify-content:space-between;
  padding:18px 48px;
  background:rgba(253,248,242,0.88);
  backdrop-filter:blur(12px);
  border-bottom:1px solid var(--border);
}
.nav-logo{
  font-family:'Cormorant Garamond',serif;
  font-size:22px;font-weight:600;letter-spacing:0.5px;color:var(--ink);
}
.nav-cta{
  background:var(--accent);color:#fff;border:none;
  padding:9px 22px;border-radius:999px;
  font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;
  cursor:pointer;transition:background 0.2s;
}
.nav-cta:hover{background:#a85c3e;}

/* HERO */
.hero{
  min-height:100vh;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  text-align:center;
  padding:120px 24px 80px;
  position:relative;
  overflow:hidden;
}
.hero::before{
  content:'';
  position:absolute;top:-200px;left:50%;transform:translateX(-50%);
  width:900px;height:900px;
  background:radial-gradient(ellipse,rgba(194,113,79,0.08) 0%,transparent 65%);
  pointer-events:none;
}
.hero::after{
  content:'';
  position:absolute;bottom:-100px;right:-200px;
  width:600px;height:600px;
  background:radial-gradient(ellipse,rgba(139,74,107,0.06) 0%,transparent 65%);
  pointer-events:none;
}

.hero-eyebrow{
  display:inline-flex;align-items:center;gap:8px;
  background:rgba(194,113,79,0.1);border:1px solid rgba(194,113,79,0.3);
  color:var(--accent);font-size:11px;font-weight:500;
  letter-spacing:2.5px;text-transform:uppercase;
  padding:6px 18px;border-radius:999px;margin-bottom:32px;
}
.hero-eyebrow::before{content:'●';font-size:8px;animation:pulse 2s infinite;}
@keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.3;}}

.hero-title{
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(52px,8vw,96px);
  font-weight:300;line-height:1.05;
  color:var(--ink);
  max-width:820px;
  margin-bottom:8px;
}
.hero-title em{font-style:italic;color:var(--accent);}
.hero-title strong{font-weight:600;}

.hero-sub{
  font-family:'Cormorant Garamond',serif;
  font-style:italic;
  font-size:clamp(18px,2.5vw,26px);
  color:var(--muted);
  margin-bottom:32px;
}

.hero-desc{
  font-size:16px;line-height:1.75;color:rgba(24,18,14,0.7);
  max-width:560px;margin:0 auto 48px;
}

/* FORM */
.form-wrap{
  display:flex;gap:0;
  background:var(--card);
  border:1px solid var(--border);
  border-radius:999px;
  padding:6px 6px 6px 24px;
  box-shadow:0 8px 40px rgba(0,0,0,0.07);
  max-width:500px;width:100%;
  margin:0 auto;
  position:relative;z-index:1;
}
.form-input{
  flex:1;border:none;outline:none;background:transparent;
  font-family:'DM Sans',sans-serif;font-size:15px;color:var(--ink);
  min-width:0;
}
.form-input::placeholder{color:var(--muted);}
.form-btn{
  background:var(--accent);color:#fff;border:none;
  padding:12px 28px;border-radius:999px;
  font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;
  cursor:pointer;white-space:nowrap;transition:background 0.2s,transform 0.1s;
  flex-shrink:0;
}
.form-btn:hover{background:#a85c3e;}
.form-btn:active{transform:scale(0.97);}

.form-note{
  margin-top:14px;font-size:12px;color:var(--muted);
  display:flex;align-items:center;justify-content:center;gap:6px;
}
.form-note::before{content:'🔒';font-size:11px;}

.success-msg{
  background:rgba(34,139,34,0.08);border:1px solid rgba(34,139,34,0.25);
  color:#1a6b1a;border-radius:12px;padding:16px 24px;
  font-size:14px;text-align:center;max-width:500px;margin:0 auto;
}

/* SOCIAL PROOF */
.social-proof{
  display:flex;align-items:center;justify-content:center;gap:16px;
  margin-top:48px;position:relative;z-index:1;
}
.avatars{display:flex;}
.avatar{
  width:36px;height:36px;border-radius:50%;
  border:2px solid var(--bg);
  background:var(--warm);
  margin-left:-10px;
  display:flex;align-items:center;justify-content:center;
  font-size:14px;
}
.avatar:first-child{margin-left:0;}
.proof-text{font-size:13px;color:var(--muted);}
.proof-text strong{color:var(--ink);}

/* PROBLEM */
.section{padding:96px 24px;max-width:1100px;margin:0 auto;}
.section-label{
  font-size:10px;letter-spacing:3px;text-transform:uppercase;
  color:var(--accent);font-weight:500;margin-bottom:16px;
}
.section-title{
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(36px,5vw,58px);font-weight:400;
  line-height:1.15;color:var(--ink);margin-bottom:24px;
}
.section-title em{font-style:italic;color:var(--muted);}
.section-body{
  font-size:16px;line-height:1.8;color:rgba(24,18,14,0.7);
  max-width:600px;
}

.problem-grid{
  display:grid;grid-template-columns:repeat(2,1fr);gap:20px;margin-top:48px;
}
@media(max-width:640px){.problem-grid{grid-template-columns:1fr;}}

.prob-card{
  background:var(--card);border:1px solid var(--border);
  border-radius:20px;padding:32px;
  transition:transform 0.2s,box-shadow 0.2s;
}
.prob-card:hover{transform:translateY(-3px);box-shadow:0 12px 40px rgba(0,0,0,0.06);}
.prob-icon{font-size:32px;margin-bottom:16px;}
.prob-title{
  font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:600;
  color:var(--ink);margin-bottom:10px;
}
.prob-text{font-size:14px;line-height:1.7;color:var(--muted);}

/* HOW */
.how-section{
  background:var(--warm);border-top:1px solid var(--border);border-bottom:1px solid var(--border);
  padding:96px 24px;
}
.how-inner{max-width:1100px;margin:0 auto;}
.steps-row{
  display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px;
}
@media(max-width:700px){.steps-row{grid-template-columns:1fr;}}

.step-card{
  background:var(--card);border:1px solid var(--border);
  border-radius:20px;padding:32px;
  position:relative;
}
.step-num{
  font-family:'Cormorant Garamond',serif;
  font-size:56px;font-weight:300;
  color:rgba(194,113,79,0.15);
  line-height:1;margin-bottom:16px;
}
.step-title{
  font-family:'Cormorant Garamond',serif;
  font-size:22px;font-weight:600;color:var(--ink);
  margin-bottom:10px;
}
.step-text{font-size:14px;line-height:1.7;color:var(--muted);}

/* QUOTE */
.quote-section{
  padding:80px 24px;text-align:center;
  max-width:760px;margin:0 auto;
}
.quote{
  font-family:'Cormorant Garamond',serif;
  font-style:italic;font-weight:300;
  font-size:clamp(24px,4vw,38px);
  line-height:1.5;color:var(--ink);
  margin-bottom:20px;
}
.quote-author{font-size:13px;color:var(--muted);}

/* TESTIMONIALS */
.test-grid{
  display:grid;grid-template-columns:repeat(3,1fr);gap:20px;
  max-width:1100px;margin:0 auto;padding:0 24px 96px;
}
@media(max-width:700px){.test-grid{grid-template-columns:1fr;}}

.test-card{
  background:var(--card);border:1px solid var(--border);
  border-radius:16px;padding:28px;
}
.test-stars{color:var(--accent);font-size:14px;margin-bottom:12px;letter-spacing:2px;}
.test-text{font-size:14px;line-height:1.7;color:rgba(24,18,14,0.75);margin-bottom:16px;}
.test-author{
  display:flex;align-items:center;gap:10px;
}
.test-avatar{
  width:36px;height:36px;border-radius:50%;
  background:var(--warm);display:flex;align-items:center;justify-content:center;
  font-size:16px;
}
.test-name{font-size:13px;font-weight:500;color:var(--ink);}
.test-role{font-size:11px;color:var(--muted);}

/* CTA BOTTOM */
.cta-section{
  background:var(--ink);color:#fff;
  padding:96px 24px;text-align:center;
}
.cta-title{
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(36px,5vw,58px);font-weight:300;
  line-height:1.15;margin-bottom:16px;
}
.cta-title em{font-style:italic;color:rgba(194,113,79,0.8);}
.cta-sub{font-size:16px;color:rgba(255,255,255,0.6);margin-bottom:40px;}
.cta-form .form-wrap{
  background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.15);
}
.cta-form .form-input{color:#fff;}
.cta-form .form-input::placeholder{color:rgba(255,255,255,0.4);}
.cta-form .form-note{color:rgba(255,255,255,0.4);}

/* FOOTER */
footer{
  background:var(--ink);border-top:1px solid rgba(255,255,255,0.08);
  padding:32px 48px;
  display:flex;align-items:center;justify-content:space-between;
  flex-wrap:wrap;gap:16px;
}
.footer-logo{
  font-family:'Cormorant Garamond',serif;
  font-size:20px;color:rgba(255,255,255,0.6);
}
.footer-note{font-size:12px;color:rgba(255,255,255,0.3);}

/* RESPONSIVE */
@media(max-width:768px){
  nav{padding:16px 20px;}
  .hero{padding:100px 20px 60px;}
  .form-wrap{flex-direction:column;border-radius:16px;padding:16px;}
  .form-btn{width:100%;border-radius:10px;padding:14px;}
  .section{padding:64px 20px;}
  footer{padding:24px 20px;}
}
`;

const problems = [
  { icon: "📦", title: "Le stockage ne suffit plus", text: "Google Photos, iCloud — des entrepôts de fichiers sans âme. Des milliards d'images sans contexte, sans émotion, sans récit." },
  { icon: "🌊", title: "Le social, c'est du bruit", text: "Instagram et Facebook : publics, algorithmiques, éphémères. L'opposé de ce que mérite votre histoire." },
  { icon: "🧠", title: "La mémoire s'efface vite", text: "70% des détails d'un souvenir disparaissent en 24h. Les noms, les anecdotes, les instants précieux — envolés." },
  { icon: "💔", title: "Les liens se perdent", text: "Quand un proche disparaît, ses histoires partent avec lui. Pour toujours. Sauf si quelqu'un les avait capturées." },
];

const howSteps = [
  { n: "01", title: "Créez votre duo", text: "Invitez la personne qui compte. Parent, enfant, ami, partenaire. Votre espace privé partagé se crée en 30 secondes." },
  { n: "02", title: "Nourrissez la mémoire", text: "Photos, vocaux, petits textes. L'IA les tisse en une frise narrative émotionnelle — votre histoire, racontée avec soin." },
  { n: "03", title: "Transmettez dans le temps", text: "Programmez une capsule pour dans 10 ans. Un message pour les 18 ans de votre enfant. Une lettre pour vos noces d'or." },
];

const testimonials = [
  { stars: "★★★★★", text: "\"J'aurais tellement aimé avoir ça quand ma mère était encore là. Les histoires qu'on n'a pas eu le temps d'enregistrer...\"", name: "Marie L.", role: "45 ans · Lyon", emoji: "👩" },
  { stars: "★★★★★", text: "\"Mon fils habite au Canada. MemoryBridge, c'est comme si la distance n'existait plus. Notre frise grandit chaque semaine.\"", name: "Jean-Pierre D.", role: "62 ans · Bordeaux", emoji: "👨‍🦳" },
  { stars: "★★★★★", text: "\"J'ai créé une capsule pour les 18 ans de ma fille. Elle a 3 ans maintenant. Je pleure rien qu'en y pensant.\"", name: "Sophie M.", role: "34 ans · Paris", emoji: "👩‍👧" },
];

export default function App() {
  const [email, setEmail] = useState("");
  const [email2, setEmail2] = useState("");
  const [done1, setDone1] = useState(false);
  const [done2, setDone2] = useState(false);
  
  const submit = (e: React.FormEvent, which: number) => {
    e.preventDefault();
    if (which === 1 && email) setDone1(true);
    if (which === 2 && email2) setDone2(true);
  };

  return (
    <>
      <style>{S}</style>

      <nav>
        <div className="nav-logo">MemoryBridge</div>
        <button className="nav-cta" onClick={() => document.getElementById('cta')?.scrollIntoView({behavior:'smooth'})}>
          Rejoindre la bêta
        </button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-eyebrow">Bêta privée — Accès limité</div>
        <h1 className="hero-title">
          Vos souvenirs méritent<br/><em>mieux qu'un album.</em>
        </h1>
        <p className="hero-sub">L'app qui tisse le fil de vos liens humains.</p>
        <p className="hero-desc">
          MemoryBridge transforme vos photos, vocaux et messages en une mémoire vivante, 
          narrative et émotionnelle — partagée entre deux êtres, pour l'éternité.
        </p>

        {!done1 ? (
          <form className="form-wrap" onSubmit={e => submit(e, 1)}>
            <input
              className="form-input"
              type="email"
              placeholder="Votre adresse email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button className="form-btn" type="submit">
              Rejoindre la bêta →
            </button>
          </form>
        ) : (
          <div className="success-msg">
            ✅ Vous êtes sur la liste ! On vous contacte en priorité dès l'ouverture de la bêta.
          </div>
        )}
        <p className="form-note">Aucun spam. Désabonnement en un clic.</p>

        <div className="social-proof">
          <div className="avatars">
            {["🧑","👩","👴","👧","🧔"].map((e,i) => <div className="avatar" key={i}>{e}</div>)}
          </div>
          <p className="proof-text"><strong>+847 personnes</strong> déjà inscrites</p>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="section">
        <div className="section-label">Le problème</div>
        <h2 className="section-title">
          Nos souvenirs meurent<br/><em>deux fois.</em>
        </h2>
        <p className="section-body">
          D'abord quand nous les oublions. Ensuite quand les personnes qui les partagent avec nous disparaissent. 
          Aucune app ne préserve la <em>relation</em> — ce fil invisible qui unit deux personnes à travers le temps.
        </p>
        <div className="problem-grid">
          {problems.map(p => (
            <div className="prob-card" key={p.title}>
              <div className="prob-icon">{p.icon}</div>
              <div className="prob-title">{p.title}</div>
              <div className="prob-text">{p.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <div className="how-section">
        <div className="how-inner">
          <div className="section-label">Comment ça marche</div>
          <h2 className="section-title">Simple comme<br/><em>une conversation.</em></h2>
          <div className="steps-row">
            {howSteps.map(s => (
              <div className="step-card" key={s.n}>
                <div className="step-num">{s.n}</div>
                <div className="step-title">{s.title}</div>
                <div className="step-text">{s.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* QUOTE */}
      <div className="quote-section">
        <p className="quote">
          "Dans 10 ans, tes enfants ne voudront pas juste voir tes photos.<br/>
          Ils voudront entendre ta voix, sentir qui tu étais,<br/>
          savoir ce que tu leur disais."
        </p>
        <div className="quote-author">— L'idée fondatrice de MemoryBridge</div>
      </div>

      {/* TESTIMONIALS */}
      <div className="test-grid">
        {testimonials.map(t => (
          <div className="test-card" key={t.name}>
            <div className="test-stars">{t.stars}</div>
            <div className="test-text">{t.text}</div>
            <div className="test-author">
              <div className="test-avatar">{t.emoji}</div>
              <div>
                <div className="test-name">{t.name}</div>
                <div className="test-role">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA BOTTOM */}
      <section className="cta-section" id="cta">
        <h2 className="cta-title">Réservez votre accès<br/><em>bêta gratuit.</em></h2>
        <p className="cta-sub">Les 500 premiers inscrits bénéficient d'un accès premium offert à vie.</p>
        <div className="cta-form">
          {!done2 ? (
            <form className="form-wrap" style={{maxWidth:480, margin:'0 auto'}} onSubmit={e => submit(e, 2)}>
              <input
                className="form-input"
                type="email"
                placeholder="Votre adresse email"
                value={email2}
                onChange={e => setEmail2(e.target.value)}
              />
              <button className="form-btn" type="submit">
                Je veux accéder →
              </button>
            </form>
          ) : (
            <div className="success-msg" style={{background:'rgba(255,255,255,0.08)',border:'1px solid rgba(255,255,255,0.2)',color:'rgba(255,255,255,0.9)'}}>
              ✅ Parfait ! Vous êtes parmi les premiers. On vous contacte très vite.
            </div>
          )}
          <p className="form-note" style={{marginTop:14,fontSize:12,color:'rgba(255,255,255,0.35)',textAlign:'center'}}>
            🔒 Aucun spam. Vos données ne seront jamais vendues.
          </p>
        </div>
      </section>

      <footer>
        <div className="footer-logo">MemoryBridge</div>
        <div className="footer-note">© 2025 MemoryBridge · contact@memorybridge.app · Confidentialité · CGU</div>
      </footer>
    </>
  );
}
