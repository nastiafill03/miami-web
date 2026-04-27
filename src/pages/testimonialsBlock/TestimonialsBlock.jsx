import coronaIcon from '../../images/Icon-Corona-virus.svg';
import leslie from '../../images/leslie.png';
import scarlett from '../../images/scarlett.png';
import max from '../../images/max.png';

function TestimonialsBlock() {
  return (
    <div className="testimonials-block" id="testimonials">
      <div className="heading-icon">
        <h2 className="heading2">Testimonials</h2>
        <img className="coronaIcon" src={coronaIcon} alt="coronaIcon" />
      </div>
      <div className="testimonials">
        <div className="person-block">
          <img className="photo" src={leslie} alt="CEO" />
          <h3 className="name">Leslie Mckinney</h3>
          <p className="text14">CEO</p>
          <p className="descr">
            Nice work, Certificates National Association of Realtors (USA)
          </p>
        </div>
        <div className="person-block">
          <img className="photo" src={scarlett} alt="Senior Vice President" />
          <h3 className="name">Scarlett Hawkins</h3>
          <p className="text14">Senior Vice President</p>
          <p className="descr">
            My soul is illuminated by an unearthly joy, as these beautiful
            spring morning, which I enjoy with all my heart
          </p>
        </div>
        <div className="person-block">
          <img className="photo" src={max} alt="Chief Design Officer" />
          <h3 className="name">Max Henry</h3>
          <p className="text14">Chief Design Officer</p>
          <p className="descr">
            When my lovely valley of steam rises and half-day sun is above an
            impermeable
          </p>
        </div>
      </div>
    </div>
  );
}

export default TestimonialsBlock;
