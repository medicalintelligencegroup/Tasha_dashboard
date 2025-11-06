import { Link, createFileRoute } from '@tanstack/react-router';
import ForgotPasswordForm from '../../module/ForgotPasswordForm';

const ForgotPassword = () => (
	<>
		<ForgotPasswordForm />
		<Link className='text-sm' to='/login'>
			Back to Sign In
		</Link>
	</>
);

export const Route = createFileRoute('/_auth/forgot-password')({
	component: ForgotPassword,
});
