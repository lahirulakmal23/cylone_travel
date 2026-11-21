"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { POSTS } from "../../data/postData";
import styles from "./WhatsNew.module.css";

const storyIds = [5, 1, 6, 2];
const stories = storyIds.map((id) => POSTS.find((post) => post.id === id)!).map((post) => ({
  ...post,
  image: post.id === 6 ? "/images/perahara.webp" : post.image,
}));

export default function WhatsNew() {
  const reduceMotion = useReducedMotion();

  return (
    <section className={styles.section} aria-labelledby="whats-new-heading">
      <Image src="/images/beaches.webp" alt="" fill sizes="100vw" className={styles.background} />
      <div className={styles.overlay} />

      <div className={styles.content}>
        <motion.div
          className={styles.header}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className={styles.eyebrow}><span />◆&nbsp; Stay updated &nbsp;◆<span /></p>
            <h2 id="whats-new-heading">What&apos;s <span>New</span></h2>
            <p className={styles.subtitle}>Fresh stories. Timeless traditions. More of Sri Lanka.</p>
          </div>
          <Link href="/blog" className={styles.explore}>Explore what&apos;s new <ArrowRight size={19} /></Link>
        </motion.div>

        <div className={styles.grid}>
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              <Link href={`/blog/${story.id}`} className={styles.card} aria-label={`Discover the story: ${story.title}`}>
                <Image src={story.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className={styles.cardImage} />
                <span className={styles.cardShade} />
                <span className={styles.cardContent}>
                  <span className={styles.category}>{story.category}</span>
                  <span className={styles.cardTitle}>{story.title}</span>
                  <span className={styles.description}>{story.description}</span>
                </span>
                <span className={styles.cardFooter}><span>Discover the story</span><span className={styles.roundArrow}><ArrowUpRight size={20} /></span></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
