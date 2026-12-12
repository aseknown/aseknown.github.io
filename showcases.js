// Set the public HTTPS URL here when Greenbank is published.
const showcaseLinks = {
  telegram: 'https://t.me/aseknownbot?start=_tgr_oEYKXkEyZmNk',
  web: 'https://telegram-order-shop.pages.dev/?lang=fa',
  greenbank: null,
  greenproof: 'https://app9104442197.tgcloud.ai/',
};

function publicLink(url) {
  try { return new URL(url).protocol === 'https:' ? url : null; }
  catch { return null; }
}

// Custom visual marks, rather than third-party brand logos.
function projectIdentity(url) {
  const identities = {
    'drmostafavidiet.ir': ['health', 'health'], 'autozafar.ir': ['auto', 'auto'],
    'k1system.ir': ['audio', 'audio'], 'sallivanstore.ir': ['store', 'store'],
    'shinemakeup.ir': ['beauty', 'beauty'],
    // 'bamipet.com': ['pet', 'pet'],
    // 'pawgato.com': ['pet', 'pawgato'],
    'titime.ir': ['clock', 'clock'],
    'smart.nobka.ir': ['home', 'home'],
    'successomag.ir': ['terminal', 'successo'],
    'telegram-order-shop.pages.dev': ['plane', 'telegram'],
    'app8741913550.tgcloud.ai': ['layers', 'worldspace'],
  };
  const host = new URL(url).hostname;
  if (identities[host]) return identities[host];
  if (url.includes('/greenProof')) return ['leaf', 'greenproof'];
  if (url.includes('/ollama-gui')) return ['terminal', 'ollama'];
  if (url.includes('/pqc-jwt-starter')) return ['shield', 'pqc'];
  return ['layers', 'greenproof'];
}

function projectMark(icon) {
  return `<span class="project-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><use href="./assets/project-marks.svg#${icon}" /></svg></span>`;
}

// Local WebP variants retain the original PNG as a fallback. Explicit sizes
// keep card imagery sharp on high-density displays without loading full PNGs.
function previewImage(image, alt, fallback, featured = false, variants = true) {
  const responsive = variants && image.endsWith('.png') ? (() => {
    const base = image.slice(0, -4);
    const layout = featured
      ? '(max-width: 760px) 88vw, 43vw'
      : '(max-width: 480px) 90vw, (max-width: 1040px) 46vw, 46vw';
    return `srcset="${escapeAttr(base)}-640.webp 640w, ${escapeAttr(base)}-1280.webp 1280w" sizes="auto, ${layout}"`;
  })() : '';
  const original = variants && image.includes('/previews/') ? `data-original-preview="${escapeAttr('https://hosseinsam.github.io/assets/' + image.split('/').pop())}"` : '';
  return `<div class="preview-image"><img src="${escapeAttr(image)}" ${responsive} alt="${escapeAttr(alt)}" loading="lazy" decoding="async" width="960" height="540" ${original}/><span class="preview-fallback" hidden>${escapeHtml(fallback)}</span></div>`;
}

function projectPreview(item, illustration, en) {
  const label = item.image?.includes('/previews/') ? (en ? 'Website screenshot' : 'تصویر وب‌سایت') : (en ? 'Project illustration' : 'تصویر مفهومی پروژه');
  return `<a class="project-preview" href="${escapeAttr(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr((en ? 'Explore ' : 'مشاهده ') + item.title)}">
    <div class="preview-toolbar" aria-hidden="true"><span class="browser-dots">● ● ●</span><span>${escapeHtml(new URL(item.url).hostname)}</span><span>↗</span></div>
    ${previewImage(item.image || './assets/illustrations/' + illustration + '.svg', item.title + ' — ' + label, item.title, false, item.previewVariants !== false)}
    <span class="preview-caption">${escapeHtml(label)}</span>
  </a>`;
}

function renderShowcases() {
  const en = language === 'en';

  const link = (url, label) => `<a class="showcase-link" href="${escapeAttr(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
  document.getElementById('showcaseGrid').innerHTML = '';
  const caseStudyCard = (item) => {
    const study = item.caseStudy;
    const points = (study.points || []).map((point) => `<li><strong>${escapeHtml(point.title)}</strong> ${escapeHtml(point.body)}</li>`).join('');
    return `<article class="showcase-card case-study" id="greenproof" data-project-theme="greenproof">
      <div class="case-study-intro">
        <p class="kicker">${escapeHtml(en ? 'Case study · Founder' : 'مطالعه موردی · بنیان‌گذار')}</p>
        <h3 class="project-title">${projectMark('leaf')}${escapeHtml(study.title)}</h3>
        <p class="publication-status">${escapeHtml(study.status)}</p>
        <p>${escapeHtml(study.summary)}</p>
        <div class="showcase-actions">${link(showcaseLinks.greenproof, en ? 'Explore app' : 'مشاهده اپلیکیشن')}${link("https://t.me/greenproofbot", en ? 'Open App in Telegram' : 'باز کردن در تلگرام')}</div>
      </div>
      <div class="case-study-stage">
        <div class="stage-mark" aria-hidden="true">GP<span>/</span>01</div>
        <div class="project-preview">
          <div class="preview-toolbar" aria-hidden="true"><span class="browser-dots">● ● ●</span><span>${escapeHtml(en ? 'Pre-launch' : 'پیش از انتشار')}</span><span>${escapeHtml(en ? 'Case study' : 'مطالعه موردی')}</span></div>
          ${previewImage(item.image, study.title, item.title, true)}
          <span class="preview-caption">${escapeHtml(en ? 'Project illustration' : 'تصویر مفهومی پروژه')}</span>
        </div>
        <div class="stage-coordinate" aria-hidden="true">GREENPROOF / FIELD NOTES</div>
      </div>
      <div class="case-study-details">
        <p><strong>${escapeHtml(en ? 'My role. ' : 'نقش من. ')}</strong>${escapeHtml(study.role)}</p>
        <ol class="decision-list">${points}</ol>
        <div class="case-study-footer">
          <p class="stack-line"><strong>${escapeHtml(en ? 'Stack' : 'فناوری')}:</strong> ${escapeHtml(study.stack)}</p>
          <p class="publication-status">${escapeHtml(study.statusNote)}</p>
        </div>
      </div>
    </article>`;
  };
  const primaryLabel = (item, category) => en
    ? (new URL(item.url).hostname.includes('github.com') ? 'View project code' : category === 'Personal project' ? 'Explore app' : 'Visit website')
    : 'مشاهده پروژه';
  const projectCard = (item, category) => `
    <article class="showcase-card" data-project-theme="${projectIdentity(item.url)[1]}">${projectPreview(item,projectIdentity(item.url)[1],en)}<div class="showcase-body"><p class="kicker">${escapeHtml(category)}</p><h3 class="project-title">${projectMark(projectIdentity(item.url)[0])}${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p>${item.tags ? '<div class="work-tags">'+item.tags.map(tag => '<span class="tag">'+escapeHtml(tag)+'</span>').join('')+'</div>' : ''}<div class="showcase-actions">${link(item.url,primaryLabel(item,category))}${item.secondaryUrl ? link(item.secondaryUrl,en ? 'Open in Telegram' : 'باز کردن در تلگرام') : ''}${item.code ? link(item.code,item.fullSource ? (en ? 'View source code' : 'مشاهده کد منبع') : (en ? 'View frontend code' : 'مشاهده کد فرانت‌اند')) : ''}</div></div></article>`;
  const c = content[language];
  document.getElementById('freelanceProjects').innerHTML = c.freelance.map(item => projectCard(item,en ? 'Freelance · Client project' : 'فریلنس · پروژه مشتری')).join('');
  const featured = c.personal.filter((item) => item.featured && item.caseStudy);
  const rest = c.personal.filter((item) => !(item.featured && item.caseStudy));
  document.getElementById('showcaseGrid').innerHTML = featured.map((item) => caseStudyCard(item)).join('') + rest.map(item => projectCard(item,en ? 'Personal project' : 'پروژه شخصی')).join('');
  document.getElementById('employerProducts').innerHTML = c.employerProducts.map(item => projectCard(item,en ? 'NOBKA · Employer product' : 'NOBKA · محصول سازمانی')).join('');

  document.querySelectorAll('.project-preview img').forEach(image => {
    image.addEventListener('error', () => {
      if (image.hasAttribute('srcset')) {
        image.removeAttribute('srcset');
        image.removeAttribute('sizes');
      } else if (image.dataset.originalPreview) {
        const original = image.dataset.originalPreview;
        delete image.dataset.originalPreview;
        image.src = original;
      } else {
        image.hidden = true;
        image.nextElementSibling.hidden = false;
      }
    });
  });

}

function renderResume() {
  const c = content.en;
  const [greenbank, nobka] = c.experience;
  const worldspace = c.personal.find(item => item.title.startsWith('WORLDSPACE'));
  const unknownShop = c.personal.find(item => item.title.startsWith('UnknownShop'));
  const jobs = [
    [greenbank, [
      'Engineered Django REST APIs with CQRS-style handlers and explicit PostgreSQL transactions.',
      achievements.security.resumeDescription,
      'Delivered private attachments and SLA reports. Optimized activity exports for large date ranges.',
      'Added automated tests for permissions, tenant isolation and failure paths.'
    ]],
    [nobka, [
      'Built React/Redux device administration interfaces with reusable controls and feature-based APIs.',
      'Developed a TypeScript/React messenger extension with Manifest V3 and API key-change validation.',
      achievements.hardware.resumeDescription,
      'Delivered device administration workflows for VoIP, LTE, attendance and MQTT products.'
    ]]
  ];
  document.getElementById('resume').innerHTML = `
    <header>
      <h1>${escapeHtml(c.interface.name)}</h1>
      <p class="resume-role">Backend Engineer | System Design &amp; AI Engineering</p>
      <p class="resume-contact"><a href="mailto:hosseinsamadi22@gmail.com">hosseinsamadi22@gmail.com</a></p>
      <p class="resume-contact"><a href="https://linkedin.com/in/hosseinesamadi">LinkedIn</a> | <a href="https://github.com/aseknown">GitHub</a> | <a href="https://aseknown.github.io/">Portfolio</a> | <a href="https://aseknown.medium.com/">Medium</a></p>
    </header>
    <section>
      <h2>Professional Summary</h2>
      <p>Backend engineer with five years of software engineering experience. Specializes in multi-tenant Django and PostgreSQL systems, secure APIs and enterprise authorization. Experienced in system design, software reliability, multi-agent AI workflows and end-to-end product development.</p>
    </section>
    <section class="resume-achievements">
      <h2>${escapeHtml(c.sections.achievements.title)}</h2>
      <ul>${Object.values(achievements).filter(item => item.includeInResume).map(item =>
        `<li><strong>${escapeHtml(item.resumeLabel || item.en.category)}:</strong> ${escapeHtml(item.resumeDescription)}</li>`
      ).join('')}</ul>
    </section>
    <section>
      <h2>Professional Experience</h2>
      ${jobs.map(([job, bullets]) => `<div class="resume-job">
        <div class="resume-job-heading">
          <h3>${escapeHtml(job.role)}, ${escapeHtml(job.company)}</h3>
          <span class="resume-date">${escapeHtml(job.date)}</span>
        </div>
        <ul>${bullets.map(bullet => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul>
      </div>`).join('')}
    </section>
    <section>
      <h2>Selected Projects</h2>
      <p class="resume-line"><strong><a href="${escapeAttr(showcaseLinks.greenproof)}">GreenProof</a></strong> (NestJS, Prisma). Modeled evidence submissions, reviews and follow-up checks.</p>
      <p class="resume-line"><strong><a href="${escapeAttr(worldspace.url)}">WORLDSPACE</a></strong> (React, Three.js). Built web and Telegram AR previews for geolocated 3D models.</p>
      <p class="resume-line"><strong><a href="${escapeAttr(unknownShop.url)}">UnknownShop</a></strong> (Cloudflare D1). Built the order API for a Telegram marketplace.</p>
    </section>
    <section>
      <h2>Technical Skills</h2>
      <p class="resume-line"><strong>Languages:</strong> Python, TypeScript, JavaScript, C#</p>
      <p class="resume-line"><strong>Frameworks:</strong> Django, Django REST Framework, NestJS, React, Redux</p>
      <p class="resume-line"><strong>Databases:</strong> PostgreSQL, Cloudflare D1</p>
      <p class="resume-line"><strong>Architecture &amp; Security:</strong> REST APIs, CQRS, tenant isolation, SSO, RBAC, object permissions</p>
      <p class="resume-line"><strong>AI Engineering:</strong> Multi-agent orchestration, task graphs, architecture and verification gates</p>
      <p class="resume-line"><strong>DevOps &amp; Tools:</strong> Docker, Git, Linux, GitHub Actions, GitLab CI</p>
    </section>
    <section>
      <h2>Technical Publications</h2>
      ${c.writing.articles.map(article => `<p class="resume-line"><a href="${escapeAttr(articleLinks[article.iso])}">${escapeHtml(article.title)}</a> <span class="resume-publication-meta">(Medium, <time datetime="${escapeAttr(article.iso)}">${escapeHtml(article.date)}</time>)</span></p>`).join('')}
    </section>
    <section>
      <h2>Education</h2>
      <div class="resume-job-heading"><h3>Zanjan University</h3><span class="resume-date">2017–2022</span></div>
    </section>`;
}

let preparingResume = false;
async function printResume() {
  if (preparingResume) return;
  preparingResume = true;
  try {
    if (document.fonts) {
      await Promise.allSettled([
        document.fonts.load('400 10.5pt "Latin Modern Roman"'),
        document.fonts.load('700 29pt "Latin Modern Roman"'),
        document.fonts.load('400 12pt "Latin Modern Roman Caps"')
      ]);
    }
    window.print();
  } finally {
    preparingResume = false;
  }
}
