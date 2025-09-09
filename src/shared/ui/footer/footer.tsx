import React from 'react';
import cl from './Footer.module.scss';

const Footer: React.FC = () => {
  return (
    <footer className={cl.footer}>
      Бот может ошибаться — пожалуйста, перепроверяйте важную информацию.
    </footer>
  );
};

export default Footer;
