import Image from "next/image";
import { CertificateRow } from "./CertificateRow";
import styles from "../styles/certificate.module.css";

type CertificateProps = {
  tokenId?: string;
  quantity?: string;
  txHash?: string;
  name?: string;
  createdAt?: string;
};

const logoPlaceholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1f3d2b"/>
          <stop offset="100%" stop-color="#4f8a68"/>
        </linearGradient>
      </defs>
      <rect width="72" height="72" rx="12" fill="#edf6ef"/>
      <path d="M36 10c14 7 19 17 19 26 0 14-10 26-19 26S17 50 17 36c0-9 5-19 19-26Z" fill="url(#g)"/>
      <path d="M25 39c7 1 14-4 20-13" stroke="#edf6ef" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  );

const projectPlaceholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="180" viewBox="0 0 480 180">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d8eadb"/>
          <stop offset="100%" stop-color="#f3f9f4"/>
        </linearGradient>
      </defs>
      <rect width="480" height="180" fill="url(#bg)"/>
      <circle cx="430" cy="38" r="22" fill="#d2e4d6"/>
      <path d="M0 132L80 88l58 32 72-46 84 55 84-42 102 45v48H0Z" fill="#a9c8b2"/>
      <path d="M0 150L74 104l64 38 76-50 80 54 96-44 90 48v30H0Z" fill="#7ca98a"/>
      <text x="18" y="32" fill="#1f3d2b" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="700">
        Project Image
      </text>
    </svg>`,
  );

const qrPlaceholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
      <rect width="180" height="180" fill="#f5faf6"/>
      <rect x="12" y="12" width="48" height="48" fill="#1f3d2b"/>
      <rect x="18" y="18" width="36" height="36" fill="#f5faf6"/>
      <rect x="24" y="24" width="24" height="24" fill="#1f3d2b"/>
      <rect x="120" y="12" width="48" height="48" fill="#1f3d2b"/>
      <rect x="126" y="18" width="36" height="36" fill="#f5faf6"/>
      <rect x="132" y="24" width="24" height="24" fill="#1f3d2b"/>
      <rect x="12" y="120" width="48" height="48" fill="#1f3d2b"/>
      <rect x="18" y="126" width="36" height="36" fill="#f5faf6"/>
      <rect x="24" y="132" width="24" height="24" fill="#1f3d2b"/>
      <rect x="76" y="76" width="12" height="12" fill="#1f3d2b"/>
      <rect x="94" y="76" width="12" height="12" fill="#1f3d2b"/>
      <rect x="112" y="76" width="12" height="12" fill="#1f3d2b"/>
      <rect x="76" y="94" width="12" height="12" fill="#1f3d2b"/>
      <rect x="100" y="100" width="12" height="12" fill="#1f3d2b"/>
      <rect x="118" y="94" width="12" height="12" fill="#1f3d2b"/>
      <rect x="76" y="118" width="12" height="12" fill="#1f3d2b"/>
      <rect x="100" y="124" width="12" height="12" fill="#1f3d2b"/>
      <rect x="124" y="118" width="12" height="12" fill="#1f3d2b"/>
    </svg>`,
  );

const icons = {
  token: (
    <svg viewBox="0 0 24 24" role="img">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M8 10h8M8 14h5" />
    </svg>
  ),
  quantity: (
    <svg viewBox="0 0 24 24" role="img">
      <path d="M12 3c4.5 2.2 7 6 7 10.1A7 7 0 0 1 12 20a7 7 0 0 1-7-6.9C5 9 7.5 5.2 12 3Z" />
      <path d="M9 13c1.4.3 3.8-.6 6-4" />
    </svg>
  ),
  hash: (
    <svg viewBox="0 0 24 24" role="img">
      <path d="M10 13a4 4 0 0 1 0-6l2-2a4 4 0 1 1 6 6l-1 1" />
      <path d="M14 11a4 4 0 0 1 0 6l-2 2a4 4 0 1 1-6-6l1-1" />
    </svg>
  ),
  project: (
    <svg viewBox="0 0 24 24" role="img">
      <path d="M4 8a8 8 0 1 1 16 0" />
      <path d="M12 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
    </svg>
  ),
  image: (
    <svg viewBox="0 0 24 24" role="img">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="8.5" cy="10" r="1.2" />
      <path d="m4 16 5-4 3.5 3 2.5-2 5 3" />
    </svg>
  ),
  date: (
    <svg viewBox="0 0 24 24" role="img">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  ),
};

export function Certificate({
  tokenId = "{{tokenId}}",
  quantity = "{{quantity}}",
  txHash = "{{txHash}}",
  name = "{{name}}",
  createdAt = "{{createdAt}}",
}: CertificateProps) {
  return (
    <div className={styles.page}>
      <article className={styles.certificateShell}>
        <div className={styles.innerFrame}>
          <header className={styles.header}>
            <div className={styles.brandMark}>
              <Image
                src={logoPlaceholder}
                alt="CarbonVault-IQ logo"
                width={52}
                height={52}
                unoptimized
                className={styles.logo}
              />
            </div>
            <p className={styles.brandName}>CarbonVault-IQ</p>
          </header>

          <section className={styles.titleSection}>
            <h1 className={styles.title}>
              <span>Carbon Credit</span>
              <span>Certificate</span>
            </h1>
            <div className={styles.titleDivider} aria-hidden="true">
              <svg viewBox="0 0 24 24" role="img">
                <path d="M12 3c4.5 2.2 7 6 7 10.1A7 7 0 0 1 12 20a7 7 0 0 1-7-6.9C5 9 7.5 5.2 12 3Z" />
                <path d="M9 13c1.4.3 3.8-.6 6-4" />
              </svg>
            </div>
            <p className={styles.subtitle}>
              This certificate verifies the retirement of
              <br />
              carbon credits on the CarbonVault-IQ platform.
            </p>
          </section>

          <section className={styles.infoTable} aria-label="Certificate details">
            <CertificateRow icon={icons.token} label="Token ID" subLabel="(tokenId)" value={tokenId} />
            <CertificateRow
              icon={icons.quantity}
              label="Quantity"
              subLabel="(quantity)"
              value={`${quantity} tCO2e`}
            />
            <CertificateRow icon={icons.hash} label="Transaction Hash" subLabel="(txHash)" value={txHash} />
            <CertificateRow icon={icons.project} label="Project Name" subLabel="(name)" value={name} />
            <CertificateRow
              icon={icons.image}
              label="Project Image"
              subLabel="(image)"
              value={
                <div className={styles.projectImageWrap}>
                  <Image
                    src={projectPlaceholder}
                    alt="Project placeholder preview"
                    fill
                    unoptimized
                    className={styles.projectImage}
                  />
                </div>
              }
            />
            <CertificateRow icon={icons.date} label="Created Date" subLabel="(createdAt)" value={createdAt} />
          </section>

          <p className={styles.note}>
            This certificate confirms that the listed carbon credits were retired on the CarbonVault-IQ platform and
            cannot be traded, sold, or reused for any other purpose.
          </p>

          <footer className={styles.footer}>
            <section className={styles.badgeColumn} aria-label="Verification badge">
              <div className={styles.badge}>
                <svg viewBox="0 0 120 120" role="img" aria-label="Verified badge">
                  <circle cx="60" cy="60" r="56" />
                  <circle cx="60" cy="60" r="44" />
                  <path d="m42 62 12 12 24-26" />
                </svg>
              </div>
              <p className={styles.badgeText}>Retirement Verified</p>
            </section>

            <section className={styles.signatureColumn} aria-label="Signature">
              <p className={styles.signatureName}>Authorized Signatory</p>
              <div className={styles.signatureLine} />
              <p className={styles.signatureLabel}>CarbonVault-IQ Verification Desk</p>
              <p className={styles.signatureSubLabel}>Verified Certificate</p>
            </section>

            <section className={styles.qrColumn} aria-label="QR verification">
              <div className={styles.qrWrap}>
                <Image src={qrPlaceholder} alt="QR code placeholder" width={124} height={124} unoptimized />
              </div>
              <p className={styles.qrText}>Verify Certificate</p>
              <p className={styles.qrSubText}>Scan to verify on CarbonVault-IQ</p>
            </section>
          </footer>
        </div>
      </article>
    </div>
  );
}
