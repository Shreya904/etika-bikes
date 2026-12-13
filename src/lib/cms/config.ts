// Holds the CMS base URL for code that runs on both the server and in the browser.
// The server sets it from CMS_API_BASE_URL; the browser receives it from the page loader.
let cmsBaseUrl = "";

export function setCmsBaseUrl(value: string) {
  cmsBaseUrl = value;
}

export function getCmsBaseUrl(): string {
  return cmsBaseUrl;
}
