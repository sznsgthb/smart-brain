import './Rank.css';
import type { RankProps } from  '../../types';

const Rank = ({ name, entries } : RankProps) => {
    return (
        <div className='rank-section'>
            <div className='rank-text'>
                <p>{` Hi ${name}!`}</p>
                <p>{` Your current entry count is:`}</p>
            </div>
            <div className='rank-count'>
                <p className='number'>{entries}</p>
            </div>
        </div>
    );
}

export default Rank;