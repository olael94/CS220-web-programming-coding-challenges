import { useState } from 'react';
import './Dropdown.css';
import PropTypes from 'prop-types';

const Dropdown = ({ onPreview, onEdit, onClone, onDelete }) => {
  //const isOpen = false;
  const [isOpen, setIsOpen] = useState(false);

  const handlePreviewClick = () => {
    onPreview();
    toggleDropdown();
  };

  const handleEditClick = () => {
    onEdit();
    toggleDropdown();
  };

  const handleCloneClick = () => {
    onClone();
    toggleDropdown();
  };

  const handleDeleteClick = () => {
    if (window.confirm('Are you sure you want to delete?')) {
      onDelete();
    }
    toggleDropdown();
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div data-testid={'dropdown'} className="dropdown">
      <button data-testid={'menuButton'} className="dropdown-btn" onClick={toggleDropdown}>
        Menu
      </button>
      {isOpen && (
        <div className="dropdown-container">
          <button data-testid="previewButton" className="dropdown-item" onClick={handlePreviewClick}>
            Preview
          </button>
          <button data-testid="editButton" className="dropdown-item" onClick={handleEditClick}>
            Edit
          </button>
          <button data-testid="cloneButton" className="dropdown-item" onClick={handleCloneClick}>
            Clone
          </button>
          <div className="dropdown-divider"></div>
          <button data-testid="deleteButton" className="dropdown-item danger" onClick={handleDeleteClick}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

Dropdown.propTypes = {
  onPreview: PropTypes.func,
  onEdit: PropTypes.func,
  onClone: PropTypes.func,
  onDelete: PropTypes.func,
};

Dropdown.defaultProps = {
  onPreview: () => {},
  onEdit: () => {},
  onClone: () => {},
  onDelete: () => {},
};

export default Dropdown;
