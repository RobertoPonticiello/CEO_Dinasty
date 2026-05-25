const SUPA_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPA_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export function isCloudEnabled() {
    return !!(SUPA_URL && SUPA_KEY);
}
export async function syncSaveToCloud(_state) {
    if (!isCloudEnabled())
        return { ok: false, reason: 'cloud-disabled' };
    return { ok: false, reason: 'not-implemented' };
}
export async function loadCloudSave() {
    if (!isCloudEnabled())
        return null;
    return null;
}
export async function submitLeaderboardScore(_payload) {
    if (!isCloudEnabled())
        return { ok: false };
    return { ok: false };
}
