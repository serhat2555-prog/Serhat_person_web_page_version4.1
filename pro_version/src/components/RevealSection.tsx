"use client";

import { motion } from "motion/react";

interface RevealSectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function RevealSection({ id, className = "", children }: RevealSectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
