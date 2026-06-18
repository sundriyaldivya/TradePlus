import React from 'react'
import Hero from './Hero'
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe';

function ProductPage() {
    return (
        <div>
            <Hero/>
            <LeftSection
            imageURL="media/kite.png"
            productName="Kite"
            productDescription="Our ultra-fast flagship trading platform with streaming market data, adnvace charts, an elegent UI, and more. Enjoy the Kite experince seamlessly on you Androids and iOS devices"
            tryDemo=""
            learnMore=""
            googlePlay=""
            appStore=""         
            />
            <RightSection
            imageURL="media/console.png"
            heading="Console"
            description="The central dashboard for you TradePlus account Gain insight into your traders and investments with in-depth reports and visualisation"
            learnMore=""
            />
            <LeftSection
            imageURL="media/coin.png"
            productName="Coin"
            productDescription="Buy direct mutual funds online,commission-free delete Demat account .Enjoy the investment experience on devices."
            tryDemo=""
            learnMore=""
            googlePlay=""
            appStore=""         
            />
            <RightSection
            imageURL="media/kiteconnect.png"
            heading="Kite Connect API"
            description="Build powerful trading platforms and experince with our super simple HTTP/JSON APIs.If you are a startup, build your investment app and hsowcaseit yo our clientbase"
            learnMore=""
            />
             <LeftSection
            imageURL="media/varsity.png"
            productName="Varsity mobile"
            productDescription="An essay to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into the bite-size cards to help you learn on the go."
            tryDemo=""
            learnMore=""
            googlePlay=""
            appStore=""         
            />
            <Universe/>
        </div>
     );
}

export default ProductPage;