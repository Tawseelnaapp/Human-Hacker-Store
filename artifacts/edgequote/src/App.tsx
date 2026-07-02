import { Route, Switch, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Customers from "@/pages/Customers";
import CustomerDetail from "@/pages/CustomerDetail";
import EquipmentPage from "@/pages/Equipment";
import Proposals from "@/pages/Proposals";
import ProposalWizard from "@/pages/ProposalWizard";
import SettingsPage from "@/pages/Settings";
import PublicProposal from "@/pages/PublicProposal";
import { Spinner } from "@/components/ui";

export type Me = { id: number; name: string; email: string; role: string };

function AuthedApp() {
  const [location] = useLocation();
  const { data: me, isLoading, error } = useQuery<Me>({ queryKey: ["/api/auth/me"] });

  if (isLoading) return <Spinner />;
  if (error || !me) return <Login />;

  return (
    <Layout me={me} location={location}>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/customers" component={Customers} />
        <Route path="/customers/:id">{(params) => <CustomerDetail id={Number(params.id)} />}</Route>
        <Route path="/proposals" component={Proposals} />
        <Route path="/proposals/new">{() => <ProposalWizard />}</Route>
        <Route path="/proposals/:id/edit">{(params) => <ProposalWizard editId={Number(params.id)} />}</Route>
        <Route path="/equipment" component={EquipmentPage} />
        <Route path="/settings" component={SettingsPage} />
        <Route>
          <div className="py-20 text-center text-slate-500">Page not found</div>
        </Route>
      </Switch>
    </Layout>
  );
}

export default function App() {
  return (
    <Switch>
      {/* Public customer-facing proposal — no auth, no app chrome */}
      <Route path="/p/:token">{(params) => <PublicProposal token={params.token} />}</Route>
      <Route>
        <AuthedApp />
      </Route>
    </Switch>
  );
}
