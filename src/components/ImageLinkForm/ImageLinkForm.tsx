import './ImageLinkForm.css';
import type { ImageLinkFormProps } from '../../types';

const ImageLinkForm = ({ onInputChange, onPictureSubmit } : ImageLinkFormProps) => {


    return (
        <div className='image-form-div'>
            <div className='image-field-text'>
                <p className='text bold'>{'This is the Magic Brain.'}</p>
                <p className='text'>{'It can detect faces and guess their mood. Give it a go and drop a URL below!'}</p>
            </div>
            <div className='image-form'>
                <input
                    className='image-input'
                    type='text'
                    onChange={onInputChange} />
                <button
                    className='detect-button'
                    onClick={onPictureSubmit}
                    >Detect</button>
            </div>
        </div>
    );
}

export default ImageLinkForm;