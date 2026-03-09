import { useEffect, useRef } from 'react';

interface UseIntersectionObserverProps {
    onIntersect: () => void;
    enabled?: boolean;
    rootMargin?: string;
    threshold?: number;
}

export function useIntersectionObserver({
    onIntersect,
    enabled = true,
    rootMargin = '100px',
    threshold = 1.0,
}: UseIntersectionObserverProps) {
    const targetRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!enabled || !targetRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    onIntersect();
                }
            },
            {
                root: null,
                rootMargin,
                threshold,
            }
        );

        const el = targetRef.current;
        observer.observe(el);

        return () => {
            observer.unobserve(el);
        };
    }, [enabled, onIntersect, rootMargin, threshold]);

    return { targetRef };
}
