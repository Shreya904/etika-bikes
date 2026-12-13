const DEFAULT_CMS_API_BASE_URL = "https://cms.etikabikes.com/api";

export function getServerCmsBaseUrl(): string {
  const fromEnv = process.env["CMS_API_BASE_URL"]?.trim();
  return (fromEnv || DEFAULT_CMS_API_BASE_URL).replace(/\/$/, "");
}
