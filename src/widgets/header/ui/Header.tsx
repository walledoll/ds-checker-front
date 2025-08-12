import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <img draggable={false} src="/logos/SignCheckLogo.png" alt="Logo" />

      <span>Jane Spoonfighter</span>
    </header>
  );
};
