import { useInView } from '../../hooks/useScrollAnimations.js';

/**
 * Reveals its children when they scroll into view.
 * variant: 'up' (default) | 'scale'. delay (ms) staggers siblings.
 */
export default function Reveal({ children, variant = 'up', delay = 0, as: Tag = 'div', className = '', ...rest }) {
  const [ref, inView] = useInView();
  const variantCls = variant === 'scale' ? 'reveal-scale' : '';
  return (
    <Tag
      ref={ref}
      style={{ '--reveal-delay': `${delay}ms` }}
      className={`reveal ${variantCls} ${inView ? 'is-visible' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
