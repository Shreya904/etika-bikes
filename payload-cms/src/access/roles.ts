// LOCAL TEST STAND-IN ONLY. Your CMS project already has src/access/roles.ts — do not copy this file.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AccessArgs = { req: { user?: any } };
export const isAdmin = ({ req }: AccessArgs): boolean => req.user?.role === "admin";
export const isEditorOrAdmin = ({ req }: AccessArgs): boolean =>
  req.user?.role === "admin" || req.user?.role === "editor";
