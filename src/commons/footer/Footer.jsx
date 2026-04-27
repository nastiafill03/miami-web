import logo from '../../images/Logo_Miami.svg';

function Footer() {
  return (
    <div className="footer">
      <a href="#home">
        <img className="logo-footer" src={logo} alt="Miami logo" />
      </a>
    </div>
  );
}

export default Footer;
