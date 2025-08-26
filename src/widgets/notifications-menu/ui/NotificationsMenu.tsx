import { useGetNotifications } from '@entities/notifications';
import {
  Badge,
  Button,
  Group,
  Indicator,
  Menu,
  Notification,
  ScrollArea,
  Text,
} from '@mantine/core';
import {
  IconBell,
  IconCheck,
  IconExclamationMark,
  IconX,
} from '@tabler/icons-react';

export const NotificationsMenu = () => {
  const { data: notifications = [] } = useGetNotifications();

  const unreadCount = notifications.filter((n) => !n.isRead).length || 0;

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <IconCheck size={16} />;
      case 'error':
        return <IconX size={16} />;
      default:
        return <IconExclamationMark size={16} />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    });
  };

  return (
    <Menu position="bottom-end" width={350}>
      <Menu.Target>
        <Indicator
          size={16}
          offset={4}
          label={unreadCount}
          disabled={unreadCount === 0}
          color="red"
          withBorder
        >
          <Button variant="subtle" color="gray" radius={'50%'} px="xs">
            <IconBell size={20} />
          </Button>
        </Indicator>
      </Menu.Target>

      <Menu.Dropdown>
        <Group justify="space-between">
          <Menu.Label>Уведомления</Menu.Label>
          {unreadCount > 0 && (
            <Badge color="red" variant="filled" size="xs">
              {unreadCount} непрочитанных
            </Badge>
          )}
        </Group>

        <Menu.Divider />

        <ScrollArea.Autosize mah={300}>
          {notifications?.length === 0 ? (
            <Text size="xs" ta="center" py="md" c="dimmed">
              Уведомлений нет
            </Text>
          ) : (
            notifications?.map((item) => (
              <Notification
                key={item.id}
                withCloseButton={false}
                icon={getIcon(item.type)}
                title={item.message}
                color={
                  item.type === 'success'
                    ? 'green'
                    : item.type === 'error'
                      ? 'red'
                      : 'blue'
                }
                radius="sm"
              >
                <Group mt="xs">
                  <Text size="xs" c="dimmed">
                    {formatDate(item.createdAt)}
                  </Text>
                  {!item.isRead && (
                    <Badge size="xs" variant="dot">
                      Новое
                    </Badge>
                  )}
                </Group>
              </Notification>
            ))
          )}
        </ScrollArea.Autosize>
      </Menu.Dropdown>
    </Menu>
  );
};
