import { Outlet } from "react-router";
import { AppShell } from "@mantine/core";
import { Header } from "@widgets/header";

export const Layout = () => {
  return (
    <AppShell header={{ height: 60 }}>
      <AppShell.Header>
        <Header />
      </AppShell.Header>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};
