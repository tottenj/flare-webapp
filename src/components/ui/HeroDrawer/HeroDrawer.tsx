'use client';

import { Drawer } from '@heroui/react';
import type { ComponentProps } from 'react';

export type HeroDrawerProps = ComponentProps<typeof Drawer>;

function HeroDrawerRoot(props: HeroDrawerProps) {
  return <Drawer {...props} />;
}

const HeroDrawer = Object.assign(HeroDrawerRoot, {
  Trigger: Drawer.Trigger,
  Backdrop: Drawer.Backdrop,
  Content: Drawer.Content,
  Dialog: Drawer.Dialog,
  Header: Drawer.Header,
  Heading: Drawer.Heading,
  Body: Drawer.Body,
  Footer: Drawer.Footer,
  Handle: Drawer.Handle,
  CloseTrigger: Drawer.CloseTrigger,
});

export default HeroDrawer;
