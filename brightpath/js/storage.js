// BrightPath (အလင်းလမ်း) — LocalStorage Family Profiles, 10+20 Mission Sharing, Dream Stars & Snack Vouchers
import { PACK_A_IDS } from './missions/missionCatalog.js';

const STORAGE_KEY = 'brightpath_state_v1';

export const MAX_PERSONAL_MISSIONS = 10;
export const MAX_FRIEND_MISSIONS = 20;
export const STARS_PER_MISSION = 10;
export const VOUCHER_COST = 20;

export const AVATAR_OPTIONS = [
  { id: 'rocket', emoji: '🚀', labelKey: 'avatar_rocket' },
  { id: 'stethoscope', emoji: '🩺', labelKey: 'avatar_stethoscope' },
  { id: 'wrench', emoji: '🔧', labelKey: 'avatar_wrench' },
  { id: 'sprout', emoji: '🌱', labelKey: 'avatar_sprout' },
  { id: 'star', emoji: '⭐', labelKey: 'avatar_star' },
  { id: 'book', emoji: '📚', labelKey: 'avatar_book' }
];

export const SNACK_CATALOG = [
  { id: 'banana', icon: '🍌', cost: 5, labelKey: 'snack_banana' },
  { id: 'pancake', icon: '🥞', cost: 8, labelKey: 'snack_pancake' },
  { id: 'milk', icon: '🥛', cost: 8, labelKey: 'snack_milk' },
  { id: 'mango', icon: '🥭', cost: 10, labelKey: 'snack_mango' }
];

const CHECKSUM_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

let memoryFallback = null;

function defaultState() {
  return {
    lang: 'my',
    voiceAutoRead: false,
    activeProfileId: null,
    profiles: [],
    verifiedVoucherCodes: []
  };
}

function normalizeProfile(p) {
  const completed = p.completedMissions && typeof p.completedMissions === 'object'
    ? { ...p.completedMissions }
    : {};
  const personal = Array.isArray(p.personalMissionIds)
    ? p.personalMissionIds.slice(0, MAX_PERSONAL_MISSIONS)
    : [...PACK_A_IDS];
  const friend = Array.isArray(p.friendMissionIds)
    ? p.friendMissionIds.filter((id) => !personal.includes(id)).slice(0, MAX_FRIEND_MISSIONS)
    : [];

  return {
    id: p.id,
    avatarId: p.avatarId || 'rocket',
    emoji: p.emoji || '🚀',
    name: typeof p.name === 'string' ? p.name : '',
    fallbackNumber: p.fallbackNumber || 1,
    completedMissions: completed,
    stemBadges: Array.isArray(p.stemBadges) ? [...p.stemBadges] : [],
    humanityBadges: Array.isArray(p.humanityBadges) ? [...p.humanityBadges] : [],
    customBadges: p.customBadges && typeof p.customBadges === 'object' ? { ...p.customBadges } : {},
    personalMissionIds: personal,
    friendMissionIds: friend,
    dreamStars: typeof p.dreamStars === 'number' ? p.dreamStars : 0,
    heartPoints: typeof p.heartPoints === 'number' ? p.heartPoints : 0,
    snacksOwned: p.snacksOwned && typeof p.snacksOwned === 'object' ? { ...p.snacksOwned } : {},
    giftsReceived: Array.isArray(p.giftsReceived) ? [...p.giftsReceived] : [],
    vouchers: Array.isArray(p.vouchers) ? [...p.vouchers] : [],
    createdAt: p.createdAt || Date.now()
  };
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return memoryFallback ? { ...memoryFallback } : defaultState();
    }
    const parsed = JSON.parse(raw);
    return {
      ...defaultState(),
      ...parsed,
      profiles: Array.isArray(parsed.profiles) ? parsed.profiles.map(normalizeProfile) : [],
      verifiedVoucherCodes: Array.isArray(parsed.verifiedVoucherCodes) ? parsed.verifiedVoucherCodes : []
    };
  } catch {
    return memoryFallback ? { ...memoryFallback } : defaultState();
  }
}

export function saveState(state) {
  memoryFallback = JSON.parse(JSON.stringify(state));
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Graceful fallback if localStorage is unavailable
  }
}

export function getLanguage() {
  return loadState().lang === 'en' ? 'en' : 'my';
}

export function setLanguage(lang) {
  const state = loadState();
  state.lang = lang === 'en' ? 'en' : 'my';
  saveState(state);
  return state.lang;
}

export function getVoiceAutoRead() {
  return Boolean(loadState().voiceAutoRead);
}

export function setVoiceAutoRead(enabled) {
  const state = loadState();
  state.voiceAutoRead = Boolean(enabled);
  saveState(state);
  return state.voiceAutoRead;
}

export function getProfiles() {
  return loadState().profiles;
}

export function getActiveProfile() {
  const state = loadState();
  if (!state.activeProfileId) return null;
  return state.profiles.find((p) => p.id === state.activeProfileId) || null;
}

export function setActiveProfile(profileId) {
  const state = loadState();
  state.activeProfileId = profileId || null;
  saveState(state);
}

export function createProfile(avatarId, rawName) {
  const state = loadState();
  const avatar = AVATAR_OPTIONS.find((a) => a.id === avatarId) || AVATAR_OPTIONS[0];
  const trimmed = (rawName || '').trim().slice(0, 18);
  const id = `prof_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const profile = normalizeProfile({
    id,
    avatarId: avatar.id,
    emoji: avatar.emoji,
    name: trimmed,
    fallbackNumber: state.profiles.length + 1,
    personalMissionIds: [...PACK_A_IDS],
    friendMissionIds: [],
    dreamStars: 0,
    heartPoints: 0,
    snacksOwned: {},
    giftsReceived: [],
    vouchers: [],
    createdAt: Date.now()
  });
  state.profiles.push(profile);
  state.activeProfileId = profile.id;
  saveState(state);
  return profile;
}

export function deleteProfile(profileId) {
  const state = loadState();
  state.profiles = state.profiles.filter((p) => p.id !== profileId);
  if (state.activeProfileId === profileId) {
    state.activeProfileId = null;
  }
  saveState(state);
}

export function getUnlockedMissionIds(profile) {
  if (!profile) return [...PACK_A_IDS];
  const personal = Array.isArray(profile.personalMissionIds) ? profile.personalMissionIds : PACK_A_IDS;
  const friend = Array.isArray(profile.friendMissionIds) ? profile.friendMissionIds : [];
  return [...new Set([...personal, ...friend])];
}

// Enforce the 10-mission personal limit
export function tryAddPersonalMission(profileId, missionId) {
  const state = loadState();
  const profile = state.profiles.find((p) => p.id === profileId);
  if (!profile) return { ok: false, reason: 'no_profile' };

  if (profile.personalMissionIds.includes(missionId)) {
    return { ok: true, alreadyOwned: true };
  }
  if (profile.personalMissionIds.length >= MAX_PERSONAL_MISSIONS) {
    return { ok: false, reason: 'personal_limit_reached' };
  }
  profile.personalMissionIds.push(missionId);
  saveState(state);
  return { ok: true };
}

export function importFriendMissions(profileId, incomingIds) {
  const state = loadState();
  const profile = state.profiles.find((p) => p.id === profileId);
  if (!profile) return { ok: false, added: [], skippedDuplicates: 0, cappedOut: 0 };

  const validIncoming = Array.isArray(incomingIds) ? incomingIds.filter((x) => typeof x === 'string') : [];
  const added = [];
  let skippedDuplicates = 0;
  let cappedOut = 0;

  for (const id of validIncoming) {
    if (profile.personalMissionIds.includes(id) || profile.friendMissionIds.includes(id)) {
      skippedDuplicates += 1;
      continue;
    }
    if (profile.friendMissionIds.length >= MAX_FRIEND_MISSIONS) {
      cappedOut += 1;
      continue;
    }
    profile.friendMissionIds.push(id);
    added.push(id);
  }

  saveState(state);
  return {
    ok: true,
    added,
    skippedDuplicates,
    cappedOut,
    friendCount: profile.friendMissionIds.length,
    totalUnlocked: profile.personalMissionIds.length + profile.friendMissionIds.length
  };
}

export function exportPersonalPackPayload(profile, displayName) {
  return {
    format: 'brightpath-p2p-v1',
    senderName: displayName,
    senderAvatar: profile.emoji,
    missionIds: [...(profile.personalMissionIds || PACK_A_IDS)],
    exportedAt: Date.now()
  };
}

export function completeMission(profileId, missionId, stemBadgeId, humanityBadgeId, options = {}) {
  const state = loadState();
  const profile = state.profiles.find((p) => p.id === profileId);
  if (!profile) return { profile: null, starsAwarded: 0 };

  if (!profile.completedMissions) profile.completedMissions = {};
  const alreadyDone = Boolean(profile.completedMissions[missionId]);
  profile.completedMissions[missionId] = true;

  const starReward = typeof options.stars === 'number' ? options.stars : STARS_PER_MISSION;
  let starsAwarded = 0;
  if (!alreadyDone) {
    profile.dreamStars = (profile.dreamStars || 0) + starReward;
    starsAwarded = starReward;
  }

  if (stemBadgeId && !profile.stemBadges.includes(stemBadgeId)) {
    profile.stemBadges.push(stemBadgeId);
  }
  if (humanityBadgeId && !profile.humanityBadges.includes(humanityBadgeId)) {
    profile.humanityBadges.push(humanityBadgeId);
  }

  if (options.stemBadgeMeta && stemBadgeId) {
    profile.customBadges[stemBadgeId] = options.stemBadgeMeta;
  }
  if (options.heartBadgeMeta && humanityBadgeId) {
    profile.customBadges[humanityBadgeId] = options.heartBadgeMeta;
  }

  saveState(state);
  return { profile, starsAwarded };
}

export function getProfileRankKey(profile) {
  if (!profile || !profile.completedMissions) return 'rank_explorer';
  const count = Object.values(profile.completedMissions).filter(Boolean).length;
  if (count >= 10) return 'rank_mission_lead';
  if (count >= 1) return 'rank_builder';
  return 'rank_explorer';
}

// ---------------- DREAM STARS, SNACK SHOP & OFFLINE VOUCHERS ----------------
export function buySnackForSelf(profileId, snackId) {
  const snack = SNACK_CATALOG.find((s) => s.id === snackId);
  if (!snack) return { ok: false, reason: 'invalid_snack' };
  const state = loadState();
  const profile = state.profiles.find((p) => p.id === profileId);
  if (!profile) return { ok: false, reason: 'no_profile' };
  if ((profile.dreamStars || 0) < snack.cost) return { ok: false, reason: 'not_enough_stars' };

  profile.dreamStars -= snack.cost;
  profile.snacksOwned[snack.id] = (profile.snacksOwned[snack.id] || 0) + 1;
  saveState(state);
  return { ok: true, profile };
}

export function giftSnackToSibling(fromId, toId, snackId, senderDisplayName) {
  const snack = SNACK_CATALOG.find((s) => s.id === snackId);
  if (!snack) return { ok: false, reason: 'invalid_snack' };
  const state = loadState();
  const sender = state.profiles.find((p) => p.id === fromId);
  const receiver = state.profiles.find((p) => p.id === toId);
  if (!sender || !receiver || sender.id === receiver.id) {
    return { ok: false, reason: 'invalid_recipient' };
  }
  if ((sender.dreamStars || 0) < snack.cost) {
    return { ok: false, reason: 'not_enough_stars' };
  }

  sender.dreamStars -= snack.cost;
  sender.heartPoints = (sender.heartPoints || 0) + 1;
  receiver.snacksOwned[snack.id] = (receiver.snacksOwned[snack.id] || 0) + 1;
  receiver.giftsReceived.push({
    snackId: snack.id,
    fromName: senderDisplayName,
    fromEmoji: sender.emoji,
    at: Date.now()
  });

  saveState(state);
  return { ok: true, sender, receiver };
}

function computeVoucherChecksum(d0, d1, d2) {
  const idx = (d0 * 7 + d1 * 13 + d2 * 19 + 5) % CHECKSUM_ALPHABET.length;
  return CHECKSUM_ALPHABET[idx];
}

export function generateOfflineVoucherCode() {
  const d0 = Math.floor(Math.random() * 10);
  const d1 = Math.floor(Math.random() * 10);
  const d2 = Math.floor(Math.random() * 10);
  const check = computeVoucherChecksum(d0, d1, d2);
  return `SNACK-${d0}${d1}${d2}${check}`;
}

export function redeemVoucher(profileId) {
  const state = loadState();
  const profile = state.profiles.find((p) => p.id === profileId);
  if (!profile) return { ok: false, reason: 'no_profile' };
  if ((profile.dreamStars || 0) < VOUCHER_COST) {
    return { ok: false, reason: 'not_enough_stars' };
  }

  profile.dreamStars -= VOUCHER_COST;
  const code = generateOfflineVoucherCode();
  profile.vouchers.unshift({ code, createdAt: Date.now(), verified: false });
  saveState(state);
  return { ok: true, code, profile };
}

export function verifyVoucherCode(rawInput) {
  const cleaned = String(rawInput || '').trim().toUpperCase().replace(/^SNACK-/, '');
  if (!/^\d{3}[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]$/.test(cleaned)) {
    return { valid: false, reason: 'invalid_format' };
  }
  const d0 = Number(cleaned[0]);
  const d1 = Number(cleaned[1]);
  const d2 = Number(cleaned[2]);
  const expected = computeVoucherChecksum(d0, d1, d2);
  if (cleaned[3] !== expected) {
    return { valid: false, reason: 'checksum_mismatch' };
  }

  const fullCode = `SNACK-${cleaned}`;
  const state = loadState();
  if (state.verifiedVoucherCodes.includes(fullCode)) {
    return { valid: false, reason: 'already_used', code: fullCode };
  }

  state.verifiedVoucherCodes.push(fullCode);
  for (const prof of state.profiles) {
    for (const v of prof.vouchers || []) {
      if (v.code === fullCode) v.verified = true;
    }
  }
  saveState(state);
  return { valid: true, code: fullCode };
}

export { removeDownloadedPack, exportPackBundle, importPackBundle } from './syncManager.js';
