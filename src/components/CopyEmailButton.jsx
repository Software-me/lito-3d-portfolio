import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { twMerge } from "tailwind-merge";

const DEFAULT_EMAIL = "leclevia@my365.bellevue.edu";

export default function CopyEmailButton({
  base = import.meta.env.BASE_URL,
  email = DEFAULT_EMAIL,
  buttonClassName,
}) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    void navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.button
      type="button"
      onClick={copyToClipboard}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 1.03 }}
      className={twMerge(
        "relative w-[12rem] cursor-pointer overflow-hidden rounded-full px-1 py-4 text-center text-sm font-light",
        "bg-primary text-indigo-100",
        buttonClassName
      )}
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            className="flex items-center justify-center gap-2"
            key="copied"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.1, ease: "easeInOut" }}
          >
            <img src={`${base}assets/copy-done.svg`} className="w-5" alt="" />
            Copied
          </motion.span>
        ) : (
          <motion.span
            className="flex items-center justify-center gap-2"
            key="copy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
          >
            <img src={`${base}assets/copy.svg`} className="w-5" alt="" />
            Copy Email Address
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
