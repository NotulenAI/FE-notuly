import { db } from '~/lib/db/index';
import { meetings } from '~/lib/db/schema';
import { eq, and, ilike, isNull } from 'drizzle-orm';

export async function all(search?: string, limit: number = 20) {
  const results = await db
    .select()
    .from(meetings)
    .where(
      and(
        isNull(meetings.deleted_at),
        search ? ilike(meetings.name, `%${search}%`) : undefined,
      ),
    )
    .limit(limit);

  return results;
}

export async function get(id: string) {
  const [meeting] = await db
    .select()
    .from(meetings)
    .where(and(isNull(meetings.deleted_at), eq(meetings.id, id)));
  return meeting;
}

export async function create(data: {
  name: string;
  agenda: string;
  note: string;
  location: string;
  created_by?: string;
}) {
  // default user
  data.created_by = 'ef658e06-c3ba-4007-86f6-74456e029037';

  const [meeting] = await db.insert(meetings).values(data).returning();
  return meeting;
}

export async function update(id: string, data: Record<string, any>) {
  data.updated_at = new Date();
  // default user
  data.updated_by = 'ef658e06-c3ba-4007-86f6-74456e029037';

  const [meeting] = await db
    .update(meetings)
    .set(data)
    .where(and(isNull(meetings.deleted_at), eq(meetings.id, id)))
    .returning();

  return meeting;
}

export async function destroy(id: string) {
  const [meeting] = await db
    .update(meetings)
    .set({
      deleted_at: new Date(),
      deleted_by: 'ef658e06-c3ba-4007-86f6-74456e029037',
    })
    .where(and(isNull(meetings.deleted_at), eq(meetings.id, id)))
    .returning();

  return meeting;
}
