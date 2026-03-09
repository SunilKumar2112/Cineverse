import type { ButtonHTMLAttributes, Ref } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
    'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
    {
        variants: {
            variant: {
                default: 'bg-primary text-background hover:bg-primary/90 shadow-[0_0_15px_rgba(191,38,56,0.3)] hover:shadow-[0_0_25px_rgba(191,38,56,0.6)]', // Magenta neon shadow approximation
                destructive: 'bg-red-500 text-white hover:bg-red-600',
                outline: 'border border-primary/50 bg-transparent hover:bg-primary/10 text-primary',
                secondary: 'bg-secondary text-background hover:bg-secondary/80 shadow-[0_0_15px_rgba(38,191,191,0.3)]', // Cyan neon shadow approximation
                ghost: 'hover:bg-white/10 hover:text-white',
                link: 'text-primary underline-offset-4 hover:underline',
                glass: 'bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10'
            },
            size: {
                default: 'h-10 px-4 py-2',
                sm: 'h-9 rounded-md px-3',
                lg: 'h-11 rounded-md px-8',
                icon: 'h-10 w-10',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    }
)

export interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    ref?: Ref<HTMLButtonElement>
}

export function Button({ className, variant, size, ref, ...props }: ButtonProps) {
    return (
        <button
            className={cn(buttonVariants({ variant, size, className }))}
            ref={ref}
            {...props}
        />
    )
}
