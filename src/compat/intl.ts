import { defaultLocale, isLocale, type Locale } from "@/i18n";
import ca from "@/messages/ca.json";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import { useParams } from "./navigation";

type Messages = Record<string, Record<string, string>>;
const messages: Record<Locale, Messages> = { es, en, ca };

// Stand-in for next-intl's useTranslations: t("key") within one namespace.
export function useTranslations(namespace: string) {
  const { lang } = useParams();
  const locale = isLocale(lang) ? lang : defaultLocale;
  const scoped = messages[locale][namespace];
  return (key: string): string => scoped?.[key] ?? key;
}
