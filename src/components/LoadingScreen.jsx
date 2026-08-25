import { motion } from 'framer-motion'
import './LoadingScreen.css'

const LoadingScreen = () => (
  <motion.div
    className="loading"
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5, ease: 'easeOut' }}
  >
    <div className="loading__spinner" />
  </motion.div>
)

export default LoadingScreen
