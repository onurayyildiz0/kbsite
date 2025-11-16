import './Gallery.css';


const Gallery = () => {
    const images = [
        '/1.jpg',
        '/2.jpg',
        '/3.jpg',
        '/4.jpg',
        '/5.jpg',
        '/6.jpg',
        '/7.jpg',
        '/8.jpg',
        '/9.jpg',
        '/10.jpg',
        '/11.jpg'
    ];



    return (
        <div className="gallery-section">
            {/* Animated hearts background */}
            <div className="hearts-background">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="floating-heart"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            fontSize: `${Math.random() * 50 + 40}px`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${Math.random() * 10 + 10}s`
                        }}
                    >
                        ❤️
                    </div>
                ))}
            </div>

            <h2 className="gallery-title">Anılarımız</h2>
            <p className="gallery-subtitle">
                Her an seninle geçirdiğim zamanlar hayatımın en güzel anıları<br />
                Gülüşün, bakışların, her şeyin benim için çok değerli<br />
                Seninle yaşadığım her gün bir hediye<br />
                Seni çok seviyorum
            </p>



            <div className="film-strip-container">
                <div className="film-strip">
                    {images.map((image, index) => (
                        <div key={index} className="film-frame">
                            <img src={image} alt={`Anı ${index + 1}`} />
                        </div>
                    ))}
                    {/* Sonsuz döngü için resimleri tekrar ekliyoruz */}
                    {images.map((image, index) => (
                        <div key={`duplicate-${index}`} className="film-frame">
                            <img src={image} alt={`Anı ${index + 1}`} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Gallery;
