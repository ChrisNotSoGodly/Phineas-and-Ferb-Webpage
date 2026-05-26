import React from 'react'; 

function Creators() {
  return (
    <div className="container mt-5">
      {/* First Row */}
      <div className="row mb-5">
        <div className="col-md-4 d-flex justify-content-center">
          <img
            src="https://preview.redd.it/happy-birthday-to-one-of-the-greatest-cinematic-masterminds-v0-hnkvlwl6mlpd1.jpeg?width=640&crop=smart&auto=webp&s=49a4dbe7f6f73a6882868b737f005bfcca149997"
            alt="Picture of P&F Creators"
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-8">
          <h3 className="text-center">Dan Povenmire</h3>
          <p className="text-center paragraph-spacing">
          Dan Povenmire is one of the brilliant minds behind *Phineas and Ferb*, 
          celebrated for his inventive storytelling, clever humor, and the 
          unforgettable personalities he's brought to life. With a background 
          in animation and comedy, Dan's creativity has shaped the show's iconic 
          blend of wit, music, and heartwarming moments. His work continues to 
          resonate with fans of all ages, sparking imagination and a love for 
          boundless summer adventures.
          </p>
        </div>
      </div>

      {/* Second Row */}
      <div className="row mb-5">
        <div className="col-md-4 d-flex justify-content-center">
          <img
            src="https://deadline.com/wp-content/uploads/2023/03/Jeff-Swampy-Marsh.jpg?w=681&h=383&crop=1"
            alt="Picture of Jeff 'Swampy' Marsh"
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-8">
          <h3 className="text-center">Jeff "Swampy" Marsh</h3>
          <p className="text-center paragraph-spacing">
          Jeff "Swampy" Marsh is the imaginative co-creator of *Phineas and Ferb*, 
          renowned for shaping its distinctive visual style, sharp humor, and 
          unforgettable characters. With a background in animation and storytelling, 
          Swampy has been a pivotal force in crafting the show's unique charm and 
          universal appeal. His work continues to inspire audiences, embodying 
          creativity and the spirit of endless summer adventures.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Creators;