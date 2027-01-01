'use client';

import { useRef } from 'react';
import { ArrowUpRight, Clock3, X } from 'lucide-react';

type CourseActionsProps = {
  courseName: string;
  fee: string;
  duration: string;
  description: string;
  highlights: string[];
  variant?: 'carousel' | 'catalog' | 'feature';
};

export default function CourseActions({
  courseName,
  fee,
  duration,
  description,
  highlights,
  variant = 'catalog',
}: CourseActionsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const registerUrl = `https://wa.me/916202018140?text=${encodeURIComponent(
    `Hi Ankit Yadav, I want to register for the ${courseName} course. Please let me know the further process.`,
  )}`;

  return (
    <>
      <div className={`course-card-actions course-card-actions--${variant}`}>
        <button className="course-card-action course-card-view" type="button" onClick={() => dialogRef.current?.showModal()}>
          Details
        </button>
        <a className="course-card-action course-card-register" href={registerUrl} target="_blank" rel="noreferrer">
          Register <ArrowUpRight size={13} aria-hidden="true"/>
        </a>
      </div>
      <dialog
        ref={dialogRef}
        className="course-quick-view"
        aria-labelledby="course-quick-view-title"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button className="course-quick-view-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close course details">
          <X size={19}/>
        </button>
        <span className="course-quick-view-kicker">AYD AI · COURSE DETAILS</span>
        <h2 id="course-quick-view-title">{courseName}</h2>
        <div className="course-quick-view-facts">
          <span><b>Course fee</b><strong>{fee}</strong></span>
          <span><b>Duration</b><strong><Clock3 size={14}/>{duration}</strong></span>
        </div>
        <p className="course-quick-view-description">{description}</p>
        <h3>What you’ll learn</h3>
        <ul>{highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
        <p className="course-quick-view-note">Next batch dates and schedule are shared during enquiry. Contact us to confirm availability.</p>
        <a className="course-quick-view-register" href={registerUrl} target="_blank" rel="noreferrer">
          Register on WhatsApp <ArrowUpRight size={16} aria-hidden="true"/>
        </a>
      </dialog>
    </>
  );
}
