import { useEffect } from 'react';
import { useI18n } from '@/lib/i18n';

function baseTitle(): string {
	if (typeof window === 'undefined') return 'Autional';
	const cfg = (window as Window & { __APP_CONFIG__?: Record<string, unknown> }).__APP_CONFIG__;
	const value = cfg?.VITE_BRAND_NAME;
	return typeof value === 'string' && value.trim() ? value.trim() : 'Autional';
}

export function usePageTitle(i18nKey?: string, fallback?: string) {
	const { t } = useI18n();

	useEffect(() => {
		const title = i18nKey ? t(i18nKey) : fallback;
		const base = baseTitle();
		document.title = title ? `${base} — ${title}` : base;

		return () => {
			document.title = base;
		};
	}, [i18nKey, fallback, t]);
}
