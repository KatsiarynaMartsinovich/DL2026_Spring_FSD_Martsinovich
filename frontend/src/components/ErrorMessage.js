import React from 'react';
import { WiDaySunny } from 'react-icons/wi';

function ErrorMessage({ message }) {
  return (
    <div className="error-message">
      <h2>Упс! Что-то пошло не так</h2>
      <p>{message}</p>
      <p>Попробуйте:</p>
      <ul>
        <li>Проверить название города</li>
        <li>Обновить страницу</li>
        <li>Проверить подключение к интернету</li>
      </ul>
    </div>
  );
}

export default ErrorMessage;