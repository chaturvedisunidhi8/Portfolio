import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper-100">
      <div className="container-page py-10">
        <p className="font-display text-base font-semibold tracking-[-0.01em] text-ink-900">
          {profile.name}
        </p>
        <p className="mt-1 text-sm text-ink-500">{profile.fullTitle}</p>
      </div>
    </footer>
  );
}
