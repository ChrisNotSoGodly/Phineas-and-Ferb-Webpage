import React from 'react';
import { MDBCarousel, MDBCarouselItem, MDBCarouselCaption } from 'mdb-react-ui-kit';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

function News() {
  return (
    <div> 
      <div>
        <MDBCarousel showIndicators className="custom-carousel">
          <MDBCarouselItem itemId={1}>
            <img
              src="https://thedisinsider.com/wp-content/uploads/2025/04/176238_501A_0035.jpg"
              className="d-block w-100 carousel-image"
              alt="..."
            />
            <MDBCarouselCaption className="custom-caption">
              <h5><b>We're getting the band back together</b></h5>
              <p>New Season coming soon on Disney+</p>
            </MDBCarouselCaption>
          </MDBCarouselItem>

          <MDBCarouselItem itemId={2}>
            <img
              src="https://lumiere-a.akamaihd.net/v1/images/155172_0103_e140833d.jpeg?region=0%2C0%2C3840%2C2160"
              className="d-block w-100 carousel-image"
              alt="..."
            />
            <MDBCarouselCaption className="custom-caption">
              <h5><b>We're getting the band back together</b></h5>
              <p>New Season coming soon on Disney+</p>
            </MDBCarouselCaption>
          </MDBCarouselItem>

          <MDBCarouselItem itemId={3}>
            <img
              src="https://lumiere-a.akamaihd.net/v1/images/155172_8612_0058_cac1763a.jpeg?region=0%2C0%2C1920%2C1080"
              className="d-block w-100 carousel-image"
              alt="..."
            />
            <MDBCarouselCaption className="custom-caption">
              <h5><b>We're getting the band back together</b></h5>
              <p>New Season coming soon on Disney+</p>
            </MDBCarouselCaption>
          </MDBCarouselItem>
        </MDBCarousel>
      </div>

      <div>
        <h2 className="text-center mt-5 mb-4">Latest News</h2>
        <p className="text-center mb-5">
          Stay updated with the latest news and announcements about Phineas and Ferb.
          Here, you can find articles, interviews, and more about the show and its creators.
        </p>
      </div>

      
      <div className="container mt-5">
        <div className="row">
          <div className="col-md-4 mb-4">
            <Card className="card">
              <Card.Img
                variant="top"
                src="https://variety.com/wp-content/uploads/2025/02/phineas-ferb.jpg?w=1000&h=667&crop=1&resize=1000%2C667"
                className="card-img-top"
              />
              <Card.Body className="card-body">
                <Card.Title className="card-title">From Variety</Card.Title>
                <Card.Text className="card-text">
                  Phineas and Ferb’ Revival Gets Summer Premiere on Disney Channel and Disney+
                </Card.Text>
                <Button variant="primary" link href="https://variety.com/2025/tv/news/phineas-and-ferb-reboot-summer-disney-channel-1236298511/">
                  Read More
                </Button>
              </Card.Body>
            </Card>
          </div>
          <div className="col-md-4 mb-4">
            <Card className="card">
              <Card.Img
                variant="top"
                src="https://www.j-14.com/wp-content/uploads/2021/10/Phineas-and-ferb-cast-now.jpeg?fit=1000%2C563&quality=86&strip=all"
                className="card-img-top"
              />
              <Card.Body className="card-body">
                <Card.Title className="card-title">From J-14</Card.Title>
                <Card.Text className="card-text">
                  Everything We Know: ‘Phineas and Ferb’ Is Back! Everything We Know About the Disney Show’s Reboot: Release Date, Trailer
                </Card.Text>
                <Button variant="primary" link href="https://www.j-14.com/posts/phineas-and-ferb-reboot-release-date-cast-more/">
                  Read More
                </Button>
              </Card.Body>
            </Card>
          </div>
          <div className="col-md-4 mb-4">
            <Card className="card">
              <Card.Img
                variant="top"
                src="https://variety.com/wp-content/uploads/2025/04/Phineas-and-Ferb.jpg?w=1000&h=667&crop=1"
                className="card-img-top"
              />
              <Card.Body className="card-body">
                <Card.Title className="card-title">From Deadline</Card.Title>
                <Card.Text className="card-text">
                  We now have a date for the return of Phineas and Ferb.
                </Card.Text>
                <Button variant="primary" link href="https://deadline.com/2025/04/phineas-and-ferb-revival-premiere-date-trailer-1236358216/">
                  Read More
                </Button>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default News;