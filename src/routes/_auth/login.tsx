import { createFileRoute, Navigate } from '@tanstack/react-router';
import { useAuth0 } from '@auth0/auth0-react';
import { Button } from '../../shared/components/Button';
import TashaLogo from '../../shared/components/TashaLogo';

const Login = () => {
	const { loginWithRedirect, isLoading, isAuthenticated, user } = useAuth0();
  
	const login = async () => {
	  if (!isLoading && !user) {
		await loginWithRedirect();
	  }
	};
  
	return isAuthenticated ? (
	  <Navigate to='/patients' />
	) : (
	  <div>
		{isLoading ? (
			<>
		  <TashaLogo />
		  <p>Loading...</p>
		  </>
		) : (
		  <div className='flex h-full min-h-screen items-center justify-center bg-cloud-primary'>
			<div className='flex w-full max-w-[625px] flex-col items-center justify-center gap-y-8 border border-slate-border bg-white-primary p-4 max-sm:min-h-screen sm:p-[90px]'>
				
					<TashaLogo />
					Requires login. Please{' '}
					<Button onClick={login}>
						login{' '}
					</Button>{' '}
				
			</div>
		</div>
		)}
	  </div>
	);
};

export const Route = createFileRoute('/_auth/login')({
	component: Login,
});
