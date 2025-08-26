import { ROUTES } from '@app/router';
import { useLogout } from '@entities/session/model/useAuth';
import { Group, Menu, Text, UnstyledButton } from '@mantine/core';
import { IconChevronDown, IconLogout, IconSettings } from '@tabler/icons-react';
import { useNavigate } from 'react-router';
import styles from './UserProfileMenu.module.scss';

interface Props {
  fullname: string;
  open: () => void;
}

export const UserProfileMenu = (props: Props) => {
  const { mutate: logout } = useLogout();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <Menu
      width={260}
      position="bottom-end"
      transitionProps={{ transition: 'pop-top-right' }}
      withinPortal
    >
      <Menu.Target>
        <UnstyledButton className={styles.user}>
          <Group gap={7} p={10}>
            <Text fw={500} size="sm" lh={1} mr={3}>
              {props.fullname}
            </Text>
            <IconChevronDown size={12} stroke={1.5} />
          </Group>
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>Настройки</Menu.Label>
        <Menu.Item
          onClick={props.open}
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
  );
};
