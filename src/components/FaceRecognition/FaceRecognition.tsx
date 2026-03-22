import './FaceRecognition.css';
import type { FaceRecognitionProps } from '../../types';

const FaceRecognition = ({ imageUrl, faces } : FaceRecognitionProps) => {

    return (
        <div className='face-container'>
            {imageUrl && (
                <img
                    id='inputimage'
                    crossOrigin='anonymous'
                    src={imageUrl}
                    alt=''
                />
            )}

            {faces.map((face, index) => (
                <div key={index}>
                    <div
                        className="bounding-box"
                        style={{
                          top: face.box.topRow,
                          left: face.box.leftCol,
                          width: face.box.rightCol - face.box.leftCol,
                          height: face.box.bottomRow - face.box.topRow,
                        }}
                    />

                    <div
                        className="face-expression"
                        style={{
                          top: face.box.topRow - 20,
                          left: face.box.leftCol,
                        }}
                    >
                        {Object.entries(face.expressions)
                          .sort((a, b) => b[1] - a[1])
                          .slice(0, 1)[0][0]
                          .replace(/^./, c => c.toUpperCase())}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default FaceRecognition;