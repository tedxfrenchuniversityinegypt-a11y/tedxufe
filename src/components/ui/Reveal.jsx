import { motion } from 'framer-motion'
import { fadeUp } from '../../lib/motion'

/**
 * Small wrapper that fades + lifts its children into view once.
 * `delay` lets you stagger sibling reveals without defining new variants.
 */
export default function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ ...fadeUp.visible.transition, delay }}
    >
      {children}
    </motion.div>
  )
}
