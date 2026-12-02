import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../locales/i18n.js';
import { referralCodeFromPath } from '../client/referral.js';
import { appWindowQuery, getPwaPlatform, isAppWindow, registerAppWorker } from './pwa.js';
import styles from './install-pwa.module.css';

interface InstallPrompt extends Event {
  prompt(): Promise<unknown>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function InstallPwa() {
  const { t } = useTranslation();
  const promptRef = useRef<InstallPrompt | null>(null);
  const guidance = useRef<HTMLParagraphElement>(null);
  const [canPrompt, setCanPrompt] = useState(false);
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  const installMethod = (navigator as Navigator & { install?: () => Promise<unknown> }).install;
  const nativeInstall = window.isSecureContext && typeof installMethod === 'function' ? installMethod : undefined;
  const platform = getPwaPlatform();
  const referral = referralCodeFromPath(window.location.pathname);
  const inviteUrl = referral ? new URL(`/r/${referral}`, window.location.origin).href : null;

  useEffect(() => {
    const displayMode = window.matchMedia(appWindowQuery);
    const openIfInstalled = () => { if (isAppWindow()) window.location.reload(); };
    const capture = (event: Event) => {
      event.preventDefault();
      promptRef.current = event as InstallPrompt;
      setCanPrompt(true);
    };
    window.addEventListener('beforeinstallprompt', capture);
    displayMode.addEventListener('change', openIfInstalled);
    if (window.isSecureContext && 'serviceWorker' in navigator) void registerAppWorker().catch(() => {});
    openIfInstalled();
    return () => {
      window.removeEventListener('beforeinstallprompt', capture);
      displayMode.removeEventListener('change', openIfInstalled);
    };
  }, []);

  async function install() {
    const prompt = promptRef.current;
    if (!nativeInstall && !prompt) return;
    promptRef.current = null;
    guidance.current?.focus();
    setCanPrompt(false);
    setStatus('pwa.installing');
    try {
      if (nativeInstall) {
        await nativeInstall.call(navigator);
        setStatus('pwa.launch');
      } else if (prompt) {
        await prompt.prompt();
        const { outcome } = await prompt.userChoice;
        setStatus(outcome === 'accepted' ? 'pwa.launch' : 'pwa.dismissed');
      }
    } catch {
      setStatus('pwa.manualFallback');
    }
  }

  return <main className={styles.pwaPage} aria-labelledby="pwa-title">
    <div className={styles.pwaCard}>
      <img className={styles.pwaIcon} src="/icons/tape-192.png" width="64" height="64" alt="" />
      <h1 id="pwa-title">{t('pwa.title')}</h1>
      <p>{t('pwa.description')}</p>
      {(nativeInstall || canPrompt) && status !== 'pwa.installing' &&
        status !== 'pwa.launch' && <button className={styles.pwaPrimary} type="button" onClick={() => void install()}>{t('pwa.install')}</button>}
      <p ref={guidance} tabIndex={-1}>{t(`pwa.instructions.${platform}`)}</p>
      {status && <p role="status">{t(status)}</p>}
      {inviteUrl && <div className={styles.pwaInvite}>
        <p>{t('pwa.invite')}</p>
        <input aria-label={t('pwa.inviteLink')} type="url" value={inviteUrl} readOnly onFocus={(event) => event.currentTarget.select()} />
        {navigator.clipboard && <button type="button" className={styles.pwaSecondary} onClick={() => {
          void navigator.clipboard.writeText(inviteUrl).then(() => setCopied(true), () => setCopied(false));
        }}>{t('pwa.copyInvite')}</button>}
        {copied && <p role="status">{t('pwa.copied')}</p>}
      </div>}
    </div>
  </main>;
}
