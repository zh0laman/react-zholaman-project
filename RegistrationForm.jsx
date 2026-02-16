import React from 'react';
import InputField from "./InputField";
import SubmitButton from "./SubmitButton";

const RegistrationForm = ({ onFormSubmit }) => {
  return (
    <form 
      onSubmit={onFormSubmit} 
      style={{ 
        maxWidth: '400px', 
        margin: '0 auto', 
        padding: '20px', 
        border: '1px solid #ddd', 
        borderRadius: '8px' 
      }}
    >
      <InputField label="Имя пользователя" type="text" name="username" placeholder="ivan_ivanov" />
      <InputField label="Электронная почта" type="email" name="email" placeholder="mail@example.com" />
      <InputField label="Пароль" type="password" name="password" placeholder="Мин. 8 символов" />
      <InputField label="Номер телефона" type="tel" name="phone" placeholder="+7 (900) 000-00-00" />
      <InputField label="Страна" type="text" name="country" placeholder="Россия" />
      <InputField label="Город" type="text" name="city" placeholder="Москва" />
      <InputField label="Возраст" type="number" name="age" placeholder="18" />

      <SubmitButton title="Зарегистрироваться" />
    </form>
  );
};

export default RegistrationForm;