import './Navigation.css';
import type { NavigationProps } from '../../types.ts'

const Navigation = ({ onRouteChange, isSignedIn } : NavigationProps ) => {
        if (isSignedIn) {
            return (
                <nav className='navigation'>
                    <p onClick={() => onRouteChange('signout')} className='nav-link'>Sign out</p>
                </nav>
            );
        } else {
            return (
                <nav className='navigation'>
                    <p onClick={() => onRouteChange('signin')} className='nav-link'>Sign in</p>
                    <p onClick={() => onRouteChange('register')} className='nav-link'>Register</p>
                </nav>
            );
        }
    }

export default Navigation;