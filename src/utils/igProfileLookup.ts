/**
 * Pull a numeric Instagram user id out of a profile HTML document.
 * Only an id sitting next to this username counts. profilePage_ and target_id
 * are not tied to the username, so they stay candidates for a later check.
 */

export function extractUserIdFromProfileHtml(html: string, username: string): string | null {
  if (!html || !username) {
    return null;
  }

  const escaped = username.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const nearbyId = new RegExp(
    `"username"\\s*:\\s*"${escaped}"[\\s\\S]{0,500}?"(?:id|pk|pk_id)"\\s*:\\s*"?(\\d{5,})"`,
    'i',
  );
  const nearbyIdReverse = new RegExp(
    `"(?:id|pk|pk_id)"\\s*:\\s*"?(\\d{5,})"?[\\s\\S]{0,500}?"username"\\s*:\\s*"${escaped}"`,
    'i',
  );

  return html.match(nearbyId)?.[1] ?? html.match(nearbyIdReverse)?.[1] ?? null;
}

/** Ids that appear in the page but are not paired with the username. */
export function extractUnboundProfileIds(html: string): string[] {
  if (!html) {
    return [];
  }
  const ids: string[] = [];
  const seen = new Set<string>();
  const patterns = [/profilePage_(\d{5,})/g, /"target_id"\s*:\s*"(\d{5,})"/g];
  for (const pattern of patterns) {
    let match = pattern.exec(html);
    while (match) {
      if (!seen.has(match[1])) {
        seen.add(match[1]);
        ids.push(match[1]);
      }
      match = pattern.exec(html);
    }
  }
  return ids;
}
