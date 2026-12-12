import HeroBannerSlider from '../../features/home/HeroBannerSlider'
import ExploreCategories from '../../features/home/ExploreCategories'
import EditorialShowcase from '../../features/home/EditorialShowcase'
import CollectionTiles from '../../features/home/CollectionTiles'
import NewArrivals from '../../features/home/NewArrivals'
import SaleBanner from '../../features/home/SaleBanner'
import Lookbook from '../../features/home/Lookbook'
import { homeBanners } from '../../store/data/homeBanners'
import { homeCategories } from '../../store/data/homeCategories'
import { collectionTiles, lookbook, newArrivals, saleBanner } from '../../store/data/homeSections'

const Home = () => {
  return (
    <div className='w-full '>
      <div className="">
        <HeroBannerSlider slides={homeBanners} />
      </div>
      <div className='container px-10 pt-10 pb-14'>
        <CollectionTiles tiles={collectionTiles} />
      </div>
      <div className='container px-10 pb-14'>
        <ExploreCategories categories={homeCategories} />
      </div>
      {/* Full-bleed promo strip */}
      <SaleBanner {...saleBanner} />

      <div className='container px-10 py-14'>
        <NewArrivals items={newArrivals} />
      </div>
      <div className='container px-10 pb-14'>
        <Lookbook {...lookbook} />
      </div>

      <div className='container px-10 pb-14'>
        <EditorialShowcase />
      </div>

      
    </div>
  )
}

export default Home
