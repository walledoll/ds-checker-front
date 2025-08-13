import { Outlet } from "react-router";
import { AppShell } from "@mantine/core";
import { Header } from "@widgets/header";
import styles from "./Layout.module.scss";

export const Layout = () => {
  return (
    <AppShell header={{ height: 60 }}>
      <AppShell.Header>
        <Header />
      </AppShell.Header>

      <AppShell.Main>
        <div className={styles.container}>
          <Outlet />
        </div>
      </AppShell.Main>
    </AppShell>
  );
};
