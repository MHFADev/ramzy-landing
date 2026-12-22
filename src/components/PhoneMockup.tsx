import { assetPath } from '../data/links';

interface PhoneMockupProps {
  alt: string;
  eager?: boolean;
  className?: string;
}

export function PhoneMockup({ alt, eager = false, className = '' }: PhoneMockupProps) {
  return (
    <div className={`phone ${className}`.trim()}>
      <div className="phone__screen">
        <picture>
          <source srcSet={assetPath('assets/screens/dashboard-v419.webp')} type="image/webp" />
          <img
            src={assetPath('assets/screens/dashboard-v419.webp')}
            alt={alt}
            width={720}
            height={1612}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={eager ? 'high' : 'auto'}
          />
        </picture>
      </div>
    </div>
  );
}
