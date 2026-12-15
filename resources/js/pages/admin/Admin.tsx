import { Head } from '@inertiajs/react';

import { UsageChart } from '../../components/blocks/UsageChart';
import AppLayout from '../../layouts/AppLayout';

export default function Admin() {
  return (
    <AppLayout>
      <Head title="Admin" />
      <UsageChart
        title="Platform Activity"
        description="New users, websites, and databases across all accounts."
      />
    </AppLayout>
  );
}
