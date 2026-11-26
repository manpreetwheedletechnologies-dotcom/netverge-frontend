import { forwardRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import type { AnchorHTMLAttributes } from 'react';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string };

/** Drop-in for next/link: client-side routing for internal paths, plain <a> for external/hash/tel/mailto/new-tab. */
const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, target, children, ...rest }, ref) {
  const external = /^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(href) || target === '_blank';
  if (external) return <a ref={ref} href={href} target={target} {...rest}>{children}</a>;
  return <RouterLink ref={ref} to={href} {...(rest as any)}>{children}</RouterLink>;
});

export default Link;
