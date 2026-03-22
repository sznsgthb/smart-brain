import { useState, useEffect } from 'react';
import Particles from '../components/Particles/Particles';
import Navigation from '../components/Navigation/Navigation';
import SignIn from '../components/SignIn/SignIn';
import Register from '../components/Register/Register';
import Dashboard from '../components/Dashboard/Dashboard';
import './App.css'


function App() {
    const [input, setInput] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [faces, setFaces] = useState([]);
    const [sentiments, setSentiments] = useState([]);
    const [isSignedIn, setIsSignedIn] = useState(() => {
            return localStorage.getItem('isSignedIn') === 'true';
        });
        const [route, setRoute] = useState(() => {
            return isSignedIn ? 'home' : 'signin';
        }); // explainer
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('user');
        return storedUser
          ? JSON.parse(storedUser)
          : {
                id: '',
                name: '',
                email: '',
                entries: 0,
                joined: ''
            };
    });

    useEffect(() => {
        localStorage.setItem('isSignedIn', String(isSignedIn));
        localStorage.setItem('user', JSON.stringify(user));
    }, [isSignedIn, user]); //explainer

   const loadUser = (data) => {
        setUser({
            id: data.id,
            name: data.name,
            email: data.email,
            entries: data.entries,
            joined: data.joined
        }) 
    }

    const onRouteChange = (route: string) => {
        if (route === 'signout') {
            setInput('');
            setImageUrl('');
            setFaces([]);
                console.log(faces, sentiments)
            setSentiments([]);
                console.log(faces, sentiments)
            setIsSignedIn(false);
            setUser({
                id: '',
                name: '',
                email: '',
                entries: 0,
                joined: ''
            });
            setRoute('signin');
        } else if (route === 'home') {
            setIsSignedIn(true);
            setRoute('home');
        } else {
            setRoute(route);
        }
    };

        return (
            <div className='App'>
                <Particles />
                <Navigation
                    isSignedIn={isSignedIn}
                    onRouteChange={onRouteChange}
                />
                    {route === 'home'
                        ?   <Dashboard
                                input={input}
                                setInput={setInput}
                                imageUrl={imageUrl}
                                setImageUrl={setImageUrl}
                                faces={faces}
                                setFaces={setFaces}
                                user={user}
                                setUser={setUser}
                            />
                        :   (
                                route === 'signin'
                                ?   <SignIn loadUser={loadUser} onRouteChange={onRouteChange} />
                                :   <Register loadUser={loadUser} onRouteChange={onRouteChange} />
                            )
                    }
            </div>
        )
}

export default App;