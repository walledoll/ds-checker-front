import { Outlet, useOutletContext } from 'react-router';
import { AppShell, Loader } from '@mantine/core';
import { Header } from '@widgets/header';
import styles from './Layout.module.scss';
import { Suspense } from 'react';
interface authData{
  fullName: string;
  email: string;
}

interface OutletContextType {
  data: authData;
}

export const Layout = () => {
  const {data} = useOutletContext<OutletContextType>();
  return (
    <AppShell header={{ height: 97 }}>
      <AppShell.Header>
        <Header protect fullname={data.fullName}/>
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
