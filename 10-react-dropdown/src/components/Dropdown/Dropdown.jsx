import { useState } from 'react';
import './Dropdown.css';
import PropTypes from 'prop-types';

const Dropdown = ({ onPreview, onEdit, onClone, onDelete }) => {
  const isOpen = false;

  return (
    <div data-testid={'dropdown'} className="dropdown">
      <button data-testid={'menuButton'} className="dropdown-btn">
        Finish me
      </button>

      {isOpen && <div className="dropdown-container">Finish me</div>}
    </div>
  );
};

Dropdown.propTypes = {};

Dropdown.defaultProps = {};

export default Dropdown;
