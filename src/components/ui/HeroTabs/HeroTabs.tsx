import { Tabs } from '@heroui/react';
import type { ComponentProps } from 'react';

export type HeroTabsProps = ComponentProps<typeof Tabs>;

function HeroTabsRoot(props: HeroTabsProps) {
  return <Tabs {...props} />;
}

const HeroTabs = Object.assign(HeroTabsRoot, {
  ListContainer: Tabs.ListContainer,
  List: Tabs.List,
  Tab: Tabs.Tab,
  Indicator: Tabs.Indicator,
  Separator: Tabs.Separator,
  Panel: Tabs.Panel,
});

export default HeroTabs;
