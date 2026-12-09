import { motion } from 'framer-motion'

/** Gentle, once-only entrance. Disabled automatically for reduced-motion users via MotionConfig. */
export default function Reveal({ as = 'div', delay = 0, y = 16, className, children, ...rest }) {
  const Component = motion[as]
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  )
}
