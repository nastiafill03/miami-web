import closeIcon from '../../images/Icon-Close.svg';
import logo from '../../images/Logo_Miami.svg';

const ModalMenu = ({ onClose, isClosing }) => {
  return (
    <div className={`modal-menu ${isClosing ? 'modal-menu--closing' : ''}`}>
      <div className="modal-header">
        <button className="button-close" type="button" onClick={onClose}>
          <img className="close-icon" src={closeIcon} alt="Close menu" />
        </button>
        <a href="#home">
          <img className="logo" src={logo} alt="Miami logo" />
        </a>
      </div>
      <nav className="modal-nav">
        <a href="#home" onClick={onClose}>
          HOME
        </a>
        <a href="#about" onClick={onClose}>
          ABOUT US
        </a>
        <a href="#gallery" onClick={onClose}>
          GALLERY
        </a>
        <a href="#testimonials" onClick={onClose}>
          TESTIMONIALS
        </a>
        <a href="#contacts" onClick={onClose}>
          CONTACTS
        </a>
      </nav>
      <div>
        <p className="num-text">+1 234 555-55-55</p>
        <button className="call-to-order" type="button">
          CALL TO ORDER
        </button>
      </div>
    </div>
  );
};

export default ModalMenu;
