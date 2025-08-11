import { Group } from "@mantine/core";
import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header>
      <Group justify="space-between" h="100%">
        <a href="#" className={styles.link}>
          Learn
        </a>
      </Group>
    </header>
  );
};
