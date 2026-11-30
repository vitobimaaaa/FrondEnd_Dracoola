import { motion, useReducedMotion } from 'framer-motion';

export default function PageTransition({ children, pageKey }) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            key={pageKey}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={
                shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.5, ease: [0.25, 1, 0.40, 1] }
            }
        >
            {children}
        </motion.div>
    );
}
