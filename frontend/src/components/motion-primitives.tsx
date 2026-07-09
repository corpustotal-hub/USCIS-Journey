"use client";

import React from "react";
import { motion } from "framer-motion";

export function MotionStagger({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className}>{children}</motion.div>;
}

export function MotionSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <motion.section className={className}>{children}</motion.section>;
}

export function MotionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className}>{children}</motion.div>;
}

export const cardHover = {
  whileHover: { y: -3, transition: { duration: 0.18 } },
};

export const pressDown = {
  whileTap: { scale: 0.98 },
};
