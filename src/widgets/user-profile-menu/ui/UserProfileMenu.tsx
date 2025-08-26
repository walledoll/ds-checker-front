import { ROUTES } from '@app/router';
import { useLogout } from '@entities/session/model/useAuth';
import { Group, Menu, Modal, Text, UnstyledButton } from '@mantine/core';
import { IconChevronDown, IconLogout, IconSettings } from '@tabler/icons-react';
import { useNavigate } from 'react-router';
import styles from './UserProfileMenu.module.scss';
import { ChangePasswordForm } from '@widgets/change-password-form';
import { useDisclosure } from '@mantine/hooks';

interface Props {
  fullname: string;
}

export const UserProfileMenu = (props: Props) => {
  const [opened, { open, close }] = useDisclosure(false);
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
    </Menu>
  );
};
