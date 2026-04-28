import './Navbar.css';
import PropTypes from 'prop-types';

function Navbar({ options = [] }) {
  return (
    //Renders the Navbar container
    //Renders the unordered list inside the Navbar
    //Maps over options array to render list items
    //Renders each list item
    //Trim the text content of the label
    <nav data-testid="nav" className="navbar">
      <ul data-testid="ul" className="navbar ul">
        {options.map((option, index) => (
          <li key={index} data-testid={`li${index}`} className="navbar li">
            <a data-testid={`a${index}`} className="link" href={option.path}>
              {option.label.trim()}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

Navbar.propTypes = {
  // Specifies prop types for the Navbar component
  options: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Navbar;
