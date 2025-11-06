import { Navigate, Outlet, createFileRoute } from '@tanstack/react-router';
import Header from '../module/Header';
import Sidebar from '../module/Sidebar';
import auth0Details from '../utils/auth0_details';
import { User } from '../types/UserTypes';
 
/*
const Delayed = ({ children, waitBeforeShow = 500 }: Props) => {
	const [isShown, setIsShown] = useState(false);
	const { isLoading, isAuthenticated } = useAuth0();
  
	useEffect(() => {
	  const timer = setTimeout(() => {
		setIsShown(true);
	  }, waitBeforeShow);
	  return () => clearTimeout(timer);
	}, [waitBeforeShow]);
  
	return isShown ? children : null;
  };
  */

const ProtectedRoot = () => {
	const { user, isAuthenticated }= Route.useLoaderData();
	//const { isLoading, isAuthenticated } = useAuth0();
	//const { isTokenLoading, token } = useToken();
	//const token = useToken();
	//setTimeout(() => console.log("sleep for 2 secs"), 2000);
	return isAuthenticated ? 
		(
			<div className='flex h-full'>
				<Sidebar />
				<div className='flex w-full flex-col overflow-x-auto'>
					<Header user={user}/>
					<div className='flex grow flex-col overflow-y-auto bg-cloud-primary'>
						<div className='mx-auto w-full max-w-screen-xl grow px-4 py-8'>
							<Outlet />
						</div>
					</div>
				</div>
			</div>
		)
		: <Navigate to='/login' />
};

/*
const ProtectedRouteContent = () => {
	return <Delayed>
				<ProtectedRoot />
			</Delayed>
}
*/

export const Route = createFileRoute('/_protected')({
	component: ProtectedRoot,
	loader: async ({ context }) => {
		if(!!context.token) {
			const user = context.user;
			//console.log("user from auth0", context.user);
			
			const nameObj = auth0Details().audience + '/name';
			const jobRole = auth0Details().audience + '/job_role';
			/*
			//const user = getUser();
			const userDetailsByIdUrl = `${auth0Details().managementAudience}/userinfo`;

			const metadataResponse = await fetch(userDetailsByIdUrl, {
			headers: {
				Authorization: `Bearer ${context.token}`,
			},
			});

			const user_metadata = await metadataResponse.json();
			console.log("user_metadata", user_metadata);
			const name = user_metadata?.[nameObj].givenName + ' ' + user_metadata?.[nameObj].familyName;
			*/
			return {
				user: {
					firstName:  user?.[nameObj].givenName,
					lastName: user?.[nameObj].familyName,
					email: user?.email,
					jobRole: user?.[jobRole]
				} as User,
				isAuthenticated: context.isAuthenticated,
				token: context.token
			}
		}
		else {
			return {
				user: null
			}
		}
	},
});
