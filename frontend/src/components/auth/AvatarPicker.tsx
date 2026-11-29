import { motion, AnimatePresence } from 'framer-motion';
import { AVATARS } from '../../utils/constants';
import { UserRound } from 'lucide-react';

interface Props {
  selected: string;
  onSelect: (avatar: string) => void;
}

export default function AvatarPicker({ selected, onSelect }: Props) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
        <UserRound size={16} className="text-violet-400" />
        Choisis ton avatar
      </label>
      <div className="grid grid-cols-5 gap-2">
        {AVATARS.map((a, i) => (
          <motion.button
            key={a}
            type="button"
            onClick={() => onSelect(a)}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.03, type: 'spring', bounce: 0.5 }}
            whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
            whileTap={{ scale: 0.9 }}
            className={`aspect-square text-3xl rounded-xl flex items-center justify-center transition-all duration-200 relative emoji ${
              selected === a
                ? 'bg-gradient-to-br from-indigo-500 to-cyan-500 ring-2 ring-cyan-300 shadow-lg shadow-cyan-500/50'
                : 'bg-slate-800 hover:bg-slate-700'
            }`}
          >
            {a}
            <AnimatePresence>
              {selected === a && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 text-white text-xs flex items-center justify-center font-bold"
                >
                  ✓
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>

      <motion.div
        key={selected}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mt-3 text-center"
      >
        <span className="text-xs text-slate-400">Ton avatar : </span>
        <span className="text-3xl emoji align-middle ml-1">{selected}</span>
      </motion.div>
    </div>
  );
}