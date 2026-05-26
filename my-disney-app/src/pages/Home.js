import React from 'react';
import { MDBBtn, MDBCarousel, MDBCarouselItem } from 'mdb-react-ui-kit';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function Home() {
  return (
    <div>
      <div
        className='p-5 text-center bg-image'
        style={{ backgroundImage: "url('https://img.icdn.my.id/cover/w_1274/h_500/phineas-and-ferb-season-4-4173.jpg')", height: '400px' }}
      >
        <div className='mask' style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
          <div className='d-flex justify-content-center align-items-center h-100'>
            <div className='text-white'>
              <h1 className='mb-3'>Welcome to the Phineas and Ferb Disney Lore Page!</h1>
              <h4 className='mb-3'>Here, you can explore the characters, news, and more about the show and what's coming soon.</h4>
              <MDBBtn tag="a" outline size="lg" link href='./Characters'>
                Meet the Characters
              </MDBBtn>
            </div>
          </div>
        </div>
      </div>
      <div className="container mt-5">
        <div className="content-container mb-5">
          <div className="row">
            <div className="col-md-4 mb-3 d-flex justify-content-center">
              <img
                src='https://d23.com/app/uploads/2020/08/1180w-600h-082420_Phineas-and-Ferb-creators-interview-780x440.jpg'
                alt='Picture of P&F Creators'
                className="about-img img-fluid"
              />
            </div>
            <div className="col-md-8 mb-5">
              <h3 className='text-center'>Message from the Creators</h3>
              <p className="text-center paragraph-spacing">
              Hey there, fans of creativity, chaos, and catchy tunes! We’re thrilled to invite you back 
              to the backyard where it all began. Phineas and Ferb isn’t just a show—it’s a celebration of 
              imagination, ingenuity, and the belief that every day can be the best day ever. Whether you’re 
              building a rollercoaster, traveling through time, or just trying to bust your brothers, there’s always 
              a new adventure waiting. Your love and creativity inspire us every day, and we can’t wait to share 
              what’s next. So grab your blueprint, call your friends, and get ready to make summer last forever. 
              Because as Phineas would say, “I know what we’re gonna do today!
              </p>
            </div>
          </div>
        </div>
        <div className="content-container mb-5">
          <div className="row">
            <div className="col-md-3 mb-3">
              <Card style={{ width: '100%' }}>
                <Card.Img variant="top" src="https://lumiere-a.akamaihd.net/v1/images/155172_0103_e140833d.jpeg?region=0%2C0%2C3840%2C2160" />
                <Card.Body>
                  <Card.Title>Characters</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary" link href='./Characters'>Characters</Button>
                </Card.Body>
              </Card>
            </div>
            <div className="col-md-3 mb-3">
              <Card style={{ width: '100%' }}>
                <Card.Img variant="top" src="https://d23.com/app/uploads/2020/08/1180w-600h-082420_Phineas-and-Ferb-creators-interview-780x440.jpg" />
                <Card.Body>
                  <Card.Title>Creators</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary" link href='./Creators'>Creators</Button>
                </Card.Body>
              </Card>
            </div>
            <div className="col-md-3 mb-3">
              <Card style={{ width: '100%' }}>
                <Card.Img variant="top" src="https://variety.com/wp-content/uploads/2025/02/phineas-ferb.jpg?w=1000&h=667&crop=1&resize=1000%2C667" />
                <Card.Body>
                  <Card.Title>News</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary" link href='./News'>News</Button>
                </Card.Body>
              </Card>
            </div>
            <div className="col-md-3 mb-3">
              <Card style={{ width: '100%' }}>
                <Card.Img variant="top" src="https://assets-prd.ignimgs.com/2022/03/03/phinferb2nd-1646339939102.jpg" />
                <Card.Body>
                  <Card.Title>Specials</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary" link href='./Specials'>Specials</Button>
                </Card.Body>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;