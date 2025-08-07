import styles from "./Layout.module.scss";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main>
      <div className={styles.wrapper}>{children}</div>
    </main>
  );
};
