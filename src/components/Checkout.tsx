/** Checkout button: opens the hosted Polar checkout for a product. */
export default function Checkout({ href, label, className }: { href: string; label: string; className?: string }) {
  return (
    <a className={className} href={href} rel="noopener">
      {label}
    </a>
  );
}
