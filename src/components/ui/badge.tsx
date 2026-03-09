import type { HTMLAttributes, Ref } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const badgeVariants = cva(
    'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
    {
        variants: {
            variant: {
                default:
                    'border-transparent bg-primary text-background shadow-[0_0_10px_rgba(191,38,56,0.5)]',
                secondary:
                    'border-transparent bg-secondary text-background shadow-[0_0_10px_rgba(38,191,191,0.5)]',
                outline: 'text-foreground border-white/20',
                glass: 'border-white/10 bg-white/10 backdrop-blur-md text-white'
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
)

export interface BadgeProps
    extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
    ref?: Ref<HTMLDivElement>
}

export function Badge({ className, variant, ref, ...props }: BadgeProps) {
    return (
        <div ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
    )
}
