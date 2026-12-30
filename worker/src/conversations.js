export const RETENTION_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;
const RETENTION_MS = RETENTION_DAYS * DAY_MS;
const DEFAULT_DAILY_LIMIT = 200;
export const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function retentionCutoff() {
  return Date.now() - RETENTION_MS;
}

export function dailyQuestionLimit(env) {
  const limit = Number(env.DAILY_QUESTION_LIMIT);
  return Number.isInteger(limit) && limit > 0 ? limit : DEFAULT_DAILY_LIMIT;
}

// Saves the question and returns its ID, or null once the site-wide limit for the last 24 hours is reached.
// The count and insert share one statement so simultaneous requests cannot slip past the limit.
export async function recordQuestion(env, conversationId, question) {
  const now = Date.now();
  const { results } = await env.CHAT_DB.prepare(`
    INSERT INTO chat_turns (id, conversation_id, created_at, question)
    SELECT ?1, ?2, ?3, ?4 WHERE (SELECT COUNT(*) FROM chat_turns WHERE created_at > ?5) < ?6
    RETURNING id
  `).bind(crypto.randomUUID(), conversationId, now, question, now - DAY_MS, dailyQuestionLimit(env)).all();
  return results[0]?.id ?? null;
}

export async function recordResult(env, id, answer, error = null) {
  await env.CHAT_DB.prepare(
    "UPDATE chat_turns SET answer = ?1, error = ?2, status = ?3 WHERE id = ?4",
  ).bind(answer, error, error ? "failed" : "answered", id).run();
}

export async function purgeExpiredConversations(env) {
  await env.CHAT_DB.prepare("DELETE FROM chat_turns WHERE created_at < ?1")
    .bind(retentionCutoff()).run();
}
