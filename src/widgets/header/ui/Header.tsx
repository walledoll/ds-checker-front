import { Container, Group, Modal, Tabs } from '@mantine/core';
import styles from './Header.module.scss';
import cx from 'clsx';
import { useLocation, useNavigate } from 'react-router';
import { ROUTES } from '@app/router';
import { useDisclosure } from '@mantine/hooks';
import { ChangePasswordForm } from '@widgets/change-password-form';
import { NotificationsMenu } from '@widgets/notifications-menu';
import { UserProfileMenu } from '@widgets/user-profile-menu';

interface HeaderProps {
  protect?: boolean;
  noMargin?: boolean;
  fullname?: string;
}

const tabs = [
  {
    value: 'home',
    label: 'Проверка подписи',
    path: ROUTES.HOMEPAGE,
  },
  {
    value: 'history',
    label: 'История проверок',
    path: ROUTES.HISTORY_PAGE,
  },
];

export const Header = ({ protect, noMargin, fullname }: HeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [opened, { open, close }] = useDisclosure(false);

  const activeTab =
    tabs.find((tab) => tab.path === location.pathname)?.value || 'home';

  const items = tabs.map((tab) => (
    <Tabs.Tab value={tab.value} key={tab.value}>
      {tab.label}
    </Tabs.Tab>
  ));

  return (
    <header className={cx(styles.header, { [styles.noMargin]: noMargin })}>
      <Modal
        opened={opened}
        onClose={close}
        title="Смена пароля"
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
        centered
      >
        <ChangePasswordForm />
      </Modal>

      <Container className={styles.mainSection} size={'1280px'}>
        <Group justify="space-between">
          <img
            className={styles.logo}
            draggable={false}
            src="/logos/SignCheckLogo.png"
            alt="Logo"
            onClick={() => navigate(ROUTES.HOMEPAGE)}
          />
          {protect ? (
            <div className={styles.userSection}>
              <NotificationsMenu />

              <UserProfileMenu fullname={fullname || ''} open={open} />
            </div>
          ) : (
            <h1 className={styles.verify}>
              Быстрая проверка цифровых подписей
            </h1>
          )}
        </Group>
      </Container>
      {protect && (
        <Container size={'1280px'}>
          <Tabs
            value={activeTab}
            variant="outline"
            onChange={(value) => {
              const tab = tabs.find((t) => t.value === value);
              if (tab) navigate(tab.path);
            }}
            classNames={{
              root: styles.tabs,
              list: styles.tabsList,
              tab: styles.tab,
            }}
          >
            <Tabs.List>{items}</Tabs.List>
          </Tabs>
        </Container>
      )}
    </header>
  );
};
