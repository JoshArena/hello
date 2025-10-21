import NavBar from "./NavBar";
import "./App.css";
import TextType from "./TextType";
import VariableProximity from "./VariableProximity";
import frontImg from "./front.png";
import vitruvianMan from "./vitruvian-man-by-leonardo-da-vinci-luxury-gold-texture-illustration-isolated-on-black-background-vector.jpg";
import { useRef } from 'react';


function App() {
    const containerRef = useRef(null);
    // Compute ticker sizes once on mount (width = viewport/6, height = 1.5x), fixed thereafter
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (!root.style.getPropertyValue('--ticker-card-w')) {
        const cardW = Math.round(window.innerWidth / 6);
        const cardH = Math.round(cardW * 1.5);
        root.style.setProperty('--ticker-card-w', `${cardW}px`);
        root.style.setProperty('--ticker-card-h', `${cardH}px`);
        root.style.setProperty('--ticker-gap', `12px`);
      }
    }
    
    return (
      <>
        <NavBar />
  
        <main className="main">
            {/* Top row: Full-width title */}
            <div className="title-row">
                <h1 className="responsive-title">
                    <TextType
                        text={"Hi there, Im Josh!"}
                        typingSpeed={50}
                        cursorCharacter={"|"}
                        showCursor={false}
                    />
                </h1> 
            </div>
            
            {/* Bottom row: Two-column content */}
            <div className="content-row" ref={containerRef} style={{position: 'relative'}}>
                <div className="columns">
                    <div className="column">
                        <p>
                            i bridge the gap between design and technology — combining a strong background in computer science with a deep understanding of user experience to create products that are both intuitive and technically sound.
                        </p>
                    </div>
                    <div className="column">
                        <p>
                            If you have a potential project or think id be a great fit for a role please get in touch  
                            <VariableProximity
                                label=" josh.arena@outlook.com"
                                className="variable-proximity-email"
                                fromFontVariationSettings="'wght' 400, 'opsz' 9"
                                toFontVariationSettings="'wght' 1000, 'opsz' 40"
                                containerRef={containerRef}
                                radius={80}
                                falloff="linear"
                                onClick={() => window.open('mailto:josh.arena@outlook.com', '_self')}
                            />
                            , id love to hear from you!
                        </p>
                    </div>
                </div>
                   </div>
                   
                   {/* Ticker Section */}
                   <div className="ticker-section">
                       {/* Top row - scrolling right */}
                       <div className="ticker-row ticker-right">
                      <div className="ticker-track">
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 1" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 2" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 3" /></div>
                          <div className="ticker-item"><img src={frontImg} alt="Unsplash 4" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 5" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 6" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 7" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 8" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 9" /></div>
                      </div>
                       </div>
                       
                       {/* Bottom row - scrolling left */}
                       <div className="ticker-row ticker-left">
                      <div className="ticker-track">
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 10" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 11" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1532009324734-20a7a5813719?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 12" /></div>
                          <div className="ticker-item"><img src={vitruvianMan} alt="Unsplash 13" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 14" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1495562569060-2eec283d3391?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 15" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 16" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 17" /></div>
                          <div className="ticker-item"><img src="https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?auto=format&fit=crop&w=600&h=900&q=80" alt="Unsplash 18" /></div>
                      </div>
                       </div>
                       
                      {/* Explore More Text */}
                      <div className="explore-more" onClick={() => { window.location.href = '/explore'; }}>
                          <VariableProximity
                            label={"explore more"}
                            className={"explore-more-text"}
                            fromFontVariationSettings="'wght' 400, 'opsz' 14"
                            toFontVariationSettings="'wght' 800, 'opsz' 40"
                            containerRef={containerRef}
                            radius={80}
                            falloff="linear"
                          />
                          <svg
                            className="icon-arrow"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 256 256"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            {/* Phosphor ArrowUpRight (regular) */}
                            <path d="M208 56v96a8 8 0 0 1-16 0V75.31l-98.34 98.35a8 8 0 0 1-11.32-11.32L180.69 64H104a8 8 0 0 1 0-16h96a8 8 0 0 1 8 8Z"/>
                          </svg>
                       </div>
                   </div>
                   
                   {/* Selected Work Section */}
                   <div className="selected-work-section">
                       <h2 className="selected-work-title">Selected Work</h2>
                   </div>
                   
               </main>
      </>
    );
  }
  
  export default App;