"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Drama } from "lucide-react";
import { festivals } from "../../data/events";
import styles from "./Events.module.css";

export default function Events() {
  const [active, setActive] = useState(0);

  return (
    <section className={styles.section} aria-labelledby="events-heading">
      <div className={styles.intro}>
        <p className={styles.eyebrow}><span />◆&nbsp; Celebrate the spirit of Sri Lanka &nbsp;◆<span /></p>
        <h2 id="events-heading">Upcoming Events and <em>Festivals</em></h2>
        <div className={styles.introRow}>
          <p>From ancient traditions to exciting modern celebrations, experience the vibrant culture and soul of Sri Lanka.</p>
          <Link className={styles.allEvents} href="/events"><Drama size={18} /> View All Events <ArrowRight size={19} /></Link>
        </div>
      </div>

      <div className={styles.carousel} aria-label="Festival highlights">
        {festivals.map((festival, index) => {
          const rawOffset = (index - active + festivals.length) % festivals.length;
          const position = rawOffset > 2 ? rawOffset - festivals.length : rawOffset;

          return (
            <article className={styles.card} data-position={position} key={festival.title} aria-hidden={position !== 0}>
              <Image src={festival.image} alt="" fill sizes="(max-width: 640px) 90vw, 440px" className={styles.photo} />
              <div className={styles.shade} />
              <span className={styles.date}><CalendarDays size={16} />{festival.season}</span>
              <div className={styles.cardText}>
                <p className={styles.place}>{festival.location}</p>
                <h3>{festival.title}</h3>
                <span className={styles.accent} />
                <p>{festival.description}</p>
              </div>
            </article>
          );
        })}
        <button className={`${styles.arrow} ${styles.previous}`} type="button" aria-label="Previous festival" onClick={() => setActive((current) => (current - 1 + festivals.length) % festivals.length)}><ChevronLeft size={24} /></button>
        <button className={`${styles.arrow} ${styles.next}`} type="button" aria-label="Next festival" onClick={() => setActive((current) => (current + 1) % festivals.length)}><ChevronRight size={24} /></button>
      </div>
      <p className={styles.count} aria-live="polite">{String(active + 1).padStart(2, "0")} <span>/ {String(festivals.length).padStart(2, "0")}</span></p>
    </section>
  );
}
