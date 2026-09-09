'use client';

import { useEffect, useState } from "react";

const TITLES = ['Frontend Developer', 'Full-Stack Developer', 'Mobile Frontend Developer', 'UI/UX Designer', 'Graphic Designer'];

export default function Typewriter() {
    const [titleIndex, setTitleIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('');
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const title = TITLES[titleIndex];

        let delay = deleting ? 45 : 80;

        if (!deleting && displayedText === title) {
            delay = 1500;
        }

        const timeout = window.setTimeout(() => {
            if (!deleting) {
                if (displayedText === title) {
                    setDeleting(true);
                    return;
                }
                setDisplayedText(title.slice(0, displayedText.length + 1));
                return;
            }

            if (displayedText.length > 0){
                setDisplayedText(title.slice(0, displayedText.length - 1));
                return;
            }
            setDeleting(false);

            setTitleIndex((current) => (current + 1) % TITLES.length);
        }, delay);

        return () => {
            window.clearTimeout(timeout);
        };
    }, [deleting, displayedText, titleIndex]);

    return (
        <div className="flex min-h-9 items-center font-mono text-lg font-medium text-cyan-300 sm:text-xl md:text-2xl">
            <span className="mr-2 text-fuchsia-400">&gt;</span>
            <span>{displayedText}</span>
            <span className="cursor-blink ml-1 inline-block h-6 w-0.5 bg-fuchsia-400" />
        </div>
    );
}