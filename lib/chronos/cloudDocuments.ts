import type { Pool } from 'pg';

export function documentStore(db: Pick<Pool, 'query'>, space: string) {
  async function readDocument<T>(owner: string, key: string): Promise<{ value: T; revision: number } | null> {
    const result = await db.query('SELECT value, revision FROM chronos_cloud_documents_v1 WHERE namespace=$1 AND owner_id=$2 AND key=$3', [space, owner, key]);
    return result.rows[0] || null;
  }
  async function writeDocument(owner: string, key: string, value: unknown, expectedRevision?: number) {
    const params = [space, owner, key, JSON.stringify(value)];
    if (expectedRevision === 0) {
      try {
        const result = await db.query(`INSERT INTO chronos_cloud_documents_v1(namespace,owner_id,key,value) VALUES($1,$2,$3,$4::jsonb) RETURNING revision`, params);
        return result.rows[0]?.revision as number | undefined;
      } catch (error) {
        if ((error as { code?: string }).code === '23505') return undefined;
        throw error;
      }
    }
    if (expectedRevision !== undefined) {
      const result = await db.query(`UPDATE chronos_cloud_documents_v1 SET value=$4::jsonb,revision=revision+1,updated_at=now()
        WHERE namespace=$1 AND owner_id=$2 AND key=$3 AND revision=$5 RETURNING revision`, [...params, expectedRevision]);
      return result.rows[0]?.revision as number | undefined;
    }
    const result = await db.query(`INSERT INTO chronos_cloud_documents_v1(namespace,owner_id,key,value) VALUES($1,$2,$3,$4::jsonb)
      ON CONFLICT(namespace,owner_id,key) DO UPDATE SET value=EXCLUDED.value,revision=chronos_cloud_documents_v1.revision+1,updated_at=now() RETURNING revision`, params);
    return result.rows[0]?.revision as number | undefined;
  }
  return { readDocument, writeDocument };
}
