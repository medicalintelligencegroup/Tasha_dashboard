import { type ButtonHTMLAttributes, type FC } from 'react';
import { Loader2 } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/helpers';

const buttonVariants = cva(
	'inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
	{
		variants: {
			variant: {
				default: 'bg-blue-primary text-white-primary',
				green: 'bg-green-primary text-white-primary',
				slate: 'bg-slate-secondary text-white-primary',
				red: 'bg-red-primary text-white-primary',
			},
			size: {
				default: 'h-7 px-6 rounded-xl text-sm',
				auth: 'h-10 px-[54px] rounded-xl text-sm',
				modal: 'h-8 px-[17px] rounded-xl text-xs',
				card: 'h-10 rounded-xl px-6',
			},
		},
		defaultVariants: {
			size: 'default',
			variant: 'default',
		},
	},
);

type Props = {
	asChild?: boolean;
	isSubmitting?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement> &
	VariantProps<typeof buttonVariants>;

const Button: FC<Props> = props => {
	const { isSubmitting, disabled, children, variant, size, className, ...rest } = props;

	return (
		<button
			className={cn(buttonVariants({ variant, size, className }))}
			disabled={disabled || isSubmitting}
			{...rest}
		>
			{isSubmitting ? (
				<>
					<Loader2 className='mr-2 h-4 w-4 animate-spin' />
					Please wait
				</>
			) : (
				children
			)}
		</button>
	);
};

export { Button, buttonVariants };
