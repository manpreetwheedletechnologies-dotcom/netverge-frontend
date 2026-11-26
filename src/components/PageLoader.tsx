/** No spinner: just reserves space so the footer doesn't jump while data arrives. */
export default function PageLoader() {
  return <div className="min-h-[100vh]" aria-hidden />;
}
