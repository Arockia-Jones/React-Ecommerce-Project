import './Hero.css';
function Hero() {
    return (
        <div className="hero">
            <div className="hero-left">
                <h2>NEW ARRIVALS ONLY</h2>
            <div>
            <div className="hand-hand-icon">
                <p>new</p>
                <img src="/assets/hand-icon.png" alt="" />
        </div >
          <p>collections</p>
          <p>for everyone</p>
        </div>
        <div className="hero-latest-btn">
            <div>Latest Collection</div>
            <img src="/assets/arrow_icon.png" alt="" />
        </div>
        </div>
            <div className="hero-right">
                <img src="/assets/hero_image.png" alt="" />
            </div>
        </div>
        
    );
}
export default Hero;