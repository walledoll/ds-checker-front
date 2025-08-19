import {
  Container,
  Group,
  Menu,
  Modal,
  Tabs,
  Text,
  UnstyledButton,
} from '@mantine/core';
import styles from './Header.module.scss';
import { useState } from 'react';
import cx from 'clsx';
import { IconChevronDown, IconLogout, IconSettings } from '@tabler/icons-react';
import { useLocation, useNavigate } from 'react-router';
import { ROUTES } from '@app/router';
import { useLogout } from '@entities/session/model/useAuth';
import { useDisclosure } from '@mantine/hooks';
import { ChangePasswordForm } from '@widgets/change-password-form';

interface HeaderProps {
  protect?: boolean;
  noMargin?: boolean;
}

const user = {
  name: 'Jane Spoonfighter',
  email: 'janspoon@fighter.dev',
};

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

export const Header = ({ protect, noMargin }: HeaderProps) => {
  const [userMenuOpened, setUserMenuOpened] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { mutate: logout } = useLogout();
  const [opened, { open, close }] = useDisclosure(false);

  const activeTab =
    tabs.find((tab) => tab.path === location.pathname)?.value || 'home';

  const items = tabs.map((tab) => (
    <Tabs.Tab value={tab.value} key={tab.value}>
      {tab.label}
    </Tabs.Tab>
  ));

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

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
            <Menu
              width={260}
              position="bottom-end"
              transitionProps={{ transition: 'pop-top-right' }}
              onClose={() => setUserMenuOpened(false)}
              onOpen={() => setUserMenuOpened(true)}
              withinPortal
            >
              <Menu.Target>
                <UnstyledButton
                  className={cx(styles.user, {
                    [styles.userActive]: userMenuOpened,
                  })}
                >
                  <Group gap={7}>
                    <Text fw={500} size="sm" lh={1} mr={3} p={10}>
                      {user.name}
                    </Text>
                    <IconChevronDown size={12} stroke={1.5} />
                  </Group>
                </UnstyledButton>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Label>Настройки</Menu.Label>
                <Menu.Item
                  onClick={open}
                  leftSection={<IconSettings size={16} stroke={1.5} />}
                >
                  Сменить пароль
                </Menu.Item>
                <Menu.Item
                  onClick={handleLogout}
                  leftSection={<IconLogout size={16} stroke={1.5} />}
                >
                  Выйти
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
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
