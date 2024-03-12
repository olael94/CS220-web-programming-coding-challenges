import './Button.css';
import PropTypes from 'prop-types';

function Button({ children, onClick }) {
  return <button data-testid="button">Finish me</button>;
}

Button.propTypes = {};

Button.defaultProps = {};

export default Button;
