import { useState } from 'react';
import './Register.css';
import type { RegisterProps } from '../../types';

const Register = ({ loadUser, onRouteChange} : RegisterProps ) =>  {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [warmingMessage, setWarmingMessage] = useState('');
    const [shownWarmupMessage, setShownWarmupMessage] = useState(false);

    const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setName(event.target.value)
    }

    const onEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value)
    }

    const onPasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(event.target.value)
    }

    const onSubmitSignIn = () => {

        setTimeout(() => {
            if (!shownWarmupMessage) {
                setWarmingMessage("Ben je hier voor het eerst? Dan moet de website nog een beetje opwarmen. Pak wat koffie of thee. En nog even geduld alsjeblieft.");
                setShownWarmupMessage(true);
            }
        }, 2000)

        fetch('https://smart-brain-api-foy8.onrender.com/register', {
            method: 'post',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                name: name,
                email: email,
                password: password,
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
            <article className='register-article'>
                <main className='register-main'>
                    <div className='register-measure'>
                    {warmingMessage && (
                                    <p className='warning-message'>{warmingMessage}</p>
                                )}
                        <fieldset id='sign_up' className='register-fieldset'>
                            <legend className='register-legend'>Register</legend>
                            <div className='register-input-div'>
                                <label className='register-input-label' htmlFor='name'>Name</label>
                                <input
                                    className='register-input'
                                    type='text'
                                    name='name'
                                    id='name'
                                    onChange={onNameChange}
                                />
                            </div>
                            <div className='register-input-div'>
                                <label className='register-input-label' htmlFor='email-address'>Email</label>
                                <input
                                    className='register-input'
                                    type='email'
                                    name='email-address'
                                    id='email-address'
                                    onChange={onEmailChange}
                                />
                            </div>
                            <div className='register-input-div'>
                                <label className='register-input-label' htmlFor='password'>Password</label>
                                <input
                                    className='register-input'
                                    type='password'
                                    name='password'
                                    id='password'
                                    onChange={onPasswordChange}
                                />
                            </div>
                        </fieldset>
                        <div className='register-submit'>
                            <input
                                onClick={onSubmitSignIn}
                                className='register-button'
                                type='submit'
                                value='Register'
                            />
                        </div>
                    </div>
                </main>
            </article>
        );
}

export default Register;