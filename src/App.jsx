const contactEmail = 'hola@bloopstudio.tech';
const whatsappNumber = '59177587903';
const contactWhatsappNumbers = ['59177587903', '59169702036'];
const tendooHref = 'https://usetendoo.app';
const siteHref = 'https://bloopstudio.tech';

const markCells = [
  [2, 0, '#56cb98'],
  [1, 1, '#d4f0e1'],
  [2, 1, '#56cb98'],
  [3, 1, '#56cb98'],
  [0, 2, '#199e6e'],
  [1, 2, '#199e6e'],
  [2, 2, '#199e6e'],
  [3, 2, '#199e6e'],
  [4, 2, '#199e6e'],
  [0, 3, '#006d41'],
  [1, 3, '#006d41'],
  [2, 3, '#006d41'],
  [3, 3, '#006d41'],
  [4, 3, '#006d41'],
  [1, 4, '#006d41'],
  [2, 4, '#006d41'],
  [3, 4, '#006d41'],
];

const services = [
  {
    number: '01',
    eyebrow: 'Landing pages',
    title: 'Tu negocio en internet',
    text: 'Tu negocio tiene una historia. Nosotros la llevamos a la web. Creamos paginas que no solo se ven bien, representan quien eres y convierten visitas en clientes.',
    label: 'Quiero mi pagina',
    message: 'Hola bloop, quiero mi pagina web para mi negocio.',
  },
  {
    number: '02',
    eyebrow: 'Sistemas web personalizados',
    title: 'Tu sistema, a tu medida',
    text: 'Cada negocio funciona diferente. Cuentanos como funciona el tuyo y construimos exactamente lo que necesitas, hecho para ti desde el primer dia.',
    label: 'Quiero mi sistema',
    message: 'Hola bloop, quiero un sistema a medida para mi negocio.',
  },
  {
    number: '03',
    eyebrow: 'Soluciones verticales',
    title: 'Tecnologia para tu industria',
    text: 'Sabemos como funcionan ciertos negocios. Por eso tenemos soluciones pensadas para ellos, listas para adaptarse a tu contexto, no al reves.',
    label: 'Ver soluciones',
    message: 'Hola bloop, quiero ver soluciones para mi industria.',
  },
];

const processSteps = [
  {
    title: 'Nos cuentas',
    text: 'Cuentanos con tus palabras que necesitas. Sin tecnicismos, sin formularios complicados. Solo una conversacion.',
  },
  {
    title: 'Entendemos',
    text: 'Antes de construir cualquier cosa, entendemos tu negocio, tu contexto y lo que realmente necesitas.',
  },
  {
    title: 'Construimos',
    text: 'Desarrollamos tu solucion a tu medida, con actualizaciones constantes para que siempre sepas como va.',
  },
  {
    title: 'Lo entregamos',
    text: 'Te entregamos algo que funciona y que sientes tuyo. Y seguimos disponibles despues de la entrega.',
  },
];

function whatsappLink(message) {
  const number = whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function whatsappLinkFor(number, message) {
  const cleanNumber = number.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

function formatPhone(number) {
  return number.replace(/^591/, '');
}

function BloopMark({ size = 39 }) {
  const cellSize = size / 5.57;
  const gap = cellSize / 7;
  const step = cellSize + gap;
  const radius = cellSize * 0.28;

  return (
    <div className="bloop-mark" style={{ width: size, height: size }} aria-hidden="true">
      {markCells.map(([x, y, color]) => (
        <span
          key={`${x}-${y}-${color}`}
          style={{
            left: x * step,
            top: y * step,
            width: cellSize,
            height: cellSize,
            borderRadius: radius,
            background: color,
          }}
        />
      ))}
    </div>
  );
}

function Brand({ footer = false }) {
  return (
    <a className="brand" href="#inicio" aria-label="bloop inicio">
      <BloopMark size={footer ? 53 : 39} />
      <span className="brand-copy">
        <strong>bloop</strong>
        <small>Software Studio</small>
      </span>
    </a>
  );
}

function Arrow() {
  return <span aria-hidden="true">-&gt;</span>;
}

function App() {
  const heroWhatsapp = whatsappLink('Hola bloop, quiero hablar sobre mi proyecto.');
  const contactMessage = 'Hola bloop, podemos conversar sobre lo que necesito?';
  const contactWhatsapp = whatsappLink(contactMessage);

  return (
    <main className="site-shell" id="inicio">
      <header className="topbar">
        <div className="topbar-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Navegacion principal">
            <a href="#servicios">Servicios</a>
            <a href="#proceso">Como trabajamos</a>
            <a href="#tendoo">tendoo</a>
            <a className="nav-cta" href={heroWhatsapp} target="_blank" rel="noreferrer">
              Hablemos
            </a>
          </nav>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-glow hero-glow-right" />
        <div className="hero-glow hero-glow-left" />
        <div className="hero-motif">
          <BloopMark size={334} />
        </div>
        <div className="hero-inner">
          <div className="hero-content">
            <div className="pill">
              <span />
              Software studio · La Paz, Bolivia
            </div>
            <h1>
              Tu tecnologia,
              <br />
              construida <em>contigo.</em>
            </h1>
            <p>
              En bloop construimos paginas web y sistemas digitales para negocios
              como el tuyo, entendiendo como funciona tu negocio antes de escribir
              una linea de codigo.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href={heroWhatsapp} target="_blank" rel="noreferrer">
                Hablemos <Arrow />
              </a>
              <a className="secondary-button" href="#servicios">
                Ver servicios
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-inner">
          <div>
            <div className="section-kicker">Quienes somos?</div>
            <h2>
              Escuchamos primero.
              <br />
              Construimos despues.
            </h2>
            <div className="about-mark">
              <BloopMark size={64} />
            </div>
          </div>
          <div className="about-copy">
            <p className="lead">
              Existimos porque los negocios pacenos merecen tecnologia hecha a su
              medida. <span>No plantillas, no procesos frios, no soluciones genericas.</span>
            </p>
            <p>
              Creemos que tu negocio puede crecer y modernizarse con la tecnologia
              correcta, sin perder su esencia. Por eso escuchamos primero,
              construimos despues, y nos quedamos contigo en todo momento.
            </p>
          </div>
        </div>
      </section>

      <section className="services-section" id="servicios">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <div className="section-kicker">Lo que hacemos</div>
              <h2>
                Tres maneras de
                <br />
                llevarte mas lejos.
              </h2>
            </div>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-number">{service.number}</div>
                <div className="card-kicker">{service.eyebrow}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href={whatsappLink(service.message)} target="_blank" rel="noreferrer">
                  {service.label} <Arrow />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section" id="proceso">
        <div className="section-inner">
          <div className="section-heading process-heading">
            <div className="section-kicker">El proceso</div>
            <h2>Asi trabajamos contigo.</h2>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <article className="process-step" key={step.title}>
                <div className={index === processSteps.length - 1 ? 'step-number active' : 'step-number'}>
                  {index + 1}
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tendoo-section" id="tendoo">
        <div className="tendoo-glow" />
        <div className="tendoo-inner">
          <div className="tendoo-copy">
            <div className="tendoo-pill">Un producto de bloop</div>
            <h2>
              Tienes una tienda?
              <br />
              Tenemos algo para ti.
            </h2>
            <p>
              tendoo es nuestra herramienta para negocios con productos. Gestiona
              tus ventas, tu inventario y tus ingresos desde un solo lugar, hecho
              para el tendero boliviano.
            </p>
            <a className="tendoo-button" href={tendooHref} target="_blank" rel="noreferrer">
              Conocer tendoo <Arrow />
            </a>
          </div>
          <div className="tendoo-visual">
            <div className="tendoo-lockup">
              <img src="/tendoo.png" alt="tendoo" />
              <div>
                <strong>tendoo</strong>
                <small>por bloop</small>
              </div>
            </div>
            <div className="tendoo-tags">
              <span>Ventas</span>
              <span>Inventario</span>
              <span>Ingresos</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="contact-glow" />
        <div className="contact-inner">
          <div className="section-kicker">Contacto</div>
          <h2>Listo para empezar?</h2>
          <p>
            Cuentanos que necesitas. Sin compromiso, sin tecnicismos, solo una
            conversacion para ver como podemos ayudarte.
          </p>
          <div className="contact-actions">
            {contactWhatsappNumbers.map((number) => (
              <a
                className="primary-button large"
                href={whatsappLinkFor(number, contactMessage)}
                target="_blank"
                rel="noreferrer"
                key={number}
              >
                Escribenos: {formatPhone(number)}
              </a>
            ))}
            <a className="mail-button" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <Brand footer />
          <div className="footer-links">
            <div>
              <span>Sitio</span>
              <a href={siteHref} target="_blank" rel="noreferrer">
                bloopstudio.tech
              </a>
            </div>
            <div>
              <span>Contacto</span>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              <a href={contactWhatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 bloop. Todos los derechos reservados.</span>
          <span>Hecho con cariño en La Paz, Bolivia.</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
