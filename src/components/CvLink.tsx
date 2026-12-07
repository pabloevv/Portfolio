import { useId, useState } from 'react';
import { IconDownload } from '@tabler/icons-react';
import { profile } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';
declare const __CV_AVAILABLE__: boolean;
export default function CvLink({ compact = false }: {
    compact?: boolean;
}) {
    const { t } = useLanguage();
    const [notice, setNotice] = useState(false);
    const id = useId();
    return <span className="cv-wrap">
    <a className={`button ${compact ? 'button-small' : 'button-secondary'}`} href={`${import.meta.env.BASE_URL}cv/Pablo_Valenciano_CV.pdf`} download="Pablo_Valenciano_CV.pdf" onClick={event => {
            if (!__CV_AVAILABLE__) {
                event.preventDefault();
                setNotice(!notice);
            }
        }} aria-describedby={notice ? id : undefined}>
      <IconDownload size={17} stroke={1.75} aria-hidden="true"/>{t("Download CV ")}</a>
    {notice && <span role="status" className="cv-notice" id={id}>{t("The PDF is being prepared. ")}<a href={`mailto:${profile.email}?subject=CV%20request`}>{t("Request a copy by email.")}</a></span>}
  </span>;
}
