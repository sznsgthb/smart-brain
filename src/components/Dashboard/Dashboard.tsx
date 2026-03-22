import { useEffect } from 'react';
import * as faceapi from "face-api.js";
import Logo from '../Logo/Logo';
import ImageLinkForm from '../ImageLinkForm/ImageLinkForm';
import FaceRecognition from '../FaceRecognition/FaceRecognition';
import Rank from '../Rank/Rank';
import './Dashboard.css'
import type { DashboardProps } from '../../types';

function Dashboard({ input, setInput, imageUrl, setImageUrl, faces, setFaces, user, setUser} : DashboardProps) {
    

// https://github.com/justadudewhohacks/face-api.js/tree/master?tab=readme-ov-file
    useEffect(() => {
        const loadModels = async () => {
            const MODEL_URL = '/models';
            await faceapi.loadSsdMobilenetv1Model(MODEL_URL);
            await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
            await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
            await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
            console.log('Face-api.js models loaded');
        };
        loadModels();
    }, []);

    const onInputChange = (event) => {
        setInput(event.target.value);
    }


    useEffect(() => {
        if (!imageUrl) return;
      
        const detectFaces = async () => {
          const inputImage = document.getElementById('inputimage') as HTMLImageElement;
          if (!inputImage) return;
      
          // Wacht tot de image volledig geladen is
          if (!inputImage.complete) {
            await new Promise(resolve => {
              inputImage.onload = resolve;
            });
          }
      
          const detections = await faceapi
            .detectAllFaces(inputImage)
            .withFaceLandmarks()
            .withFaceExpressions();
      
          const boxes = detections.map(detection => {
            const faceBox = detection.detection.box;
            return {
              box: {
                leftCol: faceBox.x,
                topRow: faceBox.y,
                rightCol: faceBox.x + faceBox.width,
                bottomRow: faceBox.y + faceBox.height,
              },
              expressions: detection.expressions,
            };
          });
      
          setFaces(boxes);
        };
      
        detectFaces();
      }, [imageUrl]); // elke keer als imageUrl verandert

    const updateUserEntries = async (userId: string) => {
        try {
            const response = await fetch('https://smart-brain-api-foy8.onrender.com/image', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: userId }),
            });
        
            const count = await response.json();
            setUser(prev => ({ ...prev, entries: count }));

        } catch (err) {
            console.log('Error updating entries:', err);
        }
    };

        const onPictureSubmit = () => {
            setImageUrl(input);          // trigger useEffect detectie
            updateUserEntries(user.id);  // update backend
            localStorage.setItem('lastImageUrl', input);

        };



    return(
        <div className='dashboard'>
            
            <div className='header'>
                <ImageLinkForm
                    onInputChange={onInputChange}
                    onPictureSubmit={onPictureSubmit}
                />
            </div>

            <aside className='sidebar' >
                <Logo />
                <Rank name={user.name} entries={user.entries} />
            </aside>
            
            <div className='main-section'>
                {imageUrl && (
                    <div className='face-section'>
                        <div className='image-section'>
                        <FaceRecognition imageUrl={imageUrl} faces={faces} />
                        </div>
                    </div>
                    )}
            </div>
        </div>
    )
}

export default Dashboard;