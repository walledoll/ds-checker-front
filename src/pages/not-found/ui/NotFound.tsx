import { Header } from '@widgets/header';
import styles from './NotFound.module.scss';
import { Button } from '@mantine/core';
import { useNavigate } from 'react-router';
import { ROUTES } from '@app/router/routes';

export const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className={styles.wrapper}>
      <Header noMargin />
      <div className={styles.container}>
        <h1>Упсс... Такой страницы не существует</h1>
        <Button
          style={{ backgroundColor: 'var(--color-blue)' }}
          onClick={() => navigate(ROUTES.HOMEPAGE)}
        >
          Вернуться на главную
        </Button>
        <p>
          Нашли ошибку? <a href="*">Связаться с нами</a>
        </p>
      </div>
    </div>
  );
};
