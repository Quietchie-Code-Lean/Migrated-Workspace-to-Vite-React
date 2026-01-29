import Banner from './banner.jsx'
import Button from '../ui/button.jsx'
import DevCard from '../ui/DevCard.jsx'
import './SectionCards.css'

const SectionCards = (props) => {
    return <div className='SectionCards'>
                <Banner content="Section Cards" />
                <div className='containerCards'>
                    <DevCard />
                    <DevCard />
                    <DevCard />
                    <DevCard />
                </div>

                <Button labelBtn="Check Banner" />
            </div>
    
}

export default SectionCards;