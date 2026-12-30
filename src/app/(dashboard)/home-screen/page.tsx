import { createClient } from '@/lib/supabase/server';
import { PageHeader } from '@/components/shared/page-header';
import { SlidersTab } from './sliders-tab';

// The «Γρήγορη πρόσβαση» and «Chips προϊόντων» tabs were removed from this page:
// the app never read those two settings (its home tiles are built in), so saving
// them changed nothing. Their forms and actions are still in this folder.
export default async function HomeScreenPage() {
  const supabase = await createClient();
  const [{ data: sliders }, { data: events }, { data: products }] = await Promise.all([
    supabase.from('home_sliders').select('*').order('sort_order'),
    supabase.from('events').select('id, title').eq('status', 'published').order('date', { ascending: false }),
    supabase.from('products').select('id, name').eq('status', 'published').order('sort_order'),
  ]);

  return (
    <div>
      <PageHeader title="Αρχική οθόνη" description="Τα banners του Hero slider που βλέπουν τα μέλη στην αρχική της εφαρμογής." />
      <SlidersTab rows={sliders ?? []} events={events ?? []} products={(products ?? []).map((p) => ({ id: p.id, title: p.name }))} />
    </div>
  );
}
