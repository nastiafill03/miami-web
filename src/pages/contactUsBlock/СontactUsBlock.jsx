import coronaIcon from '../../images/Icon-Corona-virus.svg';
import { ConsultForm } from '../../commons/ConsultForm.jsx';

function ContactUsBlock() {
  return (
    <div className="testimonials-block" id="contacts">
      <div className="heading-icon">
        <h2 className="heading2">Contac Us</h2>
        <img className="coronaIcon" src={coronaIcon} alt="coronaIcon" />
      </div>
      <div className="info">
        <div>
          <p className="text14">Phone</p>
          <p className="text16">+1 234 5555-55-55</p>
          <p className="text14">Email</p>
          <p className="text16">hello@miami.com</p>
        </div>
        <div className="address">
          <p className="text14">Address</p>
          <p className="text16">
            400 first ave. n.suite 700 Minneapolis, MN 55401
          </p>
        </div>
        <div>
          <ConsultForm />
        </div>
      </div>
    </div>
  );
}

export default ContactUsBlock;
