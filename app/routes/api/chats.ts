import { db } from '~/lib/db/index';
import { chat_sessions, chat_messages } from '~/lib/db/schema';
import { eq, and, ilike, isNull } from 'drizzle-orm';

export async function all(search?: string, limit: number = 20) {
  const results = await db
    .select()
    .from(chat_sessions)
    .where(
      and(
        isNull(chat_sessions.deleted_at),
        search ? ilike(chat_sessions.title, `%${search}%`) : undefined,
      ),
    )
    .limit(limit);

  return results;
}

export async function get(id: string) {
  const [session] = await db
    .select()
    .from(chat_sessions)
    .where(and(isNull(chat_sessions.deleted_at), eq(chat_sessions.id, id)));

  if (!session) return null;

  const messages = await db
    .select()
    .from(chat_messages)
    .where(eq(chat_messages.chat_session_id, id))
    .orderBy(chat_messages.created_at);

  return { ...session, messages };
}

export async function create(data: Record<string, any>) {
  // default user
  data.created_by = 'ef658e06-c3ba-4007-86f6-74456e029037';

  const [session] = await db.insert(chat_sessions).values(data).returning();
  return session;
}

export async function update(id: string, data: Record<string, any>) {
  data.updated_at = new Date();
  // default user
  data.updated_by = 'ef658e06-c3ba-4007-86f6-74456e029037';

  const [session] = await db
    .update(chat_sessions)
    .set(data)
    .where(and(isNull(chat_sessions.deleted_at), eq(chat_sessions.id, id)))
    .returning();

  return session;
}

export async function destroy(id: string) {
  const [session] = await db
    .update(chat_sessions)
    .set({
      deleted_at: new Date(),
      deleted_by: 'ef658e06-c3ba-4007-86f6-74456e029037',
    })
    .where(and(isNull(chat_sessions.deleted_at), eq(chat_sessions.id, id)))
    .returning();

  return session;
}
