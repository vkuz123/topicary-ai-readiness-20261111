/** Local fixture state only: IDs and generations are not live credentials. */
export const emptyState = () => ({ schema: 1, keys: {}, events: [] });
export function createKey(state, name) {
  if (!/^[a-z][a-z0-9-]{0,39}$/.test(name)) throw Error("Use a short lowercase name, such as demo.");
  const id = `key-${name}`;
  if (state.keys[id]) throw Error("That fixture key already exists. Choose another name or reset the fixture.");
  const key = { id, generation: 1, revoked: false };
  state.keys[id] = key;
  state.events.push({ action: "create", keyId: id, generation: 1 });
  return { ...key };
}
export function rotateKey(state, id) {
  const key = state.keys[id];
  if (!key || key.revoked) throw Error("Create an active fixture API key before rotating it.");
  key.generation += 1;
  state.events.push({ action: "rotate", keyId: id, generation: key.generation });
  return { ...key };
}
export function revokeKey(state, id) {
  const key = state.keys[id];
  if (!key) throw Error("Fixture API key not found.");
  key.revoked = true;
  state.events.push({ action: "revoke", keyId: id, generation: key.generation });
  return { ...key };
}
export function forensicBundle(state) {
  return { schema: 1, product: "Beacon API", kind: "forensic-bundle", events: structuredClone(state.events) };
}
