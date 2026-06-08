import { motion, AnimatePresence } from 'framer-motion';

const fmt = (n) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(n || 0);

export default function SummaryStats({ total, gastoMasAlto, count, filtered }) {
  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  const valueTransition = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.2, ease: 'easeInOut' },
  };

  return (
    <motion.section
      className="band band--invert"
      aria-label="Resumen de gastos"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <div className="band__title riso-mis" data-text="Resumen">
        Resumen {filtered ? '· filtrado' : '· total'}
      </div>
      <p className="band__count">
        {count === 0
          ? 'Sin gastos cargados todavía.'
          : `${count} ${count === 1 ? 'gasto' : 'gastos'} ${filtered ? 'en esta categoría' : 'en el libro'}.`}
      </p>
      <motion.dl className="summary__facts" layout>
        <motion.div className="fact fact--accent" variants={itemVariants} layout>
          <dt>Total</dt>
          <dd style={{ overflow: 'hidden', position: 'relative' }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={total}
                {...valueTransition}
                style={{ display: 'inline-block' }}
              >
                {fmt(total)}
              </motion.span>
            </AnimatePresence>
          </dd>
        </motion.div>
        <motion.div className="fact" variants={itemVariants} layout>
          <dt>Gasto más alto</dt>
          <dd style={{ overflow: 'hidden', position: 'relative' }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={gastoMasAlto ? gastoMasAlto.monto : 'none'}
                {...valueTransition}
                style={{ display: 'inline-block' }}
              >
                {gastoMasAlto ? fmt(gastoMasAlto.monto) : '—'}
              </motion.span>
            </AnimatePresence>
          </dd>
        </motion.div>
        <motion.div className="fact" variants={itemVariants} layout>
          <dt>De</dt>
          <dd style={{ overflow: 'hidden', position: 'relative' }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={gastoMasAlto ? gastoMasAlto.descripcion : 'none'}
                {...valueTransition}
                style={{ display: 'inline-block' }}
              >
                {gastoMasAlto ? gastoMasAlto.descripcion : '—'}
              </motion.span>
            </AnimatePresence>
          </dd>
        </motion.div>
        <motion.div className="fact" variants={itemVariants} layout>
          <dt>Categoría del máximo</dt>
          <dd style={{ overflow: 'hidden', position: 'relative' }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={gastoMasAlto ? gastoMasAlto.categoria : 'none'}
                {...valueTransition}
                style={{ display: 'inline-block' }}
              >
                {gastoMasAlto ? gastoMasAlto.categoria : '—'}
              </motion.span>
            </AnimatePresence>
          </dd>
        </motion.div>
      </motion.dl>
    </motion.section>
  );
}