import { useState } from 'react';
import './SignIn.css';
import type { SignInProps } from '../../types';

const SignIn = ({ loadUser, onRouteChange} : SignInProps ) => {
    const [signInEmail, setSignInEmail] = useState('');
    const [signInPassword, setSignInPassword] = useState('');
    const [warmingMessage, setWarmingMessage] = useState('');
    const [shownWarmupMessage, setShownWarmupMessage] = useState(false);


    const onEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSignInEmail( event.target.value)
    }

    const onPasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSignInPassword(event.target.value)
    }
    
    const onSubmitSignIn = () => {

        setTimeout(() => {
            if (!shownWarmupMessage) {
                setWarmingMessage("Ben je hier voor het eerst? Dan moet de website nog een beetje opwarmen. Pak wat koffie of thee. En nog even geduld alsjeblieft.");
                setShownWarmupMessage(true);
            }
        }, 2000)

        fetch('https://smart-brain-api-foy8.onrender.com/signin', {
            method: 'post',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                email: signInEmail,
                password: signInPassword,
            })
        })
        .then(response => response.json()) 
        .then(user => {
            if (user.id) {
                loadUser(user)
                onRouteChange('home');
            }
        })
    }


        return (
            <article className='signin-article'>
                <main className='signin-main'>
                    <div className='signin-measure'>
                            {warmingMessage && (
                                    <p className="warning-message">{warmingMessage}</p>
                                )}
                        <form id='sign_up' className='signin-fieldset'>
                            <legend className='signin-legend'>Sign In</legend>
                            <div className='signin-input-div'>
                                <label className='register-input-label' htmlFor='email-address'>Email</label>
                                <input
                                    className='signin-input'
                                    type='email'
                                    name='email-address' 
                                    id='email-address'
                                    onChange={onEmailChange}
                                />
                            </div>
                            <div className='signin-input-div'>
                                <label className='register-input-label' htmlFor='password'>Password</label>
                                <input
                                    className='signin-input'
                                    type='password'
                                    name='password' 
                                    id='password'
                                    onChange={onPasswordChange}
                                />
                            </div>
                        </form>
                        <div className='signin-submit'>
                            <button
                                onClick={onSubmitSignIn}
                                className='signin-button'
                                type='submit'
                                >Sign in</button>
                        </div>
                        <div className='register-link'>
                            <button
                                className='register-button'
                                onClick={() => onRouteChange('register')}
                            >Register</button>
                        </div>
                    </div>
                </main>
            </article>
        );
}

export default SignIn;