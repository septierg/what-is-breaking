import { useState, useRef } from 'react'
import { data, EXAMPLES } from './data';
import Foundation from './Foundation';
import './App.css'

function App() {

  const [selectedFoundation, setSelectedFoundation] = useState<string | null>(null);
  
  // 👇 Référence vers la section des vidéos
  const videoSectionRef = useRef<HTMLDivElement | null>(null);

  function handleSelectFoundation(title: string) {
    setSelectedFoundation(title);

    // 👇 Scroll automatique après le rendu du nouveau contenu
    setTimeout(() => {
      videoSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  }

  return (
    <>
      <main>
        <section id="foundation" className="foundation-section">
          <h2 className="section-title">What is Breaking?</h2>

          <div className="description-card">
            <p className="description-text">
              <strong>“Breaking,”</strong> also known as <em>breakdancing</em>, is a style of street dance that originated in the 
              <span className="highlight"> 1970s in the Bronx, New York</span>, as part of hip-hop culture. 
              It’s a highly athletic and improvisational dance form that combines 
              <strong> footwork, spins, freezes, and power moves</strong>.
            </p>
          </div>

          {!selectedFoundation && <h2 className="section-title">Explore Breaking Foundation</h2>}

          <ul className="foundation-list">
            {data.map((item: any) => (
              <Foundation 
                key={item.title} 
                {...item} 
                isActive={selectedFoundation === item.title}
                onClick={() => handleSelectFoundation(item.title)} 
              />
            ))}
          </ul>
        </section>

        {/* 👇 La section vidéo reçoit la ref */}
        <section id="examples" ref={videoSectionRef}>
          <menu>
            <h2 className="section-special-title uppercase">{selectedFoundation}</h2>

            {selectedFoundation && EXAMPLES[selectedFoundation] ? (
              <div id="tab-content">
                <h3 className="section-special-title-h3">
                  "{EXAMPLES[selectedFoundation].description}"
                </h3>

                <div className="video-container">
                  <iframe
                    width="560"
                    height="315"
                    src={`${EXAMPLES[selectedFoundation].video}?autoplay=1&mute=1`}
                    title={EXAMPLES[selectedFoundation].title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            ) : null}
          </menu>
        </section>
      </main>
    </>
  )
}

export default App
