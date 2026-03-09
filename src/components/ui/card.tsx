import type { HTMLAttributes, Ref } from 'react'
import { cn } from '../../lib/utils'

export function Card({ className, ref, ...props }: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
    return (
        <div
            ref={ref}
            className={cn(
                'rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl text-foreground shadow-lg overflow-hidden transition-all duration-300 hover:border-white/20',
                className
            )}
            {...props}
        />
    )
}

export function CardHeader({ className, ref, ...props }: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
    return (
        <div ref={ref} className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />
    )
}

export function CardTitle({ className, ref, ...props }: HTMLAttributes<HTMLHeadingElement> & { ref?: Ref<HTMLHeadingElement> }) {
    return (
        <h3 ref={ref} className={cn('text-2xl font-bold leading-none tracking-tight font-heading', className)} {...props} />
    )
}

export function CardDescription({ className, ref, ...props }: HTMLAttributes<HTMLParagraphElement> & { ref?: Ref<HTMLParagraphElement> }) {
    return (
        <p ref={ref} className={cn('text-sm text-white/60', className)} {...props} />
    )
}

export function CardContent({ className, ref, ...props }: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
    return (
        <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
    )
}

export function CardFooter({ className, ref, ...props }: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
    return (
        <div ref={ref} className={cn('flex items-center p-6 pt-0', className)} {...props} />
    )
}
