import { createFileRoute } from '@tanstack/react-router';
import ResetPasswordForm from '../../module/ResetPasswordForm';

const ResetPassword = () => <ResetPasswordForm />;

export const Route = createFileRoute('/_auth/reset-password')({
	component: ResetPassword,
});
