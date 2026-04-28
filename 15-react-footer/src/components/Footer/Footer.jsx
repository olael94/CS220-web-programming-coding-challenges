import './Footer.css';
import PropTypes from 'prop-types';

const Footer = ({ links }) => {
  const year = new Date().getFullYear();

  return (
    <footer data-testid={'footer'} className={'footer'}>
      <ul>
        {/* First Link Home */}
        <li data-testid="footerLink0">
          <a href={links[0]?.url}>{links[0]?.title}</a>
        </li>
        {/* First Link About */}
        <li data-testid="footerLink1">
          <a href={links[1]?.url}>{links[1]?.title}</a>
        </li>
        {/* First Link Projects */}
        <li data-testid="footerLink2">
          <a href={links[2]?.url}>{links[2]?.title}</a>
        </li>
        {/* First Link Uses */}
        <li data-testid="footerLink3">
          <a href={links[3]?.url}>{links[3]?.title}</a>
        </li>
      </ul>
      {/* use javascript to get the current year*/}
      <p data-testid="footerContent">© {year}</p>
    </footer>
  );
};

Footer.propTypes = {
  links: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
    })
  ),
};

Footer.defaultProps = {
  links: [],
};

export default Footer;
