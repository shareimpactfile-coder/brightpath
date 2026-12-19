// BrightPath (အလင်းလမ်း) — App Router, 30-Mission Hub, P2P Share, Offline Sync, Reader & Snack Shop
import {
  AVATAR_OPTIONS,
  MAX_PERSONAL_MISSIONS,
  MAX_FRIEND_MISSIONS,
  SNACK_CATALOG,
  VOUCHER_COST,
  getLanguage,
  setLanguage,
  getVoiceAutoRead,
  setVoiceAutoRead,
  getProfiles,
  getActiveProfile,
  setActiveProfile,
  createProfile,
  deleteProfile,
  getUnlockedMissionIds,
  importFriendMissions,
  exportPersonalPackPayload,
  completeMission,
  getProfileRankKey,
  buySnackForSelf,
  giftSnackToSibling,
  redeemVoucher,
  verifyVoucherCode
} from './storage.js';
import { t } from './i18n.js';
import { speak, stopSpeaking, playSfx } from './audio.js';
import { MISSIONS, PACK_B_IDS, PACK_C_IDS, getMissionById } from './missions/missionCatalog.js';
import {
  fetchCatalog,
  downloadPack,
  listSavedPacks,
  removeDownloadedPack,
  exportPackBundle,
  importPackBundle,
  loadCustomMissionModule,
  getServerBaseUrl,
  setServerBaseUrl,
  resetServerBaseUrl
} from './syncManager.js';
import { renderReaderView } from './reader.js';
import { aiMentor } from './aiMentor.js';

const appState = {
  view: 'profiles', // 'profiles' | 'hub' | 'mission' | 'reader' | 'custom_mission'
  activeMissionId: null,
  missionState: null,
  missionFilter: 'all', // 'all' | 'mine' | 'friends' | 'completed'
  selectedAvatar: 'rocket',
  draftName: '',
  offlineReady: false,
  savedPacks: [],
  readerPack: null,
  readerPage: 0,
  readerBubbleRevealed: false,
  customMissionPack: null,
  customMissionCtrl: null,
  customMissionSdk: null,
  customAudioEl: null,
  selectedGiftSiblingId: null,
  deferredInstallPrompt: null
};

// DOM references
const mainEl = document.getElementById('app-main');
const modalRoot = document.getElementById('modal-root');
const brandHomeBtn = document.getElementById('brand-home-btn');
const brandTitleEl = document.getElementById('brand-title');
const offlineBadgeEl = document.getElementById('offline-badge');
const offlineBadgeTextEl = document.getElementById('offline-badge-text');
const langToggleBtn = document.getElementById('lang-toggle');
const voiceToggleBtn = document.getElementById('voice-toggle');
const voiceToggleIconEl = document.getElementById('voice-toggle-icon');
const voiceToggleTextEl = document.getElementById('voice-toggle-text');
const installAppBtn = document.getElementById('install-app-btn');
const installAppTextEl = document.getElementById('install-app-text');
const profileSwitcherBtn = document.getElementById('profile-switcher');
const profilePillAvatarEl = document.getElementById('profile-pill-avatar');
const profilePillNameEl = document.getElementById('profile-pill-name');

function pick(obj, lang) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || obj.my || '';
}

function getProfileDisplayName(profile, lang) {
  if (!profile) return '';
  if (profile.name && profile.name.trim()) return profile.name;
  return `${t('profile_default_name', lang)} ${profile.fallbackNumber || 1}`;
}

export function makeSpeakButton(audioKey, text, extraClass = '') {
  const lang = getLanguage();
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `speak-btn ${extraClass}`.trim();
  btn.textContent = '🔊';
  btn.setAttribute('aria-label', t('speak_btn_label', lang));
  btn.title = t('speak_btn_label', lang);
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    speak(audioKey, text, getLanguage(), btn);
  });
  return btn;
}

function maybeAutoRead(audioKey, text, btnEl) {
  if (getVoiceAutoRead() && text) {
    speak(audioKey, text, getLanguage(), btnEl || null);
  }
}

function updateTopBar() {
  const lang = getLanguage();
  const voiceOn = getVoiceAutoRead();
  const activeProfile = getActiveProfile();

  document.documentElement.lang = lang;
  document.documentElement.setAttribute('data-lang', lang);

  brandTitleEl.textContent = t('app_title', lang);
  if (installAppTextEl) {
    installAppTextEl.textContent = t('install_app', lang);
  }

  langToggleBtn.querySelectorAll('[data-lang-pill]').forEach((el) => {
    el.classList.toggle('active', el.getAttribute('data-lang-pill') === lang);
  });

  voiceToggleBtn.classList.toggle('active', voiceOn);
  voiceToggleBtn.setAttribute('aria-pressed', String(voiceOn));
  voiceToggleIconEl.textContent = voiceOn ? '🔊' : '🔇';
  voiceToggleTextEl.textContent = voiceOn ? t('voice_on', lang) : t('voice_off', lang);

  offlineBadgeEl.classList.toggle('status-ready', appState.offlineReady);
  offlineBadgeEl.classList.toggle('status-caching', !appState.offlineReady);
  offlineBadgeTextEl.textContent = appState.offlineReady
    ? t('offline_ready', lang)
    : t('offline_caching', lang);

  if (activeProfile && appState.view !== 'profiles') {
    profileSwitcherBtn.classList.remove('hidden');
    profilePillAvatarEl.textContent = activeProfile.emoji;
    profilePillNameEl.textContent = getProfileDisplayName(activeProfile, lang);
  } else {
    profileSwitcherBtn.classList.add('hidden');
  }

  aiMentor.setActiveProfile(activeProfile ? activeProfile.id : null);
  aiMentor.setLanguage(lang);
}

function closeModal() {
  modalRoot.classList.add('hidden');
  modalRoot.innerHTML = '';
}

// ---------------- P2P SHARE HUB MODAL (10 Personal + 20 Friends = 30) ----------------
async function openP2PShareModal(initialStatusMsg = null) {
  const lang = getLanguage();
  const profile = getActiveProfile();
  if (!profile) return;

  playSfx('tap');
  modalRoot.innerHTML = '';
  modalRoot.classList.remove('hidden');

  const card = document.createElement('div');
  card.className = 'modal-card';

  const header = document.createElement('div');
  header.className = 'section-header';

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = `📡 ${t('p2p_title', lang)}`;

  const speakBtn = makeSpeakButton(
    'p2p_info',
    `${t('p2p_title', lang)}. ${t('p2p_limit_note', lang)}`
  );
  header.append(title, speakBtn);

  const personalCount = (profile.personalMissionIds || []).length;
  const friendCount = (profile.friendMissionIds || []).length;
  const totalCount = personalCount + friendCount;

  const statsBox = document.createElement('div');
  statsBox.className = 'sim-box';
  statsBox.innerHTML = `
    <div style="font-size:0.92rem; font-weight:700; display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
      <span>${t('p2p_progress_my', lang)}: <strong style="color:var(--stem-cyan)">${personalCount}/${MAX_PERSONAL_MISSIONS}</strong></span>
      <span>+ ${t('p2p_progress_friends', lang)}: <strong style="color:var(--stem-amber)">${friendCount}/${MAX_FRIEND_MISSIONS}</strong></span>
      <span>= ${t('p2p_progress_total', lang)}: <strong style="color:var(--humanity-emerald)">${totalCount}/30</strong></span>
    </div>
    <div class="p2p-progress-track" aria-hidden="true">
      <div class="p2p-bar-personal" style="width:${(personalCount / 30) * 100}%"></div>
      <div class="p2p-bar-friend" style="width:${(friendCount / 30) * 100}%"></div>
    </div>
    <p class="section-subtitle" style="margin:0; font-size:0.88rem;">${t('p2p_limit_note', lang)}</p>
  `;

  const statusBanner = document.createElement('div');
  if (initialStatusMsg) {
    statusBanner.className = `feedback-banner ${initialStatusMsg.kind || 'success'}`;
    statusBanner.textContent = initialStatusMsg.text;
  } else {
    statusBanner.className = 'hidden';
  }

  // Export My 10 Missions (.brightpath.json)
  const exportBtn = document.createElement('button');
  exportBtn.type = 'button';
  exportBtn.className = 'btn btn-primary btn-block';
  exportBtn.textContent = t('p2p_export_btn', lang);
  exportBtn.addEventListener('click', () => {
    playSfx('success');
    const displayName = getProfileDisplayName(profile, lang);
    const payload = exportPersonalPackPayload(profile, displayName);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'student';
    a.href = url;
    a.download = `brightpath-pack-${safeName}.brightpath.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // Import Friend's Pack (<input type="file" accept=".json">)
  const importLabel = document.createElement('label');
  importLabel.className = 'file-import-label';
  importLabel.textContent = t('p2p_import_label', lang);
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = '.json,application/json';
  fileInput.style.display = 'none';
  fileInput.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const txt = await file.text();
      const parsed = JSON.parse(txt);
      if (!parsed || parsed.format !== 'brightpath-p2p-v1' || !Array.isArray(parsed.missionIds)) {
        playSfx('alert');
        openP2PShareModal({ kind: 'warn', text: t('p2p_import_invalid', lang) });
        return;
      }
      const res = importFriendMissions(profile.id, parsed.missionIds);
      if (res.added.length > 0) {
        playSfx('celebrate');
        renderView({ allowAutoRead: false });
        openP2PShareModal({
          kind: 'success',
          text: `🎉 ${t('p2p_import_success', lang)} (+${res.added.length} → ${res.totalUnlocked}/30)`
        });
      } else {
        playSfx('alert');
        openP2PShareModal({ kind: 'info', text: t('p2p_import_duplicate', lang) });
      }
    } catch {
      playSfx('alert');
      openP2PShareModal({ kind: 'warn', text: t('p2p_import_invalid', lang) });
    }
  });
  importLabel.appendChild(fileInput);

  // Presentation Helper: Demo Load 2 Friends' Packs (B & C)
  const demoBtn = document.createElement('button');
  demoBtn.type = 'button';
  demoBtn.className = 'btn btn-amber btn-block';
  demoBtn.disabled = friendCount >= MAX_FRIEND_MISSIONS;
  demoBtn.textContent = t('p2p_demo_btn', lang);
  demoBtn.addEventListener('click', () => {
    const res = importFriendMissions(profile.id, [...PACK_B_IDS, ...PACK_C_IDS]);
    playSfx('celebrate');
    renderView({ allowAutoRead: false });
    openP2PShareModal({
      kind: 'success',
      text: `🎉 ${t('p2p_import_success', lang)} (+${res.added.length} → ${res.totalUnlocked}/30)`
    });
  });

  // Offline Game & Story Relay Section (.bpack.json P2P Bundle Export & Import)
  const relayBox = document.createElement('div');
  relayBox.className = 'sim-box';
  relayBox.setAttribute('data-p2p-relay-section', 'true');

  const relayTitle = document.createElement('h3');
  relayTitle.className = 'section-title';
  relayTitle.style.fontSize = '1.02rem';
  relayTitle.textContent = `📦 ${t('relay_section_title', lang)}`;

  const relayDesc = document.createElement('p');
  relayDesc.className = 'section-subtitle';
  relayDesc.style.margin = '0';
  relayDesc.style.fontSize = '0.86rem';
  relayDesc.textContent = t('relay_section_desc', lang);

  relayBox.append(relayTitle, relayDesc);

  const savedPacksList = await listSavedPacks();
  appState.savedPacks = savedPacksList;

  if (savedPacksList.length === 0) {
    const emptyRelay = document.createElement('div');
    emptyRelay.className = 'feedback-banner info';
    emptyRelay.style.fontSize = '0.86rem';
    emptyRelay.textContent = t('relay_empty', lang);
    relayBox.appendChild(emptyRelay);
  } else {
    const packsCol = document.createElement('div');
    packsCol.style.display = 'flex';
    packsCol.style.flexDirection = 'column';
    packsCol.style.gap = '8px';

    savedPacksList.forEach((sp) => {
      const row = document.createElement('div');
      row.className = 'relay-pack-row';
      row.setAttribute('data-p2p-relay-pack', sp.id);

      const info = document.createElement('div');
      info.style.flex = '1 1 160px';
      info.innerHTML = `<div style="font-weight:700; font-size:0.92rem;">${sp.icon || '📦'} ${pick(sp.title, lang)}</div>`;

      const shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.className = 'btn btn-share-soft';
      shareBtn.style.minHeight = '44px';
      shareBtn.setAttribute('data-p2p-export-pack', sp.id);
      shareBtn.textContent = t('relay_share_file_btn', lang);
      shareBtn.addEventListener('click', async () => {
        shareBtn.disabled = true;
        try {
          const out = await exportPackBundle(sp.id, lang);
          if (out && out.ok) {
            playSfx('success');
            openP2PShareModal({
              kind: 'success',
              text: `📤 ${t('relay_export_ok', lang)} (${out.fileName})`
            });
          } else {
            shareBtn.disabled = false;
          }
        } catch {
          playSfx('alert');
          shareBtn.disabled = false;
        }
      });

      row.append(info, shareBtn);
      packsCol.appendChild(row);
    });
    relayBox.appendChild(packsCol);
  }

  // Import Pack File (.bpack.json)
  const relayImportLabel = document.createElement('label');
  relayImportLabel.className = 'file-import-label';
  relayImportLabel.textContent = t('relay_import_btn', lang);
  const relayFileInput = document.createElement('input');
  relayFileInput.type = 'file';
  relayFileInput.id = 'p2p-import-bpack-input';
  relayFileInput.accept = '.json,.bpack.json,application/json';
  relayFileInput.style.display = 'none';
  relayFileInput.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const imported = await importPackBundle(file);
      playSfx('success');
      appState.savedPacks = await listSavedPacks();
      renderView({ allowAutoRead: false });
      openP2PShareModal({
        kind: 'success',
        text: `🎉 ${t('relay_import_ok', lang)} (${imported.icon || '📦'} ${pick(imported.title, lang)})`
      });
    } catch {
      playSfx('alert');
      openP2PShareModal({ kind: 'warn', text: t('relay_import_err', lang) });
    }
  });
  relayImportLabel.appendChild(relayFileInput);
  relayBox.appendChild(relayImportLabel);

  // Also include offline folder sharing tips
  const tipsBox = document.createElement('div');
  tipsBox.className = 'share-steps';
  tipsBox.innerHTML = `
    <p style="margin:0">${t('share_step_1', lang)}</p>
    <p style="margin:0">${t('share_step_2', lang)}</p>
    <p style="margin:0">${t('share_step_3', lang)}</p>
  `;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn btn-secondary btn-block';
  closeBtn.textContent = t('close_btn', lang);
  closeBtn.addEventListener('click', () => {
    playSfx('tap');
    stopSpeaking();
    closeModal();
  });

  card.append(header, statsBox, statusBanner, exportBtn, importLabel, demoBtn, relayBox, tipsBox, closeBtn);
  modalRoot.appendChild(card);
}

// ---------------- DREAM STARS SNACK SHOP (မုန့်ဆိုင်) MODAL ----------------
function snackArtSvg(snackId) {
  const map = {
    banana: '<circle cx="32" cy="32" r="24" fill="#FACC15" opacity="0.2"/><text x="32" y="42" text-anchor="middle" font-size="30">🍌</text>',
    pancake: '<circle cx="32" cy="32" r="24" fill="#F59E0B" opacity="0.2"/><text x="32" y="42" text-anchor="middle" font-size="30">🥞</text>',
    milk: '<circle cx="32" cy="32" r="24" fill="#38BDF8" opacity="0.2"/><text x="32" y="42" text-anchor="middle" font-size="30">🥛</text>',
    mango: '<circle cx="32" cy="32" r="24" fill="#FB7185" opacity="0.2"/><text x="32" y="42" text-anchor="middle" font-size="30">🥭</text>'
  };
  return `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">${map[snackId] || map.banana}</svg>`;
}

function openSnackShopModal(activeTab = 'canteen', feedback = null) {
  const lang = getLanguage();
  const profile = getActiveProfile();
  if (!profile) return;

  playSfx('tap');
  modalRoot.innerHTML = '';
  modalRoot.classList.remove('hidden');

  const card = document.createElement('div');
  card.className = 'modal-card';

  const header = document.createElement('div');
  header.className = 'section-header';

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = `🛒 ${t('snack_shop_title', lang)}`;

  const balancePill = document.createElement('span');
  balancePill.className = 'rank-pill';
  balancePill.textContent = `⭐ ${profile.dreamStars || 0} • 💗 ${profile.heartPoints || 0}`;
  header.append(title, balancePill);

  const tabs = document.createElement('div');
  tabs.className = 'modal-tabs';
  const tab1 = document.createElement('button');
  tab1.type = 'button';
  tab1.className = `modal-tab ${activeTab === 'canteen' ? 'active' : ''}`;
  tab1.textContent = `🍌 ${t('snack_tab_canteen', lang)}`;
  tab1.addEventListener('click', () => openSnackShopModal('canteen'));

  const tab2 = document.createElement('button');
  tab2.type = 'button';
  tab2.className = `modal-tab ${activeTab === 'voucher' ? 'active' : ''}`;
  tab2.textContent = `🎟️ ${t('snack_tab_voucher', lang)}`;
  tab2.addEventListener('click', () => openSnackShopModal('voucher'));
  tabs.append(tab1, tab2);

  card.append(header, tabs);

  if (feedback) {
    const fb = document.createElement('div');
    fb.className = `feedback-banner ${feedback.kind || 'info'}`;
    fb.textContent = feedback.text;
    card.appendChild(fb);
  }

  if (activeTab === 'canteen') {
    const otherSiblings = getProfiles().filter((p) => p.id !== profile.id);
    let selectedSibling = otherSiblings.find((p) => p.id === appState.selectedGiftSiblingId) || otherSiblings[0] || null;
    if (selectedSibling) {
      appState.selectedGiftSiblingId = selectedSibling.id;
    }

    if (otherSiblings.length > 1) {
      const pickerBox = document.createElement('div');
      pickerBox.className = 'sim-box';
      pickerBox.innerHTML = `<div style="font-size:0.86rem; font-weight:700;">🎁 ${t('snack_gift_pick_label', lang)}</div>`;
      const siblingRow = document.createElement('div');
      siblingRow.className = 'filter-tabs';
      otherSiblings.forEach((sib) => {
        const sBtn = document.createElement('button');
        sBtn.type = 'button';
        sBtn.className = `filter-tab ${selectedSibling && selectedSibling.id === sib.id ? 'active' : ''}`;
        sBtn.setAttribute('data-gift-recipient', sib.id);
        sBtn.textContent = `${sib.emoji} ${getProfileDisplayName(sib, lang)}`;
        sBtn.addEventListener('click', () => {
          playSfx('tap');
          appState.selectedGiftSiblingId = sib.id;
          openSnackShopModal('canteen', feedback);
        });
        siblingRow.appendChild(sBtn);
      });
      pickerBox.appendChild(siblingRow);
      card.appendChild(pickerBox);
    }

    const grid = document.createElement('div');
    grid.className = 'snack-grid';

    SNACK_CATALOG.forEach((snack) => {
      const sCard = document.createElement('div');
      sCard.className = 'snack-card';
      sCard.innerHTML = `
        ${snackArtSvg(snack.id)}
        <div style="font-weight:700; font-size:0.96rem;">${t(snack.labelKey, lang)}</div>
        <div style="font-size:0.84rem; color:var(--stem-amber); font-weight:700;">⭐ ${snack.cost}</div>
      `;

      const buyBtn = document.createElement('button');
      buyBtn.type = 'button';
      buyBtn.className = 'btn btn-primary btn-block';
      buyBtn.style.minHeight = '44px';
      buyBtn.style.fontSize = '0.84rem';
      buyBtn.textContent = t('snack_buy_self', lang);
      buyBtn.disabled = (profile.dreamStars || 0) < snack.cost;
      buyBtn.addEventListener('click', () => {
        const res = buySnackForSelf(profile.id, snack.id);
        if (res.ok) {
          playSfx('success');
          renderView({ allowAutoRead: false });
          openSnackShopModal('canteen', { kind: 'success', text: `${snack.icon} ${t('snack_bought_msg', lang)}` });
        } else {
          playSfx('alert');
          openSnackShopModal('canteen', { kind: 'warn', text: t('snack_no_stars', lang) });
        }
      });

      sCard.appendChild(buyBtn);

      if (selectedSibling) {
        const sibName = getProfileDisplayName(selectedSibling, lang);
        const giftBtn = document.createElement('button');
        giftBtn.type = 'button';
        giftBtn.className = 'btn btn-secondary btn-block';
        giftBtn.style.minHeight = '44px';
        giftBtn.style.fontSize = '0.8rem';
        giftBtn.disabled = (profile.dreamStars || 0) < snack.cost;
        giftBtn.textContent = `💗 ${t('snack_gift_sibling', lang)} (${selectedSibling.emoji} ${sibName})`;
        giftBtn.addEventListener('click', () => {
          const res = giftSnackToSibling(
            profile.id,
            selectedSibling.id,
            snack.id,
            getProfileDisplayName(profile, lang)
          );
          if (res.ok) {
            playSfx('celebrate');
            renderView({ allowAutoRead: false });
            openSnackShopModal('canteen', { kind: 'success', text: `💗 ${t('snack_gifted_msg', lang)}` });
          } else {
            playSfx('alert');
            openSnackShopModal('canteen', { kind: 'warn', text: t('snack_no_stars', lang) });
          }
        });
        sCard.appendChild(giftBtn);
      }

      grid.appendChild(sCard);
    });

    card.appendChild(grid);

    if (otherSiblings.length === 0) {
      const hint = document.createElement('div');
      hint.className = 'feedback-banner info';
      hint.style.fontSize = '0.86rem';
      hint.textContent = t('snack_need_sibling', lang);
      card.appendChild(hint);
    }
  } else {
    // Tab 2: NGO / Teacher Offline Voucher
    const desc = document.createElement('p');
    desc.className = 'section-subtitle';
    desc.style.margin = '0';
    desc.textContent = t('voucher_desc', lang);

    const redeemBtn = document.createElement('button');
    redeemBtn.type = 'button';
    redeemBtn.className = 'btn btn-amber btn-block';
    redeemBtn.disabled = (profile.dreamStars || 0) < VOUCHER_COST;
    redeemBtn.textContent = t('voucher_redeem_btn', lang);
    redeemBtn.addEventListener('click', () => {
      const res = redeemVoucher(profile.id);
      if (res.ok) {
        playSfx('celebrate');
        renderView({ allowAutoRead: false });
        openSnackShopModal('voucher', { kind: 'success', text: `🎟️ ${res.code}` });
      } else {
        playSfx('alert');
        openSnackShopModal('voucher', { kind: 'warn', text: t('snack_no_stars', lang) });
      }
    });

    card.append(desc, redeemBtn);

    if (profile.vouchers && profile.vouchers.length > 0) {
      const codesBox = document.createElement('div');
      codesBox.className = 'sim-box';
      codesBox.innerHTML = `<div style="font-size:0.86rem; font-weight:700;">${t('voucher_my_codes', lang)}</div>`;
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.flexWrap = 'wrap';
      row.style.gap = '8px';
      profile.vouchers.slice(0, 6).forEach((v) => {
        const pill = document.createElement('span');
        pill.className = 'voucher-code-pill';
        pill.textContent = `${v.code}${v.verified ? ' ✓' : ''}`;
        row.appendChild(pill);
      });
      codesBox.appendChild(row);
      card.appendChild(codesBox);
    }

    // Teacher Verify Section
    const verifyBox = document.createElement('div');
    verifyBox.className = 'sim-box';
    const vTitle = document.createElement('div');
    vTitle.style.fontWeight = '700';
    vTitle.style.fontSize = '0.92rem';
    vTitle.textContent = `👩‍🏫 ${t('voucher_verify_title', lang)}`;

    const vInput = document.createElement('input');
    vInput.type = 'text';
    vInput.className = 'text-input';
    vInput.placeholder = t('voucher_verify_placeholder', lang);
    vInput.setAttribute('aria-label', t('voucher_verify_title', lang));

    const vBtn = document.createElement('button');
    vBtn.type = 'button';
    vBtn.className = 'btn btn-emerald btn-block';
    vBtn.textContent = t('voucher_verify_btn', lang);

    const vRes = document.createElement('div');
    vRes.className = 'hidden';

    vBtn.addEventListener('click', () => {
      const check = verifyVoucherCode(vInput.value);
      vRes.classList.remove('hidden');
      if (check.valid) {
        playSfx('success');
        vRes.className = 'feedback-banner success';
        vRes.textContent = `${check.code} — ${t('voucher_valid_msg', lang)}`;
        renderView({ allowAutoRead: false });
      } else if (check.reason === 'already_used') {
        playSfx('alert');
        vRes.className = 'feedback-banner warn';
        vRes.textContent = `${check.code} — ${t('voucher_used_msg', lang)}`;
      } else {
        playSfx('alert');
        vRes.className = 'feedback-banner warn';
        vRes.textContent = t('voucher_invalid_msg', lang);
      }
    });

    verifyBox.append(vTitle, vInput, vBtn, vRes);
    card.appendChild(verifyBox);
  }

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn btn-secondary btn-block';
  closeBtn.textContent = t('close_btn', lang);
  closeBtn.addEventListener('click', () => {
    playSfx('tap');
    closeModal();
  });
  card.appendChild(closeBtn);
  modalRoot.appendChild(card);
}

// ---------------- OFFLINE STORAGE INDICATOR & TEACHER QUICK-GUIDE MODAL ----------------
function getOfflineStorageStats(savedPacks = []) {
  const list = Array.isArray(savedPacks) ? savedPacks : [];
  const totalKB = list.reduce((sum, p) => {
    const val = Number(p && p.sizeKB);
    return sum + (Number.isFinite(val) && val > 0 ? val : 0);
  }, 0);
  const roundedKB = Number.isInteger(totalKB) ? String(totalKB) : totalKB.toFixed(1);
  return { count: list.length, totalKB, roundedKB };
}

function formatOfflineStorageSummary(savedPacks, lang) {
  const { count, roundedKB } = getOfflineStorageStats(savedPacks);
  if (count === 0) {
    return `💾 ${t('sync_storage_label', lang)}: ${t('sync_storage_empty', lang)}`;
  }
  return `💾 ${t('sync_storage_label', lang)}: ${roundedKB} KB (${count} ${t('sync_storage_packs_unit', lang)})`;
}

function openTeacherGuideModal({ reopenSync = false } = {}) {
  const lang = getLanguage();
  playSfx('tap');
  modalRoot.innerHTML = '';
  modalRoot.classList.remove('hidden');

  const card = document.createElement('div');
  card.className = 'modal-card';
  card.setAttribute('data-teacher-guide-modal', 'true');

  const header = document.createElement('div');
  header.className = 'section-header';

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = `👩‍🏫 ${t('teacher_guide_title', lang)}`;

  const speakText = [
    t('teacher_guide_title', lang),
    t('teacher_guide_intro', lang),
    t('teacher_guide_p2p_title', lang),
    t('teacher_guide_p2p_step1', lang),
    t('teacher_guide_p2p_step2', lang),
    t('teacher_guide_voucher_title', lang),
    t('teacher_guide_voucher_step1', lang),
    t('teacher_guide_voucher_step2', lang)
  ].join('. ');
  const speakBtn = makeSpeakButton('teacher_guide', speakText);
  header.append(title, speakBtn);

  const intro = document.createElement('p');
  intro.className = 'section-subtitle';
  intro.style.margin = '0';
  intro.textContent = t('teacher_guide_intro', lang);

  const p2pBox = document.createElement('div');
  p2pBox.className = 'sim-box';
  p2pBox.innerHTML = `
    <h3 class="section-title" style="font-size:1rem; color:var(--stem-cyan);">${t('teacher_guide_p2p_title', lang)}</h3>
    <p class="section-subtitle" style="margin:0; font-size:0.9rem;">${t('teacher_guide_p2p_step1', lang)}</p>
    <p class="section-subtitle" style="margin:0; font-size:0.9rem;">${t('teacher_guide_p2p_step2', lang)}</p>
  `;

  const voucherBox = document.createElement('div');
  voucherBox.className = 'sim-box';
  voucherBox.innerHTML = `
    <h3 class="section-title" style="font-size:1rem; color:var(--stem-amber);">${t('teacher_guide_voucher_title', lang)}</h3>
    <p class="section-subtitle" style="margin:0; font-size:0.9rem;">${t('teacher_guide_voucher_step1', lang)}</p>
    <p class="section-subtitle" style="margin:0; font-size:0.9rem;">${t('teacher_guide_voucher_step2', lang)}</p>
  `;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.id = 'teacher-guide-close-btn';
  closeBtn.className = 'btn btn-secondary btn-block';
  closeBtn.textContent = reopenSync ? `← ${t('back_btn', lang)}` : t('close_btn', lang);
  closeBtn.addEventListener('click', () => {
    playSfx('tap');
    stopSpeaking();
    if (reopenSync) openSyncModal();
    else closeModal();
  });

  card.append(header, intro, p2pBox, voucherBox, closeBtn);
  modalRoot.appendChild(card);
}

// ---------------- OFFLINE CONTENT SYNC MODAL (BOOKS, CARTOONS & CUSTOM MISSIONS) ----------------
async function openSyncModal() {
  const lang = getLanguage();
  playSfx('tap');
  modalRoot.innerHTML = '';
  modalRoot.classList.remove('hidden');

  const card = document.createElement('div');
  card.className = 'modal-card';

  const header = document.createElement('div');
  header.className = 'section-header';
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = `📚 ${t('sync_modal_title', lang)}`;
  header.appendChild(title);
  card.appendChild(header);

  // Configurable Content Server URL box
  const serverBox = document.createElement('div');
  serverBox.className = 'sim-box';

  const serverLabel = document.createElement('label');
  serverLabel.style.fontSize = '0.84rem';
  serverLabel.style.fontWeight = '700';
  serverLabel.style.color = 'var(--text-muted)';
  serverLabel.textContent = `🌐 ${t('sync_server_label', lang)}`;

  const serverInput = document.createElement('input');
  serverInput.type = 'url';
  serverInput.id = 'sync-server-input';
  serverInput.className = 'text-input';
  serverInput.style.minHeight = '44px';
  serverInput.style.fontSize = '0.9rem';
  serverInput.placeholder = t('sync_server_placeholder', lang);
  serverInput.value = getServerBaseUrl();

  const serverBtnRow = document.createElement('div');
  serverBtnRow.className = 'btn-row';

  const saveServerBtn = document.createElement('button');
  saveServerBtn.type = 'button';
  saveServerBtn.id = 'sync-server-save-btn';
  saveServerBtn.className = 'btn btn-primary';
  saveServerBtn.style.minHeight = '44px';
  saveServerBtn.style.fontSize = '0.86rem';
  saveServerBtn.textContent = t('sync_server_save', lang);
  saveServerBtn.addEventListener('click', () => {
    setServerBaseUrl(serverInput.value);
    openSyncModal();
  });

  const resetServerBtn = document.createElement('button');
  resetServerBtn.type = 'button';
  resetServerBtn.id = 'sync-server-reset-btn';
  resetServerBtn.className = 'btn btn-secondary';
  resetServerBtn.style.minHeight = '44px';
  resetServerBtn.style.fontSize = '0.86rem';
  resetServerBtn.textContent = t('sync_server_reset', lang);
  resetServerBtn.addEventListener('click', () => {
    resetServerBaseUrl();
    openSyncModal();
  });

  serverBtnRow.append(saveServerBtn, resetServerBtn);
  serverBox.append(serverLabel, serverInput, serverBtnRow);
  card.appendChild(serverBox);

  const activeBase = getServerBaseUrl();
  const [{ online, error, packs }, saved] = await Promise.all([fetchCatalog(activeBase), listSavedPacks()]);
  appState.savedPacks = saved;
  const savedMap = new Map(saved.map((p) => [p.id, p]));

  const hint = document.createElement('div');
  hint.className = `feedback-banner ${online ? 'info' : 'warn'}`;
  hint.textContent = online
    ? t('sync_online_hint', lang)
    : error
      ? t('sync_server_error', lang)
      : t('sync_offline_hint', lang);
  card.appendChild(hint);

  const storageIndicator = document.createElement('div');
  storageIndicator.id = 'sync-storage-indicator';
  storageIndicator.className = 'feedback-banner success';
  storageIndicator.style.fontWeight = '700';
  storageIndicator.textContent = formatOfflineStorageSummary(saved, lang);
  card.appendChild(storageIndicator);

  // Merge catalog + any saved packs if catalog unavailable
  const listItems = packs.length > 0 ? packs : saved;
  const listWrap = document.createElement('div');
  listWrap.style.display = 'flex';
  listWrap.style.flexDirection = 'column';
  listWrap.style.gap = '10px';

  listItems.forEach((pMeta) => {
    const isSaved = savedMap.has(pMeta.id);
    const pCard = document.createElement('div');
    pCard.className = 'sync-pack-card';
    pCard.setAttribute('data-sync-pack', pMeta.id);

    const typeLabel =
      pMeta.type === 'custom_mission'
        ? t('sync_type_custom', lang)
        : pMeta.type === 'cartoon'
          ? t('sync_type_cartoon', lang)
          : t('sync_type_storybook', lang);

    pCard.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <div style="font-weight:700;">${pMeta.icon || '📖'} ${pick(pMeta.title, lang)}</div>
        <span class="pack-origin-chip">${typeLabel} • ${pMeta.sizeKB || 4} KB</span>
      </div>
      <div style="font-size:0.86rem; color:var(--text-muted);">${pick(pMeta.description, lang)}</div>
    `;

    const btnRow = document.createElement('div');
    btnRow.className = 'btn-row';

    if (isSaved) {
      const savedPack = savedMap.get(pMeta.id);
      const hasUpdate = Boolean(
        pMeta.version &&
        savedPack &&
        String(pMeta.version).trim() !== String(savedPack.version || '').trim()
      );

      if (hasUpdate) {
        const updateBtn = document.createElement('button');
        updateBtn.type = 'button';
        updateBtn.className = 'btn btn-amber';
        updateBtn.style.minHeight = '44px';
        updateBtn.setAttribute('data-sync-update', pMeta.id);
        updateBtn.textContent = `⬆️ ${t('sync_update_btn', lang)} (v${pMeta.version})`;
        updateBtn.addEventListener('click', async () => {
          updateBtn.disabled = true;
          try {
            await downloadPack(pMeta, activeBase);
            playSfx('success');
            appState.savedPacks = await listSavedPacks();
            renderView({ allowAutoRead: false });
            openSyncModal();
          } catch {
            playSfx('alert');
            updateBtn.disabled = false;
          }
        });
        btnRow.appendChild(updateBtn);
      } else {
        const savedPill = document.createElement('span');
        savedPill.className = 'status-badge status-ready';
        savedPill.style.justifyContent = 'center';
        savedPill.textContent = t('sync_saved_badge', lang);
        btnRow.appendChild(savedPill);
      }

      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = `btn ${pMeta.type === 'custom_mission' ? 'btn-emerald' : 'btn-primary'}`;
      openBtn.style.minHeight = '44px';
      openBtn.textContent = pMeta.type === 'custom_mission'
        ? `🎮 ${t('sync_play_mission', lang)}`
        : `📖 ${t('sync_read_btn', lang)}`;
      openBtn.addEventListener('click', () => {
        playSfx('step');
        closeModal();
        const savedEntry = savedMap.get(pMeta.id);
        if (savedEntry && savedEntry.type === 'custom_mission') {
          launchCustomMission(savedEntry);
        } else {
          appState.view = 'reader';
          appState.readerPack = savedEntry;
          appState.readerPage = 0;
          appState.readerBubbleRevealed = false;
          renderView({ allowAutoRead: false });
        }
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger-soft';
      delBtn.setAttribute('data-sync-delete', pMeta.id);
      delBtn.textContent = t('sync_delete_btn', lang);
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playSfx('tap');
        openDeletePackConfirmModal(savedPack || pMeta, { reopenSync: true });
      });

      btnRow.append(openBtn, delBtn);
    } else {
      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'btn btn-amber btn-block';
      dlBtn.style.minHeight = '44px';
      dlBtn.textContent = `⬇️ ${t('sync_download_btn', lang)} (${pMeta.sizeKB || 4} KB)`;
      dlBtn.addEventListener('click', async () => {
        dlBtn.disabled = true;
        try {
          await downloadPack(pMeta, activeBase);
          playSfx('success');
          appState.savedPacks = await listSavedPacks();
          renderView({ allowAutoRead: false });
          openSyncModal();
        } catch {
          playSfx('alert');
          dlBtn.disabled = false;
        }
      });
      btnRow.appendChild(dlBtn);
    }

    pCard.appendChild(btnRow);
    listWrap.appendChild(pCard);
  });

  const guideBtn = document.createElement('button');
  guideBtn.type = 'button';
  guideBtn.id = 'sync-teacher-guide-btn';
  guideBtn.className = 'btn btn-secondary btn-block';
  guideBtn.textContent = t('teacher_guide_btn', lang);
  guideBtn.addEventListener('click', () => openTeacherGuideModal({ reopenSync: true }));

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn btn-secondary btn-block';
  closeBtn.textContent = t('close_btn', lang);
  closeBtn.addEventListener('click', () => {
    playSfx('tap');
    closeModal();
  });

  card.append(listWrap, guideBtn, closeBtn);
  modalRoot.appendChild(card);
}

function openDeletePackConfirmModal(pack, { reopenSync = false } = {}) {
  const lang = getLanguage();
  playSfx('tap');
  modalRoot.innerHTML = '';
  modalRoot.classList.remove('hidden');

  const card = document.createElement('div');
  card.className = 'modal-card';

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = `${pack.icon || '📦'} ${t('sync_delete_confirm_title', lang)}`;

  const packName = document.createElement('div');
  packName.style.fontWeight = '700';
  packName.style.color = 'var(--stem-cyan)';
  packName.textContent = pick(pack.title, lang);

  const desc = document.createElement('p');
  desc.className = 'section-subtitle';
  desc.style.margin = '0';
  desc.textContent = t('sync_delete_confirm_desc', lang);

  const btnRow = document.createElement('div');
  btnRow.className = 'btn-row';

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.id = 'delete-pack-cancel-btn';
  cancelBtn.className = 'btn btn-secondary';
  cancelBtn.textContent = t('sync_delete_cancel', lang);
  cancelBtn.addEventListener('click', () => {
    playSfx('tap');
    if (reopenSync) {
      openSyncModal();
    } else {
      closeModal();
    }
  });

  const confirmBtn = document.createElement('button');
  confirmBtn.type = 'button';
  confirmBtn.id = 'delete-pack-confirm-btn';
  confirmBtn.className = 'btn btn-coral';
  confirmBtn.textContent = t('sync_delete_confirm_ok', lang);
  confirmBtn.addEventListener('click', async () => {
    confirmBtn.disabled = true;
    playSfx('tap');
    await removeDownloadedPack(pack.id);
    appState.savedPacks = await listSavedPacks();
    renderView({ allowAutoRead: false });
    if (reopenSync) {
      openSyncModal();
    } else {
      closeModal();
    }
  });

  btnRow.append(cancelBtn, confirmBtn);
  card.append(title, packName, desc, btnRow);
  modalRoot.appendChild(card);
}

function openDeleteProfileModal(profile) {
  const lang = getLanguage();
  playSfx('tap');
  modalRoot.innerHTML = '';
  modalRoot.classList.remove('hidden');

  const card = document.createElement('div');
  card.className = 'modal-card';

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = `${profile.emoji} ${t('profile_delete_title', lang)}`;

  const desc = document.createElement('p');
  desc.className = 'section-subtitle';
  desc.textContent = t('profile_delete_desc', lang);

  const btnRow = document.createElement('div');
  btnRow.className = 'btn-row';

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.className = 'btn btn-secondary';
  cancelBtn.textContent = t('profile_cancel', lang);
  cancelBtn.addEventListener('click', () => {
    playSfx('tap');
    closeModal();
  });

  const confirmBtn = document.createElement('button');
  confirmBtn.type = 'button';
  confirmBtn.className = 'btn btn-coral';
  confirmBtn.textContent = t('profile_delete_confirm', lang);
  confirmBtn.addEventListener('click', () => {
    playSfx('alert');
    deleteProfile(profile.id);
    closeModal();
    renderView({ allowAutoRead: false });
  });

  btnRow.append(cancelBtn, confirmBtn);
  card.append(title, desc, btnRow);
  modalRoot.appendChild(card);
}

// ---------------- PROFILE PICKER ----------------
function renderProfilePicker(allowAutoRead = false) {
  const lang = getLanguage();
  const profiles = getProfiles();
  mainEl.innerHTML = '';

  const heroCard = document.createElement('section');
  heroCard.className = 'card card-accent-stem profile-hero';

  const heroRow = document.createElement('div');
  heroRow.className = 'section-header';
  heroRow.style.width = '100%';
  heroRow.style.alignItems = 'center';

  const titleWrap = document.createElement('div');
  titleWrap.style.textAlign = 'left';

  const h1 = document.createElement('h1');
  h1.className = 'section-title';
  h1.textContent = t('profile_welcome_title', lang);

  const sub = document.createElement('p');
  sub.className = 'section-subtitle';
  sub.textContent = t('profile_welcome_sub', lang);

  titleWrap.append(h1, sub);
  const heroSpeak = makeSpeakButton(
    'profile_welcome',
    `${t('profile_welcome_title', lang)}. ${t('profile_welcome_sub', lang)}`
  );
  heroRow.append(titleWrap, heroSpeak);
  heroCard.appendChild(heroRow);
  mainEl.appendChild(heroCard);

  if (allowAutoRead) {
    maybeAutoRead('profile_welcome', `${t('profile_welcome_title', lang)}. ${t('profile_welcome_sub', lang)}`, heroSpeak);
  }

  if (profiles.length > 0) {
    const existingCard = document.createElement('section');
    existingCard.className = 'card';

    const exTitle = document.createElement('h2');
    exTitle.className = 'section-title';
    exTitle.style.fontSize = '1.1rem';
    exTitle.style.marginBottom = '12px';
    exTitle.textContent = t('profile_existing_title', lang);
    existingCard.appendChild(exTitle);

    const grid = document.createElement('div');
    grid.className = 'profile-grid';

    profiles.forEach((prof) => {
      const cardBtn = document.createElement('div');
      cardBtn.className = 'profile-card';
      cardBtn.setAttribute('role', 'button');
      cardBtn.setAttribute('tabindex', '0');

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'profile-delete-btn';
      delBtn.textContent = '✕';
      delBtn.setAttribute('aria-label', t('profile_delete_confirm', lang));
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openDeleteProfileModal(prof);
      });

      const avatarSpan = document.createElement('span');
      avatarSpan.className = 'profile-avatar-lg';
      avatarSpan.textContent = prof.emoji;

      const nameSpan = document.createElement('span');
      nameSpan.className = 'profile-name';
      nameSpan.textContent = getProfileDisplayName(prof, lang);

      const rankSpan = document.createElement('span');
      rankSpan.className = 'profile-rank-chip';
      rankSpan.textContent = `${t(getProfileRankKey(prof), lang)} • ⭐ ${prof.dreamStars || 0}`;

      const selectProfile = () => {
        playSfx('success');
        stopSpeaking();
        setActiveProfile(prof.id);
        appState.view = 'hub';
        renderView({ allowAutoRead: true });
      };

      cardBtn.addEventListener('click', selectProfile);
      cardBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectProfile();
        }
      });

      cardBtn.append(delBtn, avatarSpan, nameSpan, rankSpan);
      grid.appendChild(cardBtn);
    });

    existingCard.appendChild(grid);
    mainEl.appendChild(existingCard);
  }

  const createCard = document.createElement('section');
  createCard.className = 'card';

  const createTitle = document.createElement('h2');
  createTitle.className = 'section-title';
  createTitle.style.fontSize = '1.1rem';
  createTitle.textContent = t('profile_create_title', lang);

  const chooseLabel = document.createElement('p');
  chooseLabel.className = 'section-subtitle';
  chooseLabel.style.marginBottom = '10px';
  chooseLabel.textContent = t('profile_choose_avatar', lang);

  const avatarGrid = document.createElement('div');
  avatarGrid.className = 'avatar-picker-grid';

  AVATAR_OPTIONS.forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `avatar-option-btn ${appState.selectedAvatar === opt.id ? 'selected' : ''}`;
    btn.innerHTML = `
      <span class="avatar-option-emoji" aria-hidden="true">${opt.emoji}</span>
      <span class="avatar-option-label">${t(opt.labelKey, lang)}</span>
    `;
    btn.addEventListener('click', () => {
      playSfx('tap');
      appState.selectedAvatar = opt.id;
      avatarGrid.querySelectorAll('.avatar-option-btn').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
    avatarGrid.appendChild(btn);
  });

  const nameLabel = document.createElement('label');
  nameLabel.style.display = 'block';
  nameLabel.style.marginTop = '14px';
  nameLabel.style.marginBottom = '6px';
  nameLabel.style.fontSize = '0.92rem';
  nameLabel.style.color = 'var(--text-muted)';
  nameLabel.textContent = t('profile_name_label', lang);

  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.className = 'text-input';
  nameInput.maxLength = 18;
  nameInput.placeholder = t('profile_name_placeholder', lang);
  nameInput.value = appState.draftName;
  nameInput.addEventListener('input', (e) => {
    appState.draftName = e.target.value;
  });

  const startBtn = document.createElement('button');
  startBtn.type = 'button';
  startBtn.className = 'btn btn-primary btn-block';
  startBtn.style.marginTop = '14px';
  startBtn.textContent = t('profile_start_btn', lang);
  startBtn.addEventListener('click', () => {
    playSfx('success');
    stopSpeaking();
    createProfile(appState.selectedAvatar, appState.draftName);
    appState.draftName = '';
    appState.view = 'hub';
    renderView({ allowAutoRead: true });
  });

  createCard.append(createTitle, chooseLabel, avatarGrid, nameLabel, nameInput, startBtn);
  mainEl.appendChild(createCard);
}

// ---------------- HOME HUB (30-MISSION MAP + SNACK SHOP + SYNC + P2P) ----------------
function renderHomeHub(allowAutoRead = false) {
  const lang = getLanguage();
  const profile = getActiveProfile();
  if (!profile) {
    appState.view = 'profiles';
    renderProfilePicker(allowAutoRead);
    return;
  }

  mainEl.innerHTML = '';
  const displayName = getProfileDisplayName(profile, lang);
  const rankText = t(getProfileRankKey(profile), lang);
  const unlockedIds = getUnlockedMissionIds(profile);
  const unlockedCount = unlockedIds.length;

  // Welcome Header Card with Dream Stars & Owned Snacks
  const welcomeCard = document.createElement('section');
  welcomeCard.className = 'card hub-welcome-card';

  const userInfo = document.createElement('div');
  userInfo.className = 'hub-user-info';

  const avatarBadge = document.createElement('div');
  avatarBadge.className = 'hub-avatar-badge';
  avatarBadge.textContent = profile.emoji;

  const textCol = document.createElement('div');
  const h1 = document.createElement('h1');
  h1.className = 'section-title';
  h1.textContent = `${t('hub_greeting', lang)}, ${displayName}!`;

  const sub = document.createElement('p');
  sub.className = 'section-subtitle';
  sub.textContent = t('hub_subtitle', lang);

  const pillsRow = document.createElement('div');
  pillsRow.style.display = 'flex';
  pillsRow.style.flexWrap = 'wrap';
  pillsRow.style.gap = '6px';
  pillsRow.style.marginTop = '6px';

  const rankPill = document.createElement('span');
  rankPill.className = 'rank-pill';
  rankPill.style.marginTop = '0';
  rankPill.textContent = `🏅 ${rankText}`;

  const starsPill = document.createElement('span');
  starsPill.className = 'rank-pill';
  starsPill.style.marginTop = '0';
  starsPill.style.color = '#FACC15';
  starsPill.textContent = `⭐ ${profile.dreamStars || 0} ${t('dream_stars_label', lang)}`;

  const heartPill = document.createElement('span');
  heartPill.className = 'rank-pill';
  heartPill.style.marginTop = '0';
  heartPill.style.color = 'var(--humanity-coral)';
  heartPill.style.borderColor = 'rgba(251, 113, 133, 0.35)';
  heartPill.style.background = 'rgba(251, 113, 133, 0.12)';
  heartPill.textContent = `💗 ${profile.heartPoints || 0}`;

  pillsRow.append(rankPill, starsPill, heartPill);

  // Owned snacks preview if any
  const snackSummary = SNACK_CATALOG
    .filter((s) => (profile.snacksOwned?.[s.id] || 0) > 0)
    .map((s) => `${s.icon}×${profile.snacksOwned[s.id]}`)
    .join(' ');
  if (snackSummary) {
    const tray = document.createElement('div');
    tray.style.fontSize = '0.84rem';
    tray.style.marginTop = '6px';
    tray.style.color = 'var(--humanity-emerald)';
    tray.textContent = `${t('snack_owned_label', lang)}: ${snackSummary}`;
    textCol.append(h1, sub, pillsRow, tray);
  } else {
    textCol.append(h1, sub, pillsRow);
  }

  userInfo.append(avatarBadge, textCol);

  const hubSpeak = makeSpeakButton(
    'hub_welcome',
    `${t('hub_greeting', lang)} ${displayName}. ${t('hub_subtitle', lang)}`
  );
  welcomeCard.append(userInfo, hubSpeak);
  mainEl.appendChild(welcomeCard);

  if (allowAutoRead) {
    maybeAutoRead('hub_welcome', `${t('hub_greeting', lang)} ${displayName}. ${t('hub_subtitle', lang)}`, hubSpeak);
  }

  // Quick Ecosystem Actions Bar: Snack Shop, P2P Share Hub, Get New Packs
  const actionsBar = document.createElement('div');
  actionsBar.className = 'hub-actions-bar';

  const snackBtn = document.createElement('button');
  snackBtn.type = 'button';
  snackBtn.id = 'open-snack-shop-btn';
  snackBtn.className = 'btn btn-amber';
  snackBtn.textContent = `🛒 ${t('snack_shop_btn', lang)} (${profile.dreamStars || 0} ⭐)`;
  snackBtn.addEventListener('click', () => openSnackShopModal('canteen'));

  const p2pBtn = document.createElement('button');
  p2pBtn.type = 'button';
  p2pBtn.id = 'open-p2p-share-btn';
  p2pBtn.className = 'btn btn-secondary';
  p2pBtn.textContent = `📡 ${t('hub_p2p_open_btn', lang)} (${unlockedCount}/30)`;
  p2pBtn.addEventListener('click', () => openP2PShareModal());

  const syncBtn = document.createElement('button');
  syncBtn.type = 'button';
  syncBtn.id = 'open-sync-btn';
  syncBtn.className = 'btn btn-primary';
  syncBtn.textContent = `📚 ${t('sync_open_btn', lang)}`;
  syncBtn.addEventListener('click', openSyncModal);

  actionsBar.append(snackBtn, p2pBtn, syncBtn);
  mainEl.appendChild(actionsBar);

  // Saved Offline Library cards (with compact red Delete button; built-in 30 missions stay protected)
  if (appState.savedPacks.length > 0) {
    const libSection = document.createElement('section');
    libSection.style.display = 'flex';
    libSection.style.flexDirection = 'column';
    libSection.style.gap = '10px';

    const libHead = document.createElement('div');
    libHead.className = 'missions-toolbar';

    const libTitle = document.createElement('h2');
    libTitle.className = 'section-title';
    libTitle.style.fontSize = '1.08rem';
    libTitle.textContent = `📖 ${t('sync_saved_badge', lang)}`;

    const libStoragePill = document.createElement('span');
    libStoragePill.id = 'hub-offline-storage-pill';
    libStoragePill.className = 'unlocked-pill';
    libStoragePill.textContent = formatOfflineStorageSummary(appState.savedPacks, lang);

    libHead.append(libTitle, libStoragePill);

    const libGrid = document.createElement('div');
    libGrid.className = 'missions-grid';

    appState.savedPacks.forEach((sp) => {
      const isCustom = sp.type === 'custom_mission';
      const isDone = isCustom && Boolean(profile.completedMissions?.[sp.id]);
      const typeLabel = isCustom
        ? t('sync_type_custom', lang)
        : sp.type === 'cartoon'
          ? t('sync_type_cartoon', lang)
          : t('sync_type_storybook', lang);

      const pCard = document.createElement('article');
      pCard.className = `mission-card ${isDone ? 'completed' : ''}`;
      pCard.setAttribute('data-saved-pack-card', sp.id);
      pCard.style.cursor = 'pointer';

      const launchSaved = () => {
        playSfx('step');
        if (isCustom) {
          launchCustomMission(sp);
        } else {
          appState.view = 'reader';
          appState.readerPack = sp;
          appState.readerPage = 0;
          appState.readerBubbleRevealed = false;
          renderView({ allowAutoRead: false });
        }
      };
      pCard.addEventListener('click', launchSaved);

      const head = document.createElement('div');
      head.className = 'downloaded-card-head';

      const originChip = document.createElement('span');
      originChip.className = 'pack-origin-chip friend';
      originChip.textContent = typeLabel;

      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'downloaded-card-actions';

      const shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.className = 'btn btn-share-soft btn-delete-compact';
      shareBtn.setAttribute('data-hub-share-pack', sp.id);
      shareBtn.textContent = t('relay_share_compact_btn', lang);
      shareBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        playSfx('tap');
        try {
          const out = await exportPackBundle(sp.id, lang);
          if (out && out.ok) {
            playSfx('success');
          }
        } catch {
          playSfx('alert');
        }
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger-soft btn-delete-compact';
      delBtn.setAttribute('data-hub-delete-pack', sp.id);
      delBtn.textContent = t('sync_delete_btn', lang);
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playSfx('tap');
        openDeletePackConfirmModal(sp, { reopenSync: false });
      });

      actionsWrap.append(shareBtn, delBtn);
      head.append(originChip, actionsWrap);

      const topRow = document.createElement('div');
      topRow.className = 'mission-card-top';
      topRow.innerHTML = `
        <div class="mission-art" style="font-size:2.2rem;">${sp.icon || '📖'}</div>
        <div class="mission-meta">
          <h3 class="mission-title">${pick(sp.title, lang)}${isDone ? ' ✓' : ''}</h3>
          <p class="mission-desc">${pick(sp.description, lang)}</p>
        </div>
      `;

      const launchBtn = document.createElement('button');
      launchBtn.type = 'button';
      launchBtn.className = `btn btn-block ${isCustom ? (isDone ? 'btn-emerald' : 'btn-amber') : 'btn-primary'}`;
      launchBtn.setAttribute('data-saved-pack-btn', sp.id);
      launchBtn.textContent = isCustom
        ? `🎮 ${t('sync_play_mission', lang)}${isDone ? ' ✓' : ''}`
        : `📖 ${t('sync_read_btn', lang)}`;
      launchBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        launchSaved();
      });

      pCard.append(head, topRow, launchBtn);
      libGrid.appendChild(pCard);
    });

    libSection.append(libHead, libGrid);
    mainEl.appendChild(libSection);
  }

  // Mind + Heart Badges Showcase (compact summary + earned badges)
  const badgesCard = document.createElement('section');
  badgesCard.className = 'card';

  const badgesHeader = document.createElement('div');
  badgesHeader.className = 'section-header';
  badgesHeader.style.marginBottom = '10px';
  const badgesTitle = document.createElement('h2');
  badgesTitle.className = 'section-title';
  badgesTitle.style.fontSize = '1.05rem';
  badgesTitle.textContent = `${t('hub_mind_heart_title', lang)} (${(profile.stemBadges || []).length}/30 • ${(profile.humanityBadges || []).length}/30)`;
  badgesHeader.appendChild(badgesTitle);
  badgesCard.appendChild(badgesHeader);

  const split = document.createElement('div');
  split.className = 'badges-split';

  const stemCol = document.createElement('div');
  stemCol.className = 'badge-column';
  stemCol.innerHTML = `<h3 class="badge-col-title stem">🔬 ${t('hub_stem_col', lang)}</h3>`;
  const stemList = document.createElement('div');
  stemList.className = 'badge-grid-compact';
  const unlockedMissionsList = MISSIONS.filter((m) => unlockedIds.includes(m.id));
  const builtinStemIds = new Set(MISSIONS.map((m) => m.stemBadge.id));
  const customEarnedStem = (profile.stemBadges || [])
    .filter((id) => !builtinStemIds.has(id) && profile.customBadges?.[id])
    .map((id) => ({ id, ...profile.customBadges[id] }));

  // Ensure earned badges always appear first
  const sortedStem = [...unlockedMissionsList].sort((a, b) => {
    const ae = (profile.stemBadges || []).includes(a.stemBadge.id) ? 0 : 1;
    const be = (profile.stemBadges || []).includes(b.stemBadge.id) ? 0 : 1;
    return ae - be;
  }).slice(0, Math.max(6, (profile.stemBadges || []).length));

  customEarnedStem.forEach((cb) => {
    const chip = document.createElement('div');
    chip.className = 'badge-chip earned';
    chip.innerHTML = `<span>${cb.icon || '⚡'}</span><span>${pick(cb, lang)}</span>`;
    stemList.appendChild(chip);
  });

  sortedStem.forEach((m) => {
    const earned = (profile.stemBadges || []).includes(m.stemBadge.id);
    const chip = document.createElement('div');
    chip.className = `badge-chip ${earned ? 'earned' : ''}`;
    chip.innerHTML = `<span>${earned ? m.stemBadge.icon : '🔒'}</span><span>${pick(m.stemBadge, lang)}</span>`;
    stemList.appendChild(chip);
  });
  stemCol.appendChild(stemList);

  const humCol = document.createElement('div');
  humCol.className = 'badge-column';
  humCol.innerHTML = `<h3 class="badge-col-title humanity">💛 ${t('hub_humanity_col', lang)}</h3>`;
  const humList = document.createElement('div');
  humList.className = 'badge-grid-compact';
  const builtinHumIds = new Set(MISSIONS.map((m) => m.humanityBadge.id));
  const customEarnedHum = (profile.humanityBadges || [])
    .filter((id) => !builtinHumIds.has(id) && profile.customBadges?.[id])
    .map((id) => ({ id, ...profile.customBadges[id] }));

  customEarnedHum.forEach((cb) => {
    const chip = document.createElement('div');
    chip.className = 'badge-chip earned';
    chip.innerHTML = `<span>${cb.icon || '💛'}</span><span>${pick(cb, lang)}</span>`;
    humList.appendChild(chip);
  });

  const sortedHum = [...unlockedMissionsList].sort((a, b) => {
    const ae = (profile.humanityBadges || []).includes(a.humanityBadge.id) ? 0 : 1;
    const be = (profile.humanityBadges || []).includes(b.humanityBadge.id) ? 0 : 1;
    return ae - be;
  }).slice(0, Math.max(6, (profile.humanityBadges || []).length));

  sortedHum.forEach((m) => {
    const earned = (profile.humanityBadges || []).includes(m.humanityBadge.id);
    const chip = document.createElement('div');
    chip.className = `badge-chip ${earned ? 'earned' : ''}`;
    chip.innerHTML = `<span>${earned ? m.humanityBadge.icon : '🔒'}</span><span>${pick(m.humanityBadge, lang)}</span>`;
    humList.appendChild(chip);
  });
  humCol.appendChild(humList);

  split.append(stemCol, humCol);
  badgesCard.appendChild(split);
  mainEl.appendChild(badgesCard);

  // Missions Toolbar: Heading + X / 30 Unlocked Pill + Filter Tabs
  const toolbar = document.createElement('div');
  toolbar.className = 'missions-toolbar';

  const titleAndCounter = document.createElement('div');
  titleAndCounter.style.display = 'flex';
  titleAndCounter.style.alignItems = 'center';
  titleAndCounter.style.gap = '10px';
  titleAndCounter.style.flexWrap = 'wrap';

  const missionsHeading = document.createElement('h2');
  missionsHeading.className = 'section-title';
  missionsHeading.style.fontSize = '1.14rem';
  missionsHeading.textContent = t('hub_missions_header', lang);

  const unlockedPill = document.createElement('span');
  unlockedPill.className = 'unlocked-pill';
  unlockedPill.id = 'hub-unlocked-counter';
  unlockedPill.textContent = `${unlockedCount} / 30 ${t('hub_unlocked_counter', lang)}`;

  titleAndCounter.append(missionsHeading, unlockedPill);

  const filterTabs = document.createElement('div');
  filterTabs.className = 'filter-tabs';
  [
    { id: 'all', labelKey: 'filter_all' },
    { id: 'mine', labelKey: 'filter_mine' },
    { id: 'friends', labelKey: 'filter_friends' },
    { id: 'completed', labelKey: 'filter_completed' }
  ].forEach((tab) => {
    const tb = document.createElement('button');
    tb.type = 'button';
    tb.className = `filter-tab ${appState.missionFilter === tab.id ? 'active' : ''}`;
    tb.setAttribute('data-filter-tab', tab.id);
    tb.textContent = t(tab.labelKey, lang);
    tb.addEventListener('click', () => {
      playSfx('tap');
      appState.missionFilter = tab.id;
      renderView({ allowAutoRead: false });
    });
    filterTabs.appendChild(tb);
  });

  toolbar.append(titleAndCounter, filterTabs);
  mainEl.appendChild(toolbar);

  // Filter Unlocked Missions
  const filteredMissions = unlockedMissionsList.filter((m) => {
    const isMine = (profile.personalMissionIds || []).includes(m.id);
    const isFriend = (profile.friendMissionIds || []).includes(m.id);
    const isCompleted = Boolean(profile.completedMissions?.[m.id]);
    if (appState.missionFilter === 'mine') return isMine;
    if (appState.missionFilter === 'friends') return isFriend;
    if (appState.missionFilter === 'completed') return isCompleted;
    return true;
  });

  if (filteredMissions.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'feedback-banner info';
    empty.textContent = t('hub_empty_filter', lang);
    mainEl.appendChild(empty);
  } else {
    const missionsGrid = document.createElement('div');
    missionsGrid.className = 'missions-grid';

    filteredMissions.forEach((m) => {
      const stemDone = (profile.stemBadges || []).includes(m.stemBadge.id);
      const humDone = (profile.humanityBadges || []).includes(m.humanityBadge.id);
      const allDone = stemDone && humDone;
      const isFriend = (profile.friendMissionIds || []).includes(m.id);

      const card = document.createElement('article');
      card.className = `mission-card ${allDone ? 'completed' : ''}`;
      card.setAttribute('data-mission-card', m.id);

      const topRow = document.createElement('div');
      topRow.className = 'mission-card-top';

      const art = document.createElement('div');
      art.className = 'mission-art';
      art.innerHTML = m.artSvg;

      const meta = document.createElement('div');
      meta.className = 'mission-meta';

      const originChip = document.createElement('span');
      originChip.className = `pack-origin-chip ${isFriend ? 'friend' : ''}`;
      originChip.textContent = `#${m.number} • ${isFriend ? t('hub_friend_badge', lang) : t('hub_my_10_badge', lang)}`;

      const title = document.createElement('h3');
      title.className = 'mission-title';
      title.style.marginTop = '4px';
      title.textContent = pick(m.title, lang);

      const desc = document.createElement('p');
      desc.className = 'mission-desc';
      desc.textContent = pick(m.tagline, lang);

      const stars = document.createElement('div');
      stars.className = 'mission-stars';
      stars.innerHTML = `
        <span class="star-pill ${stemDone ? 'stem-done' : ''}">${stemDone ? '★' : '☆'} ${t('hub_stem_star', lang)}</span>
        <span class="star-pill ${humDone ? 'humanity-done' : ''}">${humDone ? '♥' : '♡'} ${t('hub_humanity_star', lang)}</span>
      `;

      meta.append(originChip, title, desc, stars);
      const speakBtn = makeSpeakButton(
        `mission_card_${m.id}`,
        `${pick(m.title, lang)}. ${pick(m.tagline, lang)}`
      );

      topRow.append(art, meta, speakBtn);

      const actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      actionBtn.className = `btn btn-block ${allDone ? 'btn-emerald' : 'btn-primary'}`;
      actionBtn.textContent = allDone ? t('hub_replay_mission', lang) : t('hub_start_mission', lang);
      actionBtn.addEventListener('click', () => {
        playSfx('step');
        stopSpeaking();
        appState.view = 'mission';
        appState.activeMissionId = m.id;
        appState.missionState = m.createState();
        renderView({ allowAutoRead: true });
      });

      card.append(topRow, actionBtn);
      missionsGrid.appendChild(card);
    });

    mainEl.appendChild(missionsGrid);
  }

  // Personal 10-Mission Limit Enforcement Banner (when < 30 unlocked)
  if (unlockedCount < 30) {
    const limitCard = document.createElement('section');
    limitCard.className = 'card card-accent-humanity';
    limitCard.innerHTML = `
      <div class="section-header">
        <div>
          <h3 class="section-title" style="font-size:1.05rem;">🤝 ${t('hub_p2p_cta_title', lang)}</h3>
          <p class="section-subtitle">${t('hub_p2p_cta_desc', lang)}</p>
        </div>
      </div>
    `;
    const openShareBtn = document.createElement('button');
    openShareBtn.type = 'button';
    openShareBtn.className = 'btn btn-amber btn-block';
    openShareBtn.style.marginTop = '12px';
    openShareBtn.textContent = `📡 ${t('hub_p2p_open_btn', lang)}`;
    openShareBtn.addEventListener('click', () => openP2PShareModal());
    limitCard.appendChild(openShareBtn);
    mainEl.appendChild(limitCard);
  }

  // Teacher & Facilitator Quick-Guide Footer Button (>= 48px touch target)
  const guideFooter = document.createElement('div');
  guideFooter.className = 'footer-actions';
  const hubGuideBtn = document.createElement('button');
  hubGuideBtn.type = 'button';
  hubGuideBtn.id = 'hub-teacher-guide-btn';
  hubGuideBtn.className = 'btn btn-secondary';
  hubGuideBtn.textContent = t('teacher_guide_btn', lang);
  hubGuideBtn.addEventListener('click', () => openTeacherGuideModal({ reopenSync: false }));
  guideFooter.appendChild(hubGuideBtn);
  mainEl.appendChild(guideFooter);
}

// ---------------- MISSION SHELL HELPERS (FOR CUSTOM MISSIONS 1–3 & ENGINES 4–30) ----------------
function buildMissionUiHelpers(ctxBase) {
  return {
    renderStageBar(container, stageIndex, stageLabelKey) {
      const top = document.createElement('div');
      top.className = 'mission-topbar';

      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'btn btn-ghost';
      backBtn.style.minHeight = '48px';
      backBtn.style.padding = '8px 12px';
      backBtn.style.fontSize = '0.9rem';
      backBtn.textContent = `← ${ctxBase.t('back_home')}`;
      backBtn.addEventListener('click', () => {
        ctxBase.playSfx('tap');
        ctxBase.exitToHub();
      });

      const pips = document.createElement('div');
      pips.className = 'stage-progress';
      pips.setAttribute('aria-label', ctxBase.t(stageLabelKey));
      for (let i = 0; i < 4; i++) {
        const pip = document.createElement('span');
        pip.className = `stage-pip ${i < stageIndex ? 'done' : i === stageIndex ? 'active' : ''}`;
        pips.appendChild(pip);
      }

      top.append(backBtn, pips);
      container.appendChild(top);
    },

    renderStoryStage({ container, cards, state, audioPrefix, onFinish }) {
      this.renderStageBar(container, 0, 'stage_story');
      const idx = state.storyIndex || 0;
      const cardData = cards[idx];

      const card = document.createElement('section');
      card.className = 'card card-accent-stem';

      const badge = document.createElement('div');
      badge.className = 'rank-pill';
      badge.style.marginBottom = '10px';
      badge.textContent = `${ctxBase.t('stage_story')} • ${ctxBase.t('story_card_label')} ${idx + 1}/${cards.length}`;

      const illu = document.createElement('div');
      illu.className = 'story-illustration';
      illu.innerHTML = cardData.svg;

      const header = document.createElement('div');
      header.className = 'section-header';
      header.style.marginTop = '14px';

      const title = document.createElement('h2');
      title.className = 'section-title';
      title.textContent = ctxBase.t(cardData.titleKey);

      const fullText = `${ctxBase.t(cardData.titleKey)}. ${ctxBase.t(cardData.textKey)}`;
      const audioKey = `${audioPrefix}_intro_${idx + 1}`;
      const speakBtn = ctxBase.makeSpeakButton(audioKey, fullText);
      header.append(title, speakBtn);

      const body = document.createElement('p');
      body.className = 'section-subtitle';
      body.style.fontSize = '1rem';
      body.style.marginTop = '8px';
      body.textContent = ctxBase.t(cardData.textKey);

      const navRow = document.createElement('div');
      navRow.className = 'btn-row';
      navRow.style.marginTop = '16px';

      if (idx > 0) {
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'btn btn-secondary';
        prevBtn.textContent = `← ${ctxBase.t('back_btn')}`;
        prevBtn.addEventListener('click', () => {
          ctxBase.playSfx('tap');
          ctxBase.stopSpeaking();
          state.storyIndex = idx - 1;
          ctxBase.rerender({ allowAutoRead: true });
        });
        navRow.appendChild(prevBtn);
      }

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'btn btn-primary';
      nextBtn.textContent = `${ctxBase.t('next_btn')} →`;
      nextBtn.addEventListener('click', () => {
        ctxBase.playSfx('step');
        ctxBase.stopSpeaking();
        if (idx + 1 < cards.length) {
          state.storyIndex = idx + 1;
          ctxBase.rerender({ allowAutoRead: true });
        } else {
          onFinish();
        }
      });
      navRow.appendChild(nextBtn);

      card.append(badge, illu, header, body, navRow);
      container.appendChild(card);

      if (ctxBase.allowAutoRead) {
        ctxBase.maybeAutoRead(audioKey, fullText, speakBtn);
      }
    },

    renderHumanityStage({ container, titleKey, storyKey, sceneSvg, choices, state, audioPrefix, onFinish }) {
      this.renderStageBar(container, 2, 'stage_humanity');

      const card = document.createElement('section');
      card.className = 'card card-accent-humanity';

      const pill = document.createElement('div');
      pill.className = 'rank-pill';
      pill.style.marginBottom = '10px';
      pill.style.color = 'var(--humanity-coral)';
      pill.style.borderColor = 'rgba(251, 113, 133, 0.45)';
      pill.style.background = 'rgba(251, 113, 133, 0.12)';
      pill.textContent = `💛 ${ctxBase.t('stage_humanity')}`;

      const selected = choices.find((c) => c.id === state.humanityChoice);

      const illu = document.createElement('div');
      illu.className = 'story-illustration';
      illu.innerHTML = selected && selected.conseqSvg ? selected.conseqSvg : sceneSvg;

      card.append(pill, illu);

      if (!selected) {
        const header = document.createElement('div');
        header.className = 'section-header';
        header.style.marginTop = '14px';

        const title = document.createElement('h2');
        title.className = 'section-title';
        title.textContent = ctxBase.t(titleKey);

        const storyAudioText = `${ctxBase.t(titleKey)}. ${ctxBase.t(storyKey)}`;
        const speakBtn = ctxBase.makeSpeakButton(`${audioPrefix}_hum_prompt`, storyAudioText);
        header.append(title, speakBtn);

        const story = document.createElement('p');
        story.className = 'section-subtitle';
        story.style.marginTop = '8px';
        story.textContent = ctxBase.t(storyKey);

        const choiceList = document.createElement('div');
        choiceList.className = 'choice-list';
        choiceList.style.marginTop = '14px';

        choices.forEach((choice) => {
          const row = document.createElement('div');
          row.className = 'choice-item';

          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'choice-btn';
          btn.setAttribute('data-choice-id', choice.id);
          btn.innerHTML = `<span class="choice-emoji" aria-hidden="true">${choice.emoji}</span><span>${ctxBase.t(choice.labelKey)}</span>`;
          btn.addEventListener('click', () => {
            ctxBase.playSfx(choice.isRecommended ? 'success' : 'step');
            ctxBase.stopSpeaking();
            state.humanityChoice = choice.id;
            ctxBase.rerender({ allowAutoRead: true });
          });

          const cSpeak = ctxBase.makeSpeakButton(`${audioPrefix}_choice_${choice.id}`, ctxBase.t(choice.labelKey));
          row.append(btn, cSpeak);
          choiceList.appendChild(row);
        });

        card.append(header, story, choiceList);
        if (ctxBase.allowAutoRead) {
          ctxBase.maybeAutoRead(`${audioPrefix}_hum_prompt`, storyAudioText, speakBtn);
        }
      } else {
        const header = document.createElement('div');
        header.className = 'section-header';
        header.style.marginTop = '14px';

        const title = document.createElement('h2');
        title.className = 'section-title';
        title.textContent = `${selected.emoji} ${ctxBase.t(selected.labelKey)}`;

        const conseqText = ctxBase.t(selected.conseqKey);
        const speakBtn = ctxBase.makeSpeakButton(`${audioPrefix}_conseq_${selected.id}`, conseqText);
        header.append(title, speakBtn);

        const banner = document.createElement('div');
        banner.className = `feedback-banner ${selected.isRecommended ? 'success' : 'info'}`;
        banner.style.marginTop = '12px';
        banner.textContent = conseqText;

        const btnRow = document.createElement('div');
        btnRow.className = 'btn-row';
        btnRow.style.marginTop = '16px';

        const rethinkBtn = document.createElement('button');
        rethinkBtn.type = 'button';
        rethinkBtn.className = 'btn btn-secondary';
        rethinkBtn.textContent = ctxBase.t('solar_rethink_btn');
        rethinkBtn.addEventListener('click', () => {
          ctxBase.playSfx('tap');
          ctxBase.stopSpeaking();
          state.humanityChoice = null;
          ctxBase.rerender({ allowAutoRead: false });
        });

        const rewardBtn = document.createElement('button');
        rewardBtn.type = 'button';
        rewardBtn.className = 'btn btn-emerald';
        rewardBtn.textContent = `${ctxBase.t('solar_continue_reward')} →`;
        rewardBtn.addEventListener('click', () => {
          ctxBase.playSfx('celebrate');
          ctxBase.stopSpeaking();
          onFinish();
        });

        btnRow.append(rethinkBtn, rewardBtn);
        card.append(header, banner, btnRow);

        if (ctxBase.allowAutoRead) {
          ctxBase.maybeAutoRead(`${audioPrefix}_conseq_${selected.id}`, conseqText, speakBtn);
        }
      }

      container.appendChild(card);
    },

    renderRewardStage({ container, titleKey, takeawayKey, stemBadge, humanityBadge, audioPrefix }) {
      this.renderStageBar(container, 3, 'stage_reward');
      const updatedProfile = getActiveProfile() || ctxBase.profile;
      const rankText = ctxBase.t(getProfileRankKey(updatedProfile));

      const card = document.createElement('section');
      card.className = 'card card-accent-emerald';

      const header = document.createElement('div');
      header.className = 'section-header';

      const title = document.createElement('h2');
      title.className = 'section-title';
      title.textContent = `🎉 ${ctxBase.t(titleKey)}`;

      const fullAudio = `${ctxBase.t(titleKey)}. ${ctxBase.t(takeawayKey)}`;
      const speakBtn = ctxBase.makeSpeakButton(`${audioPrefix}_reward`, fullAudio);
      header.append(title, speakBtn);

      const badgesRow = document.createElement('div');
      badgesRow.className = 'reward-badges-row';
      badgesRow.style.marginTop = '14px';

      badgesRow.innerHTML = `
        <div class="reward-badge-card stem">
          <div style="font-size:2.2rem;">${stemBadge.icon}</div>
          <div style="font-size:0.78rem; color:var(--stem-cyan); font-weight:700;">${ctxBase.t('reward_stem_label')}</div>
          <div style="font-size:1.05rem; font-weight:700;">${ctxBase.t(stemBadge.labelKey)}</div>
        </div>
        <div class="reward-badge-card humanity">
          <div style="font-size:2.2rem;">${humanityBadge.icon}</div>
          <div style="font-size:0.78rem; color:var(--humanity-coral); font-weight:700;">${ctxBase.t('reward_humanity_label')}</div>
          <div style="font-size:1.05rem; font-weight:700;">${ctxBase.t(humanityBadge.labelKey)}</div>
        </div>
      `;

      const rankBanner = document.createElement('div');
      rankBanner.className = 'feedback-banner info';
      rankBanner.style.marginTop = '14px';
      rankBanner.style.justifyContent = 'center';
      rankBanner.style.fontWeight = '700';
      rankBanner.textContent = `⭐ +10 ${ctxBase.t('dream_stars_label')} • 🏅 ${ctxBase.t('reward_rank_now')}: ${rankText}`;

      const takeaway = document.createElement('div');
      takeaway.className = 'feedback-banner success';
      takeaway.style.marginTop = '12px';
      takeaway.textContent = ctxBase.t(takeawayKey);

      const homeBtn = document.createElement('button');
      homeBtn.type = 'button';
      homeBtn.className = 'btn btn-primary btn-block';
      homeBtn.style.marginTop = '16px';
      homeBtn.textContent = ctxBase.t('reward_back_hub');
      homeBtn.addEventListener('click', () => {
        ctxBase.playSfx('tap');
        ctxBase.exitToHub();
      });

      card.append(header, badgesRow, rankBanner, takeaway, homeBtn);
      container.appendChild(card);

      if (ctxBase.allowAutoRead) {
        ctxBase.maybeAutoRead(`${audioPrefix}_reward`, fullAudio, speakBtn);
      }
    }
  };
}

function engineConceptTag(engine, missionId) {
  if (missionId === 'solar' || engine === 'circuit') return 'circuits';
  if (missionId === 'doctor') return 'hydration_chemistry';
  if (missionId === 'water_chemist') return 'filtration';
  if (missionId === 'space' || engine === 'physics') return 'orbital_physics';
  if (engine === 'lab') return 'lab_ratios';
  return 'balance_systems';
}

function buildEngineRelatedConcepts(mission) {
  const bridges = [];
  if (mission.engine === 'circuit') {
    bridges.push({
      tag: 'circuits',
      linkText: {
        my: 'Solar Engineer ထဲက ဘေးကင်းသော ဆားကစ်အစီအစဉ် သဘောတရားနဲ့ တူညီပါတယ်!',
        en: 'Remember how safe circuit order protected the LED in Solar Engineer? Same principle here!'
      }
    });
  } else if (mission.engine === 'lab') {
    bridges.push({
      tag: 'hydration_chemistry',
      linkText: {
        my: 'Village Doctor ထဲက တိကျသော ဓာတ်ဆားအချိုးအစားလိုပဲ ဒီဓာတ်ခွဲခန်းမှာလည်း အချိုးတိကျဖို့ လိုပါတယ်!',
        en: 'Just like mixing exact ORS ratios in Village Doctor, precision keeps this formula safe!'
      }
    });
  } else if (mission.engine === 'physics') {
    bridges.push({
      tag: 'orbital_physics',
      linkText: {
        my: 'Space Explorer ထဲက ထောင့်နဲ့ တွန်းကန်အား ဟန်ချက်ညီမှု သဘောတရားနဲ့ ဆက်စပ်နေပါတယ်!',
        en: 'This builds directly on balancing angle and thrust from Space Explorer!'
      }
    });
  } else if (mission.engine === 'balancer') {
    bridges.push({
      tag: 'filtration',
      linkText: {
        my: 'စနစ်တစ်ခု ဟန်ချက်ညီဖို့ အချက်အလက်အားလုံး စိမ်းရောင်ဇုန်ထဲ ထားရတာ Water Chemist နဲ့ ဆင်တူပါတယ်!',
        en: 'Just like balancing water treatment steps, keep every subsystem inside its safe green window!'
      }
    });
  }
  return bridges;
}

function registerBuiltinMissionAiContext(mission) {
  if (!mission) return;
  if (mission.id === 'solar') {
    aiMentor.registerContext({
      missionId: 'solar',
      conceptTag: 'circuits',
      title: mission.title,
      goal: { my: t('solar_sim_instruction', 'my'), en: t('solar_sim_instruction', 'en') },
      scienceConcept: { my: t('solar_intro_2_text', 'my'), en: t('solar_intro_2_text', 'en') },
      hintTier1: { my: t('solar_step_hint_0', 'my'), en: t('solar_step_hint_0', 'en') },
      hintTier2: { my: `${t('solar_step_hint_1', 'my')} → ${t('solar_step_hint_2', 'my')}`, en: `${t('solar_step_hint_1', 'en')} Then wire the Battery.` },
      hintTier3: {
        my: 'အစီအစဉ်: ၁) ဆိုလာပြား ☀️ → ၂) ထိန်းချုပ်စက် 🎛️ → ၃) ဘက်ထရီ 🔋 → ၄) LED မီးလုံး 💡 နှိပ်ပြီး နေရောင်ခြည်စလိုက်ဒါ စမ်းကြည့်ပါ။',
        en: 'Exact order: 1) Solar Panel ☀️ → 2) Charge Controller 🎛️ → 3) Battery 🔋 → 4) LED Lamp 💡, then test the Sun Brightness slider.'
      },
      realWorld: { my: t('solar_takeaway', 'my'), en: t('solar_takeaway', 'en') },
      mistakes: {
        err_controller_first: { my: t('solar_err_controller_first', 'my'), en: t('solar_err_controller_first', 'en') },
        err_battery_next: { my: t('solar_err_battery_next', 'my'), en: t('solar_err_battery_next', 'en') },
        err_wrong_order: { my: t('solar_err_wrong_order', 'my'), en: t('solar_err_wrong_order', 'en') }
      },
      diagnose: (metrics = {}, l = 'en') => {
        const step = Number(metrics.connectedStep || 0);
        const sun = Number(metrics.sunLevel ?? 75);
        if (step === 0) return l === 'my' ? 'အစိတ်အပိုင်း ၀/၄ ပဲ ဆက်ရသေးတယ်။ ဆိုလာပြား ☀️ ကို အရင်နှိပ်ပါ။' : 'Circuit is at 0/4. Tap the Solar Panel ☀️ first to generate DC voltage.';
        if (step === 1) return l === 'my' ? `ဆိုလာပြားပြီးရင် (${sun}% နေရောင်) ဗို့အားမလွန်အောင် ထိန်းချုပ်စက် 🎛️ ကို ဆက်ပါ။` : `Solar Panel connected (${sun}% sun). Next wire the Charge Controller 🎛️ to protect the battery.`;
        if (step === 2) return l === 'my' ? 'ထိန်းချုပ်စက်ပြီးရင် စွမ်းအင်သိမ်းဖို့ ဘက်ထရီ 🔋 ကို ဆက်ပါ။' : 'Controller wired! Next tap the Battery 🔋 so daytime energy is stored safely.';
        if (step === 3) return l === 'my' ? 'ဘက်ထရီပြီးပါပြီ! နောက်ဆုံး LED မီးလုံး 💡 ကို နှိပ်ပြီး ဆားကစ်ပိတ်လိုက်ပါ။' : 'Battery wired! Tap the LED Lamp 💡 to close the circuit loop.';
        if (step >= 4 && sun <= 5) return l === 'my' ? `ဆားကစ်ပြည့်စုံပြီ! နေရောင်ခြည် (${sun}%) နည်းနေလို့ စလိုက်ဒါကို တိုးကြည့်ပါ။` : `Circuit closed! Sun brightness is ${sun}%—slide it higher to see charging current rise.`;
        return '';
      }
    });
    return;
  }
  if (mission.id === 'doctor') {
    aiMentor.registerContext({
      missionId: 'doctor',
      conceptTag: 'hydration_chemistry',
      relatedConcepts: [
        {
          tag: 'filtration',
          linkText: {
            my: 'ရေသန့် ဓာတုပညာရှင်ထဲကလို သန့်ရှင်းသောရေ ၁ လီတာက ဓာတ်ဆားရည်ရဲ့ အခြေခံပါပဲ!',
            en: 'Just like Clean Water Chemist taught us, clean 1 L water is the safe base for ORS!'
          }
        }
      ],
      title: mission.title,
      goal: { my: t('doctor_step1_title', 'my'), en: t('doctor_step1_title', 'en') },
      scienceConcept: { my: t('doctor_intro_2_text', 'my'), en: t('doctor_intro_2_text', 'en') },
      hintTier1: { my: t('doctor_recipe_guide', 'my'), en: t('doctor_recipe_guide', 'en') },
      hintTier2: { my: t('doctor_warn_too_salty', 'my'), en: t('doctor_warn_too_salty', 'en') },
      hintTier3: {
        my: '၁) အပူချိန်တိုင်းကိရိယာဖြင့် 38.8°C တိုင်းပါ → ၂) ရေ ၁ လီတာ + ဆား ½ ဇွန်း + သကြား ၆ ဇွန်း ထည့်၍ ဖျော်ပါ။',
        en: '1) Measure fever (38.8°C) → 2) Add 1 L Water + ½ spoon Salt (1 tap) + 6 spoons Sugar (6 taps), then Mix ORS.'
      },
      realWorld: { my: t('doctor_takeaway', 'my'), en: t('doctor_takeaway', 'en') },
      mistakes: {
        no_water: { my: t('doctor_warn_no_water', 'my'), en: t('doctor_warn_no_water', 'en') },
        too_salty: { my: t('doctor_warn_too_salty', 'my'), en: t('doctor_warn_too_salty', 'en') },
        unbalanced: { my: t('doctor_warn_unbalanced', 'my'), en: t('doctor_warn_unbalanced', 'en') }
      },
      diagnose: (metrics = {}, l = 'en') => {
        if (metrics.stemSubStep === 1 && !metrics.feverChecked) {
          return l === 'my' ? 'အဆင့် ၁: အပူချိန်တိုင်းကိရိယာကို နှိပ် သို့ ဆွဲပြီး လူနာအဖျား တိုင်းကြည့်ပါ။' : 'Step 1: Tap or drag the thermometer onto the patient to check their fever.';
        }
        const w = Number(metrics.waterLiters || 0);
        const sa = Number(metrics.saltSpoons || 0);
        const su = Number(metrics.sugarSpoons || 0);
        if (sa > 0.5) {
          return l === 'my' ? `လက်ရှိ ဆား ${sa} ဇွန်းဖြစ်နေလို့ များသွားပါပြီ (½ ဇွန်းပဲလို)! "အိုးဆေးမယ်" နှိပ်ပြီး ပြန်စပါ။` : `Salt is ${sa} spoons (target is ½)! Tap Rinse Pitcher and add Salt only once.`;
        }
        if (su > 6) {
          return l === 'my' ? `သကြား ${su}/6 ဇွန်း ကျော်သွားပါပြီ! အိုးဆေးပြီး ပြန်ချိန်ပါ။` : `Sugar is ${su}/6 spoons (too high). Rinse Pitcher and tap Sugar 6 times.`;
        }
        if (w < 1) {
          return l === 'my' ? 'ရေသန့် 0/1 L ဖြစ်နေပါတယ် — "ရေသန့် ၁ လီတာ" ကို အရင်ထည့်ပါ။' : `Clean Water is ${w}/1 L—add 1 Liter of Clean Water first.`;
        }
        if (sa < 0.5 || su < 6) {
          return l === 'my' ? `လက်ရှိ: ရေ ${w}/1 L, ဆား ${sa}/0.5, သကြား ${su}/6။ ကျန်နေသေးတာ ထပ်ဖြည့်ပါ!` : `Current mix: Water ${w}/1 L, Salt ${sa}/0.5, Sugar ${su}/6. Top up the missing spoons!`;
        }
        return '';
      }
    });
    return;
  }
  if (mission.id === 'space') {
    aiMentor.registerContext({
      missionId: 'space',
      conceptTag: 'orbital_physics',
      relatedConcepts: [
        {
          tag: 'circuits',
          linkText: {
            my: 'Solar Engineer မှာလိုပဲ ဒုံးပျံနဲ့ အာကာသစခန်းဟာ ဆိုလာစွမ်းအင်ကို ဟန်ချက်ညီညီ သုံးစွဲရပါတယ်!',
            en: 'Just like Solar Engineer, orbital stations rely on solar panels and careful resource balance!'
          }
        }
      ],
      title: mission.title,
      goal: { my: t('space_sim_instruction', 'my'), en: t('space_sim_instruction', 'en') },
      scienceConcept: { my: t('space_intro_1_text', 'my'), en: t('space_intro_1_text', 'en') },
      hintTier1: { my: t('space_fail_miss', 'my'), en: t('space_fail_miss', 'en') },
      hintTier2: { my: 'ထောင့် 52°–66° နဲ့ လောင်စာအား 58%–74% ကြား ချိန်ကြည့်ပါ။', en: 'Aim Launch Angle between 52°–66° and Fuel Thrust between 58%–74%.' },
      hintTier3: { my: 'လွှတ်တင်ထောင့် 60° နဲ့ လောင်စာအား 66% ထားပြီး "ဒုံးပျံ လွှတ်တင်မယ်" ကို နှိပ်ပါ။', en: 'Set Launch Angle to 60° and Fuel Thrust to 66%, then tap LAUNCH.' },
      realWorld: { my: t('space_takeaway', 'my'), en: t('space_takeaway', 'en') },
      mistakes: {
        crash: { my: t('space_fail_low', 'my'), en: t('space_fail_low', 'en') },
        escape: { my: t('space_fail_escape', 'my'), en: t('space_fail_escape', 'en') },
        miss: { my: t('space_fail_miss', 'my'), en: t('space_fail_miss', 'en') }
      },
      diagnose: (metrics = {}, l = 'en') => {
        const ang = Number(metrics.angle ?? 60);
        const thr = Number(metrics.thrust ?? 66);
        if (metrics.launchStatus === 'crash' || thr < 58) {
          return l === 'my' ? `လက်ရှိ ထောင့် ${ang}° / အား ${thr}% — တွန်းကန်အား နည်းနေလို့ ဆွဲငင်အားက ပြန်ဆွဲချပါတယ်။ အား 58%–74% ထိ တိုးပါ။` : `Angle ${ang}° / Thrust ${thr}% is underpowered—gravity pulled it back. Raise Thrust to 58%–74%.`;
        }
        if (metrics.launchStatus === 'escape' || thr > 74) {
          return l === 'my' ? `လက်ရှိ ထောင့် ${ang}° / အား ${thr}% — အရှိန်များပြီး ပတ်လမ်းကျော်ထွက်သွားပါတယ်။ အား 58%–74% ကြား လျှော့ပါ။` : `Angle ${ang}° / Thrust ${thr}% escaped orbit! Lower Thrust into 58%–74%.`;
        }
        if (ang < 52 || ang > 66) {
          return l === 'my' ? `လက်ရှိ ထောင့် ${ang}° ဟာ ပတ်လမ်းထောင့် (52°–66°) ပြင်ပ ရောက်နေပါတယ်။` : `Launch Angle ${ang}° is outside the 52°–66° orbital window.`;
        }
        return '';
      }
    });
    return;
  }

  aiMentor.registerContext({
    missionId: mission.id,
    conceptTag: engineConceptTag(mission.engine, mission.id),
    relatedConcepts: buildEngineRelatedConcepts(mission),
    title: mission.title,
    goal: mission.sim?.instruction || mission.tagline,
    scienceConcept: mission.intro?.[0]?.text || mission.tagline,
    hintTier1: mission.sim?.guideMsg || mission.sim?.recipeGuide || mission.sim?.readyMsg || mission.sim?.stepHints?.[0] || mission.tagline,
    hintTier2: mission.sim?.balanceHint || mission.sim?.overWarning || mission.sim?.highHint || mission.sim?.safetyWarning || mission.sim?.successMsg || mission.tagline,
    hintTier3: (() => {
      const sim = mission.sim || {};
      if (mission.engine === 'circuit' && Array.isArray(sim.nodes)) {
        const mySeq = sim.nodes.map((n, i) => `${i + 1}) ${pick(n.label, 'my')}`).join(' → ');
        const enSeq = sim.nodes.map((n, i) => `${i + 1}) ${pick(n.label, 'en')}`).join(' → ');
        return { my: `အစီအစဉ်: ${mySeq}`, en: `Exact order: ${enSeq}` };
      }
      if (mission.engine === 'lab' && Array.isArray(sim.items)) {
        const mySeq = sim.items.map((it) => `${pick(it.label, 'my')} ${it.target} ${pick(it.unit, 'my')}`).join(' + ');
        const enSeq = sim.items.map((it) => `${it.target} ${pick(it.unit, 'en')} ${pick(it.label, 'en')}`).join(' + ');
        return { my: `တိကျသောအချိုး: ${mySeq}`, en: `Exact formula: ${enSeq}` };
      }
      if (mission.engine === 'physics') {
        const a = sim.targetAngleRange || [40, 60];
        const p = sim.targetPowerRange || [50, 75];
        return {
          my: `${pick(sim.angleLabel, 'my')} ${a[0]}°–${a[1]}° နှင့် ${pick(sim.powerLabel, 'my')} ${p[0]}%–${p[1]}% ကြား ထားပြီး စမ်းကြည့်ပါ။`,
          en: `Set ${pick(sim.angleLabel, 'en')} to ${a[0]}°–${a[1]}° and ${pick(sim.powerLabel, 'en')} to ${p[0]}%–${p[1]}%, then launch.`
        };
      }
      if (mission.engine === 'balancer' && Array.isArray(sim.controls)) {
        const mySeq = sim.controls.map((c) => `${pick(c.label, 'my')} (${c.targetRange[0]}–${c.targetRange[1]}%)`).join(', ');
        const enSeq = sim.controls.map((c) => `${pick(c.label, 'en')} (${c.targetRange[0]}–${c.targetRange[1]}%)`).join(', ');
        return { my: `စိမ်းရောင်ဇုန်များ: ${mySeq}`, en: `Target green zones: ${enSeq}` };
      }
      return mission.tagline;
    })(),
    realWorld: mission.reward?.takeaway || mission.tagline,
    diagnose: (metrics = {}, l = 'en') => {
      const sim = mission.sim || {};
      if (mission.engine === 'circuit' && Array.isArray(sim.nodes)) {
        const step = Number(metrics.circuitStep || 0);
        if (step < sim.nodes.length) {
          const expected = sim.nodes[step];
          return l === 'my'
            ? `ဆားကစ်အဆင့် ${step}/4 ပြီးပြီ။ နောက်တစ်ခုအဖြစ် "${pick(expected.label, 'my')}" (${expected.icon}) ကို နှိပ်ပါ။`
            : `Circuit is at ${step}/4. Next tap "${pick(expected.label, 'en')}" (${expected.icon}).`;
        }
      }
      if (mission.engine === 'lab' && Array.isArray(sim.items) && Array.isArray(metrics.amounts)) {
        const over = sim.items.find((it, i) => metrics.amounts[i] > it.target);
        if (over) {
          const idx = sim.items.indexOf(over);
          return l === 'my'
            ? `${pick(over.label, 'my')} များသွားပါပြီ (${metrics.amounts[idx]}/${over.target})! Reset နှိပ်ပြီး ပြန်စပါ။`
            : `${pick(over.label, 'en')} is too high (${metrics.amounts[idx]}/${over.target})! Tap Reset and measure carefully.`;
        }
        const under = sim.items.find((it, i) => metrics.amounts[i] < it.target);
        if (under) {
          const idx = sim.items.indexOf(under);
          return l === 'my'
            ? `${pick(under.label, 'my')} လိုနေပါသေးတယ် (${metrics.amounts[idx]}/${under.target} ${pick(under.unit, 'my')})။`
            : `${pick(under.label, 'en')} needs more (${metrics.amounts[idx]}/${under.target} ${pick(under.unit, 'en')}).`;
        }
      }
      if (mission.engine === 'physics') {
        const aR = sim.targetAngleRange || [40, 60];
        const pR = sim.targetPowerRange || [50, 75];
        const ang = Number(metrics.angle ?? sim.defaultAngle ?? 45);
        const pow = Number(metrics.power ?? sim.defaultPower ?? 50);
        const issues = [];
        if (ang < aR[0]) issues.push(l === 'my' ? `ထောင့် (${ang}°) နည်းနေလို့ ${aR[0]}°–${aR[1]}° ထိ တိုးပါ` : `Angle (${ang}°) is too low—raise into ${aR[0]}°–${aR[1]}°`);
        else if (ang > aR[1]) issues.push(l === 'my' ? `ထောင့် (${ang}°) မြင့်နေလို့ ${aR[0]}°–${aR[1]}° ထိ လျှော့ပါ` : `Angle (${ang}°) is too high—lower into ${aR[0]}°–${aR[1]}°`);
        if (pow < pR[0]) issues.push(l === 'my' ? `အား (${pow}%) နည်းနေလို့ ${pR[0]}%–${pR[1]}% ထိ တိုးပါ` : `Power (${pow}%) is too low—raise into ${pR[0]}%–${pR[1]}%`);
        else if (pow > pR[1]) issues.push(l === 'my' ? `အား (${pow}%) များနေလို့ ${pR[0]}%–${pR[1]}% ထိ လျှော့ပါ` : `Power (${pow}%) is too high—lower into ${pR[0]}%–${pR[1]}%`);
        if (issues.length > 0) return issues.join(' • ');
      }
      if (mission.engine === 'balancer' && Array.isArray(sim.controls) && Array.isArray(metrics.values)) {
        const off = [];
        sim.controls.forEach((c, i) => {
          const v = Number(metrics.values[i] ?? 50);
          if (v < c.targetRange[0]) off.push(l === 'my' ? `${pick(c.label, 'my')} (${v}%) တိုးပါ → ${c.targetRange[0]}–${c.targetRange[1]}%` : `Raise ${pick(c.label, 'en')} (${v}% → ${c.targetRange[0]}–${c.targetRange[1]}%)`);
          else if (v > c.targetRange[1]) off.push(l === 'my' ? `${pick(c.label, 'my')} (${v}%) လျှော့ပါ → ${c.targetRange[0]}–${c.targetRange[1]}%` : `Lower ${pick(c.label, 'en')} (${v}% → ${c.targetRange[0]}–${c.targetRange[1]}%)`);
        });
        if (off.length > 0) return off.join(' • ');
      }
      return '';
    }
  });
}

function renderActiveMission(allowAutoRead = false) {
  const mission = getMissionById(appState.activeMissionId);
  const profile = getActiveProfile();
  if (!mission || !profile) {
    appState.view = profile ? 'hub' : 'profiles';
    renderView({ allowAutoRead: false });
    return;
  }

  if (!appState.missionState) {
    appState.missionState = mission.createState();
  }
  if (aiMentor.context?.missionId !== mission.id) {
    registerBuiltinMissionAiContext(mission);
  }

  const ctx = {
    container: mainEl,
    lang: getLanguage(),
    profile,
    state: appState.missionState,
    allowAutoRead,
    t: (key) => t(key, getLanguage()),
    getRankKey: () => getProfileRankKey(getActiveProfile() || profile),
    makeSpeakButton,
    maybeAutoRead,
    playSfx,
    speak: (key, text, btn) => speak(key, text, getLanguage(), btn),
    stopSpeaking,
    rerender: (opts = {}) => renderActiveMission(Boolean(opts.allowAutoRead)),
    completeAndSave: () => {
      completeMission(
        profile.id,
        mission.id,
        mission.stemBadge.id,
        mission.humanityBadge.id
      );
      aiMentor.recordMasteredConcept(
        profile.id,
        engineConceptTag(mission.engine, mission.id),
        { missionId: mission.id, title: mission.title }
      );
      updateTopBar();
    },
    exitToHub: () => {
      stopSpeaking();
      aiMentor.clearContext();
      appState.view = 'hub';
      appState.activeMissionId = null;
      appState.missionState = null;
      renderView({ allowAutoRead: false });
    }
  };

  ctx.ui = buildMissionUiHelpers(ctx);
  mission.render(ctx);
}

function cleanupCustomMission() {
  if (appState.customAudioEl) {
    try {
      appState.customAudioEl.pause();
      appState.customAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
    appState.customAudioEl = null;
  }
  if (appState.customMissionCtrl && typeof appState.customMissionCtrl.unmount === 'function') {
    try {
      appState.customMissionCtrl.unmount();
    } catch {
      // ignore
    }
  }
  if (window.BrightPathAI) {
    window.BrightPathAI.clearContext();
  }
  appState.customMissionCtrl = null;
  appState.customMissionSdk = null;
}

async function launchCustomMission(pack) {
  cleanupCustomMission();
  stopSpeaking();
  appState.view = 'custom_mission';
  appState.customMissionPack = pack;
  await renderCustomMissionShell();
}

async function renderCustomMissionShell() {
  updateTopBar();
  const pack = appState.customMissionPack;
  const profile = getActiveProfile();
  if (!pack || !profile) {
    appState.view = profile ? 'hub' : 'profiles';
    renderView({ allowAutoRead: false });
    return;
  }

  const lang = getLanguage();
  mainEl.innerHTML = '';

  const topRow = document.createElement('div');
  topRow.className = 'mission-topbar';

  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'btn btn-ghost';
  backBtn.style.minHeight = '48px';
  backBtn.style.padding = '8px 12px';
  backBtn.textContent = `← ${t('back_home', lang)}`;
  backBtn.addEventListener('click', () => {
    playSfx('tap');
    stopSpeaking();
    cleanupCustomMission();
    appState.view = 'hub';
    appState.customMissionPack = null;
    renderView({ allowAutoRead: false });
  });

  const titlePill = document.createElement('span');
  titlePill.className = 'rank-pill';
  titlePill.textContent = `${pack.icon || '⚡'} ${pick(pack.title, lang)}`;

  topRow.append(backBtn, titlePill);

  const mountRoot = document.createElement('div');
  mountRoot.id = 'custom-mission-root';
  mainEl.append(topRow, mountRoot);

  const sdk = {
    lang,
    pack,
    ai: window.BrightPathAI,
    playSound(type = 'tap') {
      playSfx(type);
    },
    async playAudio(relativeUrl, fallbackText = '') {
      stopSpeaking();
      if (appState.customAudioEl) {
        try { appState.customAudioEl.pause(); } catch { /* ignore */ }
        appState.customAudioEl = null;
      }
      if (relativeUrl && pack.baseUrl) {
        try {
          const clean = String(relativeUrl).replace(/^\.\//, '');
          const absUrl = /^https?:\/\//i.test(relativeUrl)
            ? relativeUrl
            : new URL(clean, pack.baseUrl).href;

          // Only attempt Audio playback if present in Cache API or online to avoid 404 console spam
          let cachedMatch = null;
          if ('caches' in window) {
            const cache = await caches.open('brightpath-content-v1');
            cachedMatch = await cache.match(absUrl);
          }
          if (cachedMatch) {
            const blobUrl = URL.createObjectURL(await cachedMatch.blob());
            const audio = new Audio(blobUrl);
            appState.customAudioEl = audio;
            audio.onended = () => URL.revokeObjectURL(blobUrl);
            await audio.play();
            return;
          }
        } catch {
          // Graceful fallback to speech synthesis + gentle chime
        }
      }
      if (fallbackText) {
        speak(null, fallbackText, sdk.lang);
      } else {
        playSfx('step');
      }
    },
    speakText(text, btnEl = null) {
      speak(null, text, sdk.lang, btnEl);
    },
    completeMission({ stars = 10, stemBadge = null, heartBadge = null } = {}) {
      const currentProf = getActiveProfile() || profile;
      const stemId = typeof stemBadge === 'string'
        ? stemBadge
        : (stemBadge && stemBadge.id) || `${pack.id}_stem`;
      const heartId = typeof heartBadge === 'string'
        ? heartBadge
        : (heartBadge && heartBadge.id) || `${pack.id}_heart`;

      const stemMeta = stemBadge && typeof stemBadge === 'object'
        ? { icon: stemBadge.icon || '⚡', my: stemBadge.my || stemBadge.en || stemId, en: stemBadge.en || stemBadge.my || stemId }
        : { icon: '⚡', my: stemId, en: stemId };
      const heartMeta = heartBadge && typeof heartBadge === 'object'
        ? { icon: heartBadge.icon || '💛', my: heartBadge.my || heartBadge.en || heartId, en: heartBadge.en || heartBadge.my || heartId }
        : { icon: '💛', my: heartId, en: heartId };

      const res = completeMission(currentProf.id, pack.id, stemId, heartId, {
        stars,
        stemBadgeMeta: stemMeta,
        heartBadgeMeta: heartMeta
      });
      if (aiMentor.context?.conceptTag) {
        aiMentor.recordMasteredConcept(currentProf.id, aiMentor.context.conceptTag, {
          missionId: pack.id,
          title: pack.title
        });
      }
      updateTopBar();
      return res;
    },
    exitToHub() {
      stopSpeaking();
      cleanupCustomMission();
      appState.view = 'hub';
      appState.customMissionPack = null;
      renderView({ allowAutoRead: false });
    }
  };

  appState.customMissionSdk = sdk;

  try {
    const mod = await loadCustomMissionModule(pack);
    if (typeof mod.mountMission === 'function') {
      const ctrl = mod.mountMission(mountRoot, sdk);
      appState.customMissionCtrl = ctrl || null;
    } else {
      throw new Error('mountMission export not found');
    }
  } catch (err) {
    const errBox = document.createElement('div');
    errBox.className = 'feedback-banner warn';
    errBox.textContent = `${t('sync_server_error', lang)} (${err.message})`;
    mountRoot.appendChild(errBox);
  }
}

function renderView({ allowAutoRead = false } = {}) {
  updateTopBar();
  if (appState.view === 'profiles') {
    cleanupCustomMission();
    aiMentor.clearContext();
    renderProfilePicker(allowAutoRead);
  } else if (appState.view === 'hub') {
    cleanupCustomMission();
    aiMentor.clearContext();
    renderHomeHub(allowAutoRead);
  } else if (appState.view === 'mission') {
    renderActiveMission(allowAutoRead);
  } else if (appState.view === 'custom_mission' && appState.customMissionPack) {
    if (appState.customMissionCtrl && typeof appState.customMissionCtrl.onLanguageChange === 'function') {
      const nextLang = getLanguage();
      if (appState.customMissionSdk) appState.customMissionSdk.lang = nextLang;
      const topPill = mainEl.querySelector('.mission-topbar .rank-pill');
      const topBack = mainEl.querySelector('.mission-topbar button');
      if (topPill) topPill.textContent = `${appState.customMissionPack.icon || '⚡'} ${pick(appState.customMissionPack.title, nextLang)}`;
      if (topBack) topBack.textContent = `← ${t('back_home', nextLang)}`;
      appState.customMissionCtrl.onLanguageChange(nextLang);
    } else {
      renderCustomMissionShell();
    }
  } else if (appState.view === 'reader' && appState.readerPack) {
    cleanupCustomMission();
    aiMentor.clearContext();
    renderReaderView({
      container: mainEl,
      pack: appState.readerPack,
      pageIndex: appState.readerPage,
      bubbleRevealed: appState.readerBubbleRevealed,
      lang: getLanguage(),
      t: (key) => t(key, getLanguage()),
      makeSpeakButton,
      playSfx,
      stopSpeaking,
      onChangePage: (nextIdx) => {
        appState.readerPage = nextIdx;
        appState.readerBubbleRevealed = false;
        renderView({ allowAutoRead: false });
      },
      onRevealBubble: () => {
        appState.readerBubbleRevealed = true;
        renderView({ allowAutoRead: false });
      },
      onExit: () => {
        appState.view = 'hub';
        appState.readerPack = null;
        renderView({ allowAutoRead: false });
      }
    });
  }
}

// Top Bar Events
langToggleBtn.addEventListener('click', () => {
  playSfx('tap');
  stopSpeaking();
  const nextLang = getLanguage() === 'my' ? 'en' : 'my';
  setLanguage(nextLang);
  renderView({ allowAutoRead: false });
});

voiceToggleBtn.addEventListener('click', () => {
  const nextVoice = !getVoiceAutoRead();
  setVoiceAutoRead(nextVoice);
  playSfx(nextVoice ? 'success' : 'tap');
  if (!nextVoice) stopSpeaking();
  updateTopBar();
});

profileSwitcherBtn.addEventListener('click', () => {
  playSfx('tap');
  stopSpeaking();
  cleanupCustomMission();
  appState.view = 'profiles';
  appState.activeMissionId = null;
  appState.missionState = null;
  appState.customMissionPack = null;
  renderView({ allowAutoRead: false });
});

brandHomeBtn.addEventListener('click', () => {
  playSfx('tap');
  stopSpeaking();
  cleanupCustomMission();
  const profile = getActiveProfile();
  appState.view = profile ? 'hub' : 'profiles';
  appState.activeMissionId = null;
  appState.missionState = null;
  appState.customMissionPack = null;
  renderView({ allowAutoRead: false });
});

modalRoot.addEventListener('click', (e) => {
  if (e.target === modalRoot) {
    closeModal();
  }
});

// PWA Install Prompt (beforeinstallprompt)
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  appState.deferredInstallPrompt = e;
  installAppBtn.classList.remove('hidden');
});

installAppBtn.addEventListener('click', async () => {
  if (!appState.deferredInstallPrompt) return;
  playSfx('tap');
  appState.deferredInstallPrompt.prompt();
  try {
    await appState.deferredInstallPrompt.userChoice;
  } catch {
    // ignore
  }
  appState.deferredInstallPrompt = null;
  installAppBtn.classList.add('hidden');
});

window.addEventListener('appinstalled', () => {
  appState.deferredInstallPrompt = null;
  installAppBtn.classList.add('hidden');
});

// Service Worker & Offline Status Detection
async function initServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  try {
    const reg = await navigator.serviceWorker.register('./sw.js');

    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'OFFLINE_READY') {
        appState.offlineReady = true;
        updateTopBar();
      }
    });

    if (navigator.serviceWorker.controller || (reg.active && reg.active.state === 'activated')) {
      appState.offlineReady = true;
      updateTopBar();
    }

    await navigator.serviceWorker.ready;
    if ('caches' in window) {
      const cacheKeys = await caches.keys();
      const hasCache = cacheKeys.some((k) => k.startsWith('brightpath-v'));
      if (hasCache) {
        appState.offlineReady = true;
        updateTopBar();
      }
    }
  } catch {
    // Graceful fallback if SW is blocked
  }
}

async function initApp() {
  aiMentor.initDom();
  appState.savedPacks = await listSavedPacks();
  const activeProfile = getActiveProfile();
  appState.view = activeProfile ? 'hub' : 'profiles';
  renderView({ allowAutoRead: false });
  initServiceWorker();
}

initApp();
