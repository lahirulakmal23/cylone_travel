"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass, UsersRound } from "lucide-react";
import styles from "./PlanTripSection.module.css";

export default function PlanTripSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className={styles.section} aria-labelledby="plan-trip-heading">
      <div className={styles.inner}>
        <div className={styles.collage} aria-label="Scenes from Sri Lanka">
          <motion.div
            className={styles.tallPhoto}
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <Image
              src="/images/adventure.jpg"
              alt="Traveller overlooking Sri Lanka's hill country"
              fill
              sizes="(max-width: 900px) 50vw, 25vw"
              className={styles.photo}
            />
          </motion.div>
          <motion.div
            className={styles.topPhoto}
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <Image
              src="/images/nine-arch.jpg"
              alt="Train crossing the Nine Arch Bridge"
              fill
              sizes="(max-width: 900px) 50vw, 25vw"
              className={styles.photo}
            />
          </motion.div>
          <motion.div
            className={styles.bottomPhoto}
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.24 }}
          >
            <Image
              src="/images/beaches.webp"
              alt="Palm tree beside a Sri Lankan beach"
              fill
              sizes="(max-width: 900px) 50vw, 25vw"
              className={styles.photo}
            />
          </motion.div>
        </div>

        <motion.div
          className={styles.content}
          initial={reduceMotion ? false : { opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <p className={styles.eyebrow}>Let&apos;s Go Together</p>
          <h2 id="plan-trip-heading">Plan Your Trip<br />With Us</h2>
          <p className={styles.description}>
            From ancient cities to misty mountains and golden beaches, we&apos;ll help you shape a Sri Lankan journey around what you love.
          </p>

          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.icon}><Compass size={30} strokeWidth={1.7} /></span>
              <div>
                <h3>Exclusive Trip</h3>
                <p>Choose the places and experiences that make the journey yours.</p>
              </div>
            </div>
            <div className={styles.feature}>
              <span className={styles.icon}><UsersRound size={30} strokeWidth={1.7} /></span>
              <div>
                <h3>Professional Guide</h3>
                <p>Explore with knowledgeable local guides by your side.</p>
              </div>
            </div>
          </div>

          <Link href="/trip-plan" className={styles.button}>
            Plan My Trip <ArrowRight size={19} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
