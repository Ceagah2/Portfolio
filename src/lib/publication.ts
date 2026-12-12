export const previewEnabled =
  process.env.PORTFOLIO_PREVIEW === "1" ||
  process.env.NODE_ENV === "development";
export type State = "draft" | "review" | "preview" | "published";
export function visible<T extends { state: State }>(
  entries: T[],
  preview = previewEnabled,
) {
  return entries.filter(
    (e) => e.state === "published" || (preview && e.state === "preview"),
  );
}
