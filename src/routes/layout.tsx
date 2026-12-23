import { Outlet } from 'react-router';
import { SiteHeader } from '../components/SiteHeader';
import { CommandMenu } from '../components/CommandMenu';
import { SiteFooter } from '../components/SiteFooter';
import { ChatWidget } from '../components/chat/ChatWidget';
import { GlossaryPopover } from '../components/glossary/GlossaryPopover';
import { Container } from '../components/ui/Container';

export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">
        Naar inhoud
      </a>
      <SiteHeader />
      <Container as="main" id="main" tabIndex={-1} className="py-12 outline-none sm:py-16">
        <Outlet />
      </Container>
      <SiteFooter />
      <CommandMenu />
      <GlossaryPopover />
      <ChatWidget />
    </>
  );
}
