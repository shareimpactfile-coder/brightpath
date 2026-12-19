// BrightPath (အလင်းလမ်း) — Offline Bilingual Storybook & Interactive Cartoon Reader

function pick(obj, lang) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || obj.my || '';
}

function renderPageSvg(page, bubbleRevealed) {
  if (typeof page.svg === 'string' && page.svg.trim().length > 0) {
    return page.svg.trim();
  }
  const bg = page.bg || '#0B1324';
  const accent = page.accent || '#38BDF8';
  return `
    <svg viewBox="0 0 360 190" aria-hidden="true">
      <rect width="360" height="190" rx="14" fill="${bg}"/>
      <circle cx="180" cy="92" r="62" fill="${accent}" opacity="0.14"/>
      <circle cx="180" cy="92" r="40" fill="#1E293B" stroke="${accent}" stroke-width="2.5"/>
      <text x="180" y="106" text-anchor="middle" font-size="42">${page.emoji || '📖'}</text>
      <circle cx="64" cy="42" r="3" fill="#FACC15" opacity="0.7"/>
      <circle cx="298" cy="48" r="3" fill="#34D399" opacity="0.7"/>
      ${page.bubble ? `
        <g id="cartoon-bubble-trigger" style="cursor:pointer" class="${bubbleRevealed ? '' : 'node-pulse'}">
          <rect x="234" y="114" width="110" height="54" rx="14" fill="#1E293B" stroke="#FACC15" stroke-width="2.5"/>
          <text x="262" y="148" text-anchor="middle" font-size="24">${page.bubble.character || '💬'}</text>
          <text x="306" y="147" text-anchor="middle" fill="#FACC15" font-size="16" font-weight="700">${bubbleRevealed ? '✓' : '💬?'}</text>
        </g>
      ` : ''}
    </svg>`;
}

export function renderReaderView({
  container,
  pack,
  pageIndex,
  bubbleRevealed,
  lang,
  t,
  makeSpeakButton,
  playSfx,
  stopSpeaking,
  onChangePage,
  onRevealBubble,
  onExit
}) {
  container.innerHTML = '';
  const pages = Array.isArray(pack.pages) ? pack.pages : [];
  const idx = Math.max(0, Math.min(pages.length - 1, pageIndex || 0));
  const page = pages[idx];

  const topRow = document.createElement('div');
  topRow.className = 'mission-topbar';

  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'btn btn-ghost';
  backBtn.style.minHeight = '48px';
  backBtn.style.padding = '8px 12px';
  backBtn.textContent = `← ${t('back_home')}`;
  backBtn.addEventListener('click', () => {
    playSfx('tap');
    stopSpeaking();
    onExit();
  });

  const pageBadge = document.createElement('span');
  pageBadge.className = 'rank-pill';
  pageBadge.textContent = `${t('reader_page_of')} ${idx + 1} / ${pages.length}`;

  topRow.append(backBtn, pageBadge);
  container.appendChild(topRow);

  const card = document.createElement('section');
  card.className = 'card card-accent-stem';

  const bookTitle = document.createElement('div');
  bookTitle.style.fontSize = '0.88rem';
  bookTitle.style.color = 'var(--stem-cyan)';
  bookTitle.style.fontWeight = '700';
  bookTitle.style.marginBottom = '10px';
  bookTitle.textContent = `${pack.icon || '📖'} ${pick(pack.title, lang)}`;

  const illu = document.createElement('div');
  illu.className = 'story-illustration';
  illu.innerHTML = renderPageSvg(page, bubbleRevealed);

  if (page.bubble) {
    const trigger = illu.querySelector('#cartoon-bubble-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        playSfx('step');
        onRevealBubble();
      });
    }
  }

  const header = document.createElement('div');
  header.className = 'section-header';
  header.style.marginTop = '14px';

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = pick(page.title, lang);

  const pageText = pick(page.text, lang);
  const bubbleText = page.bubble ? pick(page.bubble, lang) : '';
  const speakAll = `${pick(page.title, lang)}. ${pageText}${bubbleText ? ' ' + bubbleText : ''}`;
  const speakBtn = makeSpeakButton(`${pack.id}_p${idx + 1}`, speakAll);
  header.append(title, speakBtn);

  const body = document.createElement('p');
  body.className = 'section-subtitle';
  body.style.fontSize = '1.02rem';
  body.style.marginTop = '8px';
  body.textContent = pageText;

  card.append(bookTitle, illu, header, body);

  if (page.bubble) {
    if (!bubbleRevealed) {
      const tapBtn = document.createElement('button');
      tapBtn.type = 'button';
      tapBtn.className = 'btn btn-amber btn-block';
      tapBtn.style.marginTop = '12px';
      tapBtn.textContent = `${page.bubble.character || '💬'} ${t('reader_tap_bubble')}`;
      tapBtn.addEventListener('click', () => {
        playSfx('step');
        onRevealBubble();
      });
      card.appendChild(tapBtn);
    } else {
      const bubbleBanner = document.createElement('div');
      bubbleBanner.className = 'feedback-banner success';
      bubbleBanner.style.marginTop = '12px';
      const bText = document.createElement('span');
      bText.textContent = `${page.bubble.character || '💬'} “${bubbleText}”`;
      const bSpeak = makeSpeakButton(`${pack.id}_p${idx + 1}_bubble`, bubbleText);
      bubbleBanner.append(bText, bSpeak);
      card.appendChild(bubbleBanner);
    }
  }

  const navRow = document.createElement('div');
  navRow.className = 'btn-row';
  navRow.style.marginTop = '16px';

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'btn btn-secondary';
  prevBtn.disabled = idx === 0;
  prevBtn.textContent = `← ${t('reader_prev_page')}`;
  prevBtn.addEventListener('click', () => {
    playSfx('tap');
    stopSpeaking();
    onChangePage(idx - 1);
  });

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'btn btn-primary';
  if (idx + 1 < pages.length) {
    nextBtn.textContent = `${t('reader_next_page')} →`;
    nextBtn.addEventListener('click', () => {
      playSfx('step');
      stopSpeaking();
      onChangePage(idx + 1);
    });
  } else {
    nextBtn.className = 'btn btn-emerald';
    nextBtn.textContent = `✓ ${t('back_home')}`;
    nextBtn.addEventListener('click', () => {
      playSfx('success');
      stopSpeaking();
      onExit();
    });
  }

  navRow.append(prevBtn, nextBtn);
  card.appendChild(navRow);
  container.appendChild(card);
}
