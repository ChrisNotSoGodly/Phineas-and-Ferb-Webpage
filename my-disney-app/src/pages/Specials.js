import React from 'react';
import { MDBCarousel, MDBCarouselItem, MDBCarouselCaption } from 'mdb-react-ui-kit';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

function Specials() {
  return (
    <div>
      <div>
        <MDBCarousel showIndicators className="custom-carousel">
          <MDBCarouselItem itemId={1}>
            <img
              src="https://prod-ripcut-delivery.disney-plus.net/v1/variant/disney/3FFBB8FC10FE5BB40C26C8E9CDF309880C890409845F706A763B54E336D23520/scale?width=1200&aspectRatio=1.78&format=webp"
              className="d-block w-100 carousel-image"
              alt="Special 1"
            />
            <MDBCarouselCaption className="custom-caption">
            </MDBCarouselCaption>
          </MDBCarouselItem>

          <MDBCarouselItem itemId={2}>
            <img
              src="https://prod-ripcut-delivery.disney-plus.net/v1/variant/disney/04390FCBAD68D9B10E81B7C17477179372CB6DB179A100C35F23828E77F4E866/scale?width=1200&aspectRatio=1.78&format=webp"
              className="d-block w-100 carousel-image"
              alt="Special 2"
            />
            <MDBCarouselCaption className="custom-caption">
            </MDBCarouselCaption>
          </MDBCarouselItem>

          <MDBCarouselItem itemId={3}>
            <img
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjYlYiWh8JX4SggqqQfCWKdc2Zl6s_skLPeE_obXOXhONS3W0D2e6ME4J_nnw24t9WAbRm4lFbHcG8KQCLk_b0rpofnYDWgDmzUcr1HwnRaTvdBOqAHIWwKYMv_b-JbpBgD0wDJ-ISsLMo/s1600/They_see_their_friends_applaud_to_them.jpg"
              className="d-block w-100 carousel-image"
              alt="Special 3"
            />
            <MDBCarouselCaption className="custom-caption">
            </MDBCarouselCaption>
          </MDBCarouselItem>
        </MDBCarousel>
      </div>

      <div>
        <h2 className="text-center mt-5 mb-4">Featured Specials</h2>
        <p className="text-center mb-5">
          Explore the latest specials and events related to Phineas and Ferb. Stay tuned for more updates!
        </p>
      </div>

      <div className="container mt-5">
        <div className="row">
          <div className="col-md-4 mb-4">
            <Card className="card">
              <Card.Img
                variant="top"
                src="https://assets-prd.ignimgs.com/2022/03/03/phinferb2nd-1646339939102.jpg"
                className="card-img-top"
              />
              <Card.Body className="card-body">
                <Card.Title className="card-title">Across the 2nd Dimension</Card.Title>
                <Card.Text className="card-text">
                When Phineas and Ferb accidentally discover a portal to an alternate dimension, 
                they team up with their friends and a secret agent to stop an evil version of
                 Dr. Doofenshmirtz from conquering both worlds.
                </Card.Text>
                <Button variant="primary" link href="https://www.rottentomatoes.com/m/phineas_and_ferb_the_movie_across_the_2nd_dimension">
                  Learn More
                </Button>
              </Card.Body>
            </Card>
          </div>
          <div className="col-md-4 mb-4">
            <Card className="card">
              <Card.Img
                variant="top"
                src="https://m.media-amazon.com/images/M/MV5BYmY0YWVkYjgtNmFhOC00YWFhLThlN2QtNTNjYWNmYjZjYmNhXkEyXkFqcGc@._V1_.jpg"
                className="card-img-top"
              />
              <Card.Body className="card-body">
                <Card.Title className="card-title">Take Two with Phineas & Ferb</Card.Title>
                <Card.Text className="card-text">
                *Take Two with Phineas and Ferb* is a short-form talk show spin-off where 
                Phineas and Ferb interview live-action celebrities in a mix of animation 
                and reality. With humor, quirky questions, and unexpected antics, the 
                duo brings their signature charm to the world of late-night-style interviews.
                </Card.Text>
                <Button variant="primary" link href="https://www.imdb.com/title/tt1887491/">
                  Learn More
                </Button>
              </Card.Body>
            </Card>
          </div>
          <div className="col-md-4 mb-4">
            <Card className="card">
              <Card.Img
                variant="top"
                src="https://www.usatoday.com/gcdn/-mm-/72ffc8d101855ab00b876d85bcfce96e0d05e89e/c=853-0-2115-1682/local/-/media/2015/01/26/USATODAY/USATODAY/635578280458731359-138269-20.jpg"
                className="card-img-top"
              />
              <Card.Body className="card-body">
                <Card.Title className="card-title">Act Your Age (Special Episode)</Card.Title>
                <Card.Text className="card-text">
                In the special episode *Act Your Age*, set ten years in the future, a 
                teenage Phineas grapples with choosing a college while discovering 
                Isabella's long-held feelings for him. Meanwhile, Ferb and the gang 
                work to bring the two together before Isabella leaves for school, and 
                Dr. Doofenshmirtz hilariously faces a midlife crisis with his "Mid-Life 
                Crisis-Inator".
                </Card.Text>
                <Button variant="primary" link href="https://www.imdb.com/title/tt4400144/">
                  Learn More
                </Button>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Specials;