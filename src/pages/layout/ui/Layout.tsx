import { Outlet } from "react-router";
import { AppShell, Loader } from "@mantine/core";
import { Header } from "@widgets/header";
import styles from "./Layout.module.scss";
import { Suspense } from "react";

export const Layout = () => {
  return (
    <AppShell header={{ height: 60 }}>
      <AppShell.Header>
        <Header />
      </AppShell.Header>

      <AppShell.Main>
        <div className={styles.container}>
          <Suspense
            fallback={
              <div className={styles.loader}>
                <Loader color="blue" type="bars" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </div>
      </AppShell.Main>
    </AppShell>
  );
};
