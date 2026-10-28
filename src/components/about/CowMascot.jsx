import React from 'react';
import { motion } from 'framer-motion';

export default function CowMascot({ className = "" }) {
  return (
    <div className={`relative flex items-end justify-end select-none pointer-events-none ${className}`}>
      {/* Baby Calf (Anak Sapi) - placed to the LEFT of the adult cow */}
      <motion.div
        animate={{ y: [0, -4, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-[44%] z-20 -mr-8 sm:-mr-10 lg:-mr-14 mb-0.5 filter drop-shadow-lg"
      >
        <img
          src="/images/cow-baby.svg"
          alt="Greenfields Baby Calf Mascot"
          className="w-full h-auto object-contain"
        />
      </motion.div>

      {/* Adult Cow (Sapi Dewasa) - placed on the RIGHT */}
      <motion.div
        animate={{ y: [0, -5, 0], rotate: [0, 1.5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="w-[68%] z-10 filter drop-shadow-xl"
      >
        <img
          src="/images/cow-full.svg"
          alt="Greenfields Dairy Cow Mascot"
          className="w-full h-auto object-contain"
        />
      </motion.div>
    </div>
  );
}
