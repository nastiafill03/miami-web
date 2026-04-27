import logo from '../../../images/Logo_Miami.svg';
import burgerIcon from '../../../images/Icon-Burger-menu.svg';
import burgerIconHoverd from '../../../images/Icon-Burger-menu-hover.svg';
import phoneIcon from '../../../images/Icon-Phone-call.svg';
import { useState } from 'react';
import ModalMenu from '../../../commons/modal-menu/ModalMenu';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMenuClosing, setIsMenuClosing] = useState(false);
  const [isBurgerHovered, setIsBurgerHovered] = useState(false);

  const handleCloseMenu = () => {
    setIsMenuClosing(true);

    setTimeout(() => {
      setIsMenuOpen(false);
      setIsMenuClosing(false);
    }, 400);
  };

  return (
    <>
      <div className="header">
        <button
          className="button-menu"
          type="button"
          onClick={() => setIsMenuOpen(true)}
        >
          <div
            style={{ cursor: 'pointer' }}
            onMouseEnter={() => setIsBurgerHovered(true)}
            onMouseLeave={() => setIsBurgerHovered(false)}
          >
            {isBurgerHovered ? (
              <img
                className="headerIcon"
                src={burgerIconHoverd}
                alt="Open menu"
              />
            ) : (
              <img className="headerIcon" src={burgerIcon} alt="Open menu" />
            )}
          </div>
        </button>
        <a href="#home">
          <img className="logo" src={logo} alt="Miami logo" />
        </a>
        <div className="phone-icon-block">
          <span className="header-phone-number">+1 234 555-55-55</span>
          <img className="headerIcon" src={phoneIcon} alt="Call us" />
        </div>
      </div>
      {isMenuOpen && (
        <ModalMenu onClose={handleCloseMenu} isClosing={isMenuClosing} />
      )}
    </>
  );
}

export default Header;
