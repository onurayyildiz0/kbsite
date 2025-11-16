// import { useState } from 'react';
// import { Virtual } from 'swiper/modules';
// import { Swiper, SwiperSlide } from 'swiper/react';

// // Import Swiper styles
// import 'swiper/css';
// import 'swiper/css/virtual';

// const Timeline = () => {
//     // ÖNEMLİ: Resimlerinizi public klasörüne ekleyin!
//     // Örnek: public/1.jpg, public/3.jpg, public/5.jpg gibi

//     const slides = Array.from({ length: 1000 }).map(
//         (el, index) => `Slide ${index + 1}`
//     );
//     return (
//         <div className=" h-full bg-linear-to-b from-pink-50 to-purple-50 py-16 px-4 sm:px-6 lg:px-8">
//             <div className="w-screen flex-col  lg:gap-20 mx-auto">
//                 <h2 className="text-5xl md:text-6xl font-dancing text-center text-pink-600 mb-4 animate-fade-in">
//                     Bizim Anlarımız 📸
//                 </h2>
//                 <p style={{ marginBottom: '64px' }} className="text-center text-gray-600 font-poppins mb-16 text-lg">
//                     Her fotoğraf bir hikaye, her an seninle güzel �
//                 </p>

//                 {/* Photo Gallery Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center px-8">
//                     <Swiper modules={[Virtual]} spaceBetween={50} slidesPerView={3} virtual>
//                         {slides.map((slideContent, index) => (
//                             <SwiperSlide key={slideContent} virtualIndex={index}>
//                                 {slideContent}
//                             </SwiperSlide>
//                         ))}
//                     </Swiper>

//                     {photos.map((photo) => (
//                         <div
//                             key={photo.id}
//                             className="group animate-fade-in-up w-full max-w-sm"
//                         >
//                             <div className="bg-white rounded-3xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl border-2 border-pink-100">
//                                 {/* Image Container */}
//                                 <div className="relative overflow-hidden aspect-square">
//                                     <img
//                                         src={photo.image}
//                                         alt={`Fotoğraf ${photo.id}`}
//                                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                                         onError={(e) => {
//                                             // Eğer resim yüklenemezse placeholder göster
//                                             e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="%23fce7f3"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="24" fill="%23ec4899">Fotoğraf Ekle 💕</text></svg>';
//                                         }}
//                                     />
//                                     {/* Overlay with gradient on hover */}
//                                     <div className="absolute inset-0 bg-linear-to-t from-pink-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Love Quote */}
//                 <div style={{ marginTop: '128px', paddingBottom: '64px' }} className="text-center flex justify-center w-screen animate-fade-in">
//                     <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 max-w-3xl mx-auto border-2 border-pink-200" >
//                         <p style={{ margin: '12px' }} className="text-3xl md:text-4xl font-dancing text-gray-700 leading-relaxed">
//                             "Her fotoğrafta bir anı,
//                             <br />
//                             her anıda senin gülüşün.
//                             <br />
//                             <span className="text-pink-500 text-4xl md:text-5xl">Seni çok seviyorum! ❤️</span>"
//                         </p>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Timeline;
