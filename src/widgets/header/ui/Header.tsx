import {
  Container,
  Group,
  Menu,
  Tabs,
  Text,
  UnstyledButton,
} from "@mantine/core";
import styles from "./Header.module.scss";
import { useState } from "react";
import cx from "clsx";
import { IconChevronDown, IconLogout } from "@tabler/icons-react";
import { useLocation, useNavigate, useParams } from "react-router";
import { ROUTES } from "@app/router";

const user = {
  name: "Jane Spoonfighter",
  email: "janspoon@fighter.dev",
};

const tabs = [
  {
    value: "home",
    label: "Проверка подписей",
    path: ROUTES.HOMEPAGE,
  },
  {
    value: "history",
    label: "История проверок",
    path: ROUTES.HISTORY_PAGE,
  },
];

export const Header = () => {
  const [userMenuOpened, setUserMenuOpened] = useState(false);
  const navigate = useNavigate();
  const { tabValue } = useParams();
  const location = useLocation();

  const activeTab =
    tabs.find((tab) => tab.path === location.pathname)?.value || "home";

  console.log(tabValue);

  const items = tabs.map((tab) => (
    <Tabs.Tab value={tab.value} key={tab.value}>
      {tab.label}
    </Tabs.Tab>
  ));

  return (
    <header className={styles.header}>
      <Container className={styles.mainSection} size={"1280px"}>
        <Group justify="space-between">
          <img
            className={styles.logo}
            draggable={false}
            src="/logos/SignCheckLogo.png"
            alt="Logo"
          />

          <Menu
            width={260}
            position="bottom-end"
            transitionProps={{ transition: "pop-top-right" }}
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
              <Menu.Item leftSection={<IconLogout size={16} stroke={1.5} />}>
                Выйти
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Container>

      <Container size={"1280px"}>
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
    </header>
  );
};
