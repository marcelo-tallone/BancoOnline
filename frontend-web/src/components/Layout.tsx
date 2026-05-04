import { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { BG, INK } from '../lib/theme';
import HomePage from '../pages/HomePage';
import AccountsPage from '../pages/AccountsPage';
import TransfersPage from '../pages/TransfersPage';
import CardsPage from '../pages/CardsPage';
import SendPage from '../pages/SendPage';
import InvestPage from '../pages/InvestPage';
import LoanPage from '../pages/LoanPage';
import SettingsPage from '../pages/SettingsPage';
import HelpPage from '../pages/HelpPage';
import RequestPage from '../pages/RequestPage';
import NewTransferPage from '../pages/NewTransferPage';
import NewCardPage from '../pages/NewCardPage';
import ActivateCardPage from '../pages/ActivateCardPage';
import NewContactPage from '../pages/NewContactPage';
import LoanConfirmPage from '../pages/LoanConfirmPage';

const pages: Record<string, React.FC<{ onNav: (k: string) => void }>> = {
  home: HomePage,
  accounts: AccountsPage,
  transfers: TransfersPage,
  cards: CardsPage,
  send: SendPage,
  invest: InvestPage,
  loan: LoanPage,
  settings: SettingsPage,
  help: HelpPage,
  request: RequestPage,
  newtransfer: NewTransferPage,
  newcard: NewCardPage,
  activatecard: ActivateCardPage,
  newcontact: NewContactPage,
  loanconfirm: LoanConfirmPage,
};

export default function Layout() {
  const [page, setPage] = useState('home');
  const Page = pages[page] ?? HomePage;

  return (
    <div style={{ display: 'flex', height: '100vh', background: BG, fontFamily: '-apple-system, system-ui, sans-serif', color: INK }}>
      <Sidebar active={page} onNav={setPage} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Topbar />
        <div style={{ flex: 1, overflow: 'auto', padding: '28px 32px 40px' }}>
          <Page onNav={setPage} />
        </div>
      </div>
    </div>
  );
}
