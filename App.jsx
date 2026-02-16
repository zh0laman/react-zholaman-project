import React from 'react';
import RegistrationForm from './components/RegistrationForm';

function App() {
  const handleRegistration = (event) => {
  
    event.preventDefault();
    const formData = new FormData(event.target);
    const result = Object.fromEntries(formData.entries());
    console.log('Пользователь зарегистрирован:', result);
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>
      <h1 style={{ textAlign: 'center' }}>Регистрация в системе</h1>
      <RegistrationForm onFormSubmit={handleRegistration} />
    </div>
  );
}

export default App;