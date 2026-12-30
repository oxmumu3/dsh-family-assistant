// Owner actions must still refer to exactly one live workspace. Never use a
// cached path if the current environment is missing or ambiguous.
export function registeredOnce(ctx, root, id) {
  if (!id || !root || typeof id !== 'string' || typeof root !== 'string') return false;
  try {
    const registry = ctx.get('workspaceRegistry', false);
    const rows = registry.list();
    if (!Array.isArray(rows)) return false;
    let seen = false;
    for (const row of rows) {
      const env = row.defaultEnvironmentId;
      const path = env === undefined ? row.path : registry.environments.mainDirectory(env);
      if (typeof path !== 'string' || !path || (env !== undefined && (!env || typeof env !== 'string'))) return false;
      if (row.id !== id && path !== root) continue;
      if (seen || row.id !== id || path !== root) return false;
      seen = true;
    }
    return seen;
  } catch {
    return false;
  }
}
