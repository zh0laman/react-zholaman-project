import React from 'react';

const SubmitButton = ({ title }) => {
  return (
    <button
      type="submit"
      style={{
        width: '100%',
        padding: '12px',
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '16px',
        marginTop: '10px'
      }}
    >
      {title}
    </button>
  );
};

export default SubmitButton;