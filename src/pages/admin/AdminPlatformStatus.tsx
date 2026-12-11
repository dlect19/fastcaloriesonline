import { useEffect, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { AlertTriangle, CalendarClock, Loader2, Plus, Save, Store, Trash2, Wrench } from 'lucide-react';
import {
  DAY_SHORT, PLATFORM_STATUS_KEY, currentOrderingBlock, defaultPlatformStatus, describeWindow,
  formatLagosTime, parsePlatformStatus, toMinutes,
  type ClosureWindow, type PlatformStatus,
} from '@/lib/platformStatus';

/** Lagos is UTC+1 all year (no daylight saving). */
const LAGOS_OFFSET_MS = 60 * 60 * 1000;

/** ISO → value for <input type="datetime-local"> in Lagos time. */
const isoToLagosInput = (iso: string | null) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Date(d.getTime() + LAGOS_OFFSET_MS).toISOString().slice(0, 16);
};

/** <input type="datetime-local"> value (Lagos time) → ISO. */
const lagosInputToIso = (value: string) => (value ? new Date(`${value}:00+01:00`).toISOString() : null);

const newWindowId = () => `w${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export default function AdminPlatformStatus() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<PlatformStatus>(defaultPlatformStatus());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedJson, setSavedJson] = useState('');
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from('platform_settings')
        .select('value')
        .eq('key', PLATFORM_STATUS_KEY)
        .maybeSingle();
      if (error) {
        toast({ title: 'Could not load platform status', description: error.message, variant: 'destructive' });
      }
      const parsed = data?.value ? parsePlatformStatus(data.value) : defaultPlatformStatus();
      setStatus(parsed);
      setSavedJson(JSON.stringify(parsed));
      setLoading(false);
    })();
  }, [toast]);

  const dirty = JSON.stringify(status) !== savedJson;
  const liveBlock = useMemo(() => {
    try { return currentOrderingBlock(parsePlatformStatus(savedJson || 'null'), now); } catch { return null; }
  }, [savedJson, now]);
  const draftBlock = useMemo(() => currentOrderingBlock(status, now), [status, now]);

  const setMaintenance = (patch: Partial<PlatformStatus['maintenance']>) =>
    setStatus((s) => ({ ...s, maintenance: { ...s.maintenance, ...patch } }));
  const setClosures = (patch: Partial<PlatformStatus['closures']>) =>
    setStatus((s) => ({ ...s, closures: { ...s.closures, ...patch } }));
  const setWindow = (id: string, patch: Partial<ClosureWindow>) =>
    setClosures({ windows: status.closures.windows.map((w) => (w.id === id ? { ...w, ...patch } : w)) });

  const save = async (next: PlatformStatus = status) => {
    for (const w of next.closures.windows) {
      if (w.days.length === 0) {
        toast({ title: 'Pick at least one day', description: 'Each closing time needs at least one day.', variant: 'destructive' });
        return;
      }
      if (toMinutes(w.from) === null || toMinutes(w.to) === null) {
        toast({ title: 'Check the times', description: 'Each closing time needs a valid "closes at" and "opens at".', variant: 'destructive' });
        return;
      }
    }
    if (next.closures.enabled && next.closures.windows.length === 0) {
      toast({ title: 'Add a closing time', description: 'Add at least one closing time, or switch the schedule off.', variant: 'destructive' });
      return;
    }
    setSaving(true);
    const toStore = { ...next, updated_at: new Date().toISOString() };
    const { error } = await supabase.from('platform_settings').upsert(
      {
        key: PLATFORM_STATUS_KEY,
        value: JSON.stringify(toStore),
        description: 'Maintenance mode and scheduled store closures (Admin → Platform Status)',
      },
      { onConflict: 'key' },
    );
    setSaving(false);
    if (error) {
      toast({ title: 'Save failed', description: error.message, variant: 'destructive' });
      return;
    }
    setStatus(toStore);
    setSavedJson(JSON.stringify(toStore));
    queryClient.invalidateQueries({ queryKey: ['platform-status'] });
    toast({ title: 'Saved', description: 'Customers, vendors and riders will see the change within a minute.' });
  };

  /** One-tap switch for maintenance: saves immediately. */
  const toggleMaintenanceNow = async (enabled: boolean) => {
    const next = { ...status, maintenance: { ...status.maintenance, enabled } };
    setStatus(next);
    await save(next);
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex justify-center p-10"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
      </AdminLayout>
    );
  }

  const m = status.maintenance;
  const c = status.closures;

  return (
    <AdminLayout>
      <div className="mx-auto max-w-3xl space-y-5 p-4 sm:p-6">
        <div>
          <h1 className="text-2xl font-bold">Platform Status</h1>
          <p className="text-sm text-muted-foreground">
            Pause ordering for maintenance, or close all stores on a schedule. Customers, vendors and riders see a pop-up;
            browsing still works, but new orders (app, web and WhatsApp) are refused. In-store POS sales are not affected.
          </p>
        </div>

        {/* Live state */}
        <Card className={liveBlock ? (liveBlock.emergency ? 'border-destructive/50' : 'border-warning/50') : 'border-primary/30'}>
          <CardContent className="flex items-start gap-3 py-4">
            {liveBlock ? (
              liveBlock.kind === 'closure' ? <Store className="mt-0.5 h-5 w-5 text-warning" /> : <Wrench className="mt-0.5 h-5 w-5 text-warning" />
            ) : (
              <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-primary" />
            )}
            <div className="text-sm">
              <p className="font-semibold">
                {liveBlock ? `Orders are paused right now — ${liveBlock.title}` : 'Orders are open right now'}
              </p>
              {liveBlock?.until && (
                <p className="text-muted-foreground">
                  {liveBlock.kind === 'closure' ? 'Stores reopen' : 'Expected back'} {formatLagosTime(liveBlock.until, now)}
                </p>
              )}
              {dirty && <p className="mt-1 text-warning">You have unsaved changes below.</p>}
            </div>
          </CardContent>
        </Card>

        {/* Maintenance */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Wrench className="h-5 w-5" /> Maintenance
                </CardTitle>
                <CardDescription>Turning this on saves straight away and pauses new orders until you turn it off.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                {m.enabled && <Badge variant={m.kind === 'emergency' ? 'destructive' : 'secondary'}>ON</Badge>}
                <Switch checked={m.enabled} disabled={saving} onCheckedChange={toggleMaintenanceNow} />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Type</Label>
                <Select
                  value={m.kind}
                  onValueChange={(v) => setMaintenance({
                    kind: v as 'planned' | 'emergency',
                    title: v === 'emergency' && m.title === 'Under maintenance' ? 'Emergency maintenance'
                      : v === 'planned' && m.title === 'Emergency maintenance' ? 'Under maintenance' : m.title,
                  })}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="planned">Planned maintenance</SelectItem>
                    <SelectItem value="emergency">Emergency maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Pop-up title</Label>
                <Input value={m.title} onChange={(e) => setMaintenance({ title: e.target.value })} maxLength={60} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Message</Label>
              <Textarea
                rows={3}
                value={m.message}
                maxLength={400}
                onChange={(e) => setMaintenance({ message: e.target.value })}
                placeholder="e.g. We're upgrading our payment system. You can browse, but ordering is paused."
              />
            </div>
            <div className="space-y-1.5">
              <Label className="flex items-center gap-1.5"><CalendarClock className="h-4 w-4" /> Expected to be resolved by (Lagos time)</Label>
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  type="datetime-local"
                  className="w-auto"
                  value={isoToLagosInput(m.expected_end_at)}
                  onChange={(e) => setMaintenance({ expected_end_at: lagosInputToIso(e.target.value) })}
                />
                {[30, 60, 120, 240].map((mins) => (
                  <Button
                    key={mins}
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setMaintenance({ expected_end_at: new Date(Date.now() + mins * 60_000).toISOString() })}
                  >
                    +{mins < 60 ? `${mins} min` : `${mins / 60} hr`}
                  </Button>
                ))}
                {m.expected_end_at && (
                  <Button type="button" size="sm" variant="ghost" onClick={() => setMaintenance({ expected_end_at: null })}>
                    Clear
                  </Button>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                Shown in the pop-up as "Expected back …". Maintenance does not switch off by itself — turn it off when done.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Scheduled store closing */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Store className="h-5 w-5" /> Store closing schedule
                </CardTitle>
                <CardDescription>
                  Closes all stores (restaurants, groceries and pharmacies) at these times every week, whatever their own hours say.
                </CardDescription>
              </div>
              <Switch checked={c.enabled} onCheckedChange={(v) => setClosures({ enabled: v })} />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Pop-up title</Label>
                <Input value={c.title} maxLength={60} onChange={(e) => setClosures({ title: e.target.value })} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Message</Label>
              <Textarea
                rows={3}
                value={c.message}
                maxLength={400}
                onChange={(e) => setClosures({ message: e.target.value })}
                placeholder="e.g. All stores are closed on Sundays so our team can rest. We reopen Monday 7 am."
              />
            </div>

            <div className="space-y-3">
              <Label>Closing times</Label>
              {c.windows.length === 0 && (
                <p className="text-sm text-muted-foreground">No closing times yet.</p>
              )}
              {c.windows.map((w) => {
                const allDay = w.from === '00:00' && (w.to === '00:00' || w.to === '24:00');
                return (
                  <div key={w.id} className="space-y-3 rounded-lg border p-3">
                    <div className="flex flex-wrap gap-1.5">
                      {DAY_SHORT.map((d, i) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setWindow(w.id, {
                            days: w.days.includes(i) ? w.days.filter((x) => x !== i) : [...w.days, i].sort(),
                          })}
                          className={`min-h-9 rounded-full border px-3 text-xs ${
                            w.days.includes(i) ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-end gap-3">
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={allDay}
                          onCheckedChange={(v) => setWindow(w.id, v ? { from: '00:00', to: '00:00' } : { from: '16:00', to: '07:00' })}
                        />
                        <span className="text-sm">All day</span>
                      </div>
                      {!allDay && (
                        <>
                          <div className="space-y-1">
                            <Label className="text-xs">Closes at</Label>
                            <Input type="time" className="w-32" value={w.from} onChange={(e) => setWindow(w.id, { from: e.target.value })} />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs">Opens again at</Label>
                            <Input type="time" className="w-32" value={w.to} onChange={(e) => setWindow(w.id, { to: e.target.value })} />
                          </div>
                        </>
                      )}
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="ml-auto text-destructive"
                        aria-label="Remove closing time"
                        onClick={() => setClosures({ windows: c.windows.filter((x) => x.id !== w.id) })}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">{describeWindow(w)}</p>
                  </div>
                );
              })}
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setClosures({ windows: [...c.windows, { id: newWindowId(), days: [0], from: '00:00', to: '00:00' }] })}
                >
                  <Plus className="mr-1 h-4 w-4" /> Sunday, all day
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setClosures({ windows: [...c.windows, { id: newWindowId(), days: [1, 2, 3, 4, 5, 6], from: '22:00', to: '07:00' }] })}
                >
                  <Plus className="mr-1 h-4 w-4" /> Custom closing time
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                If "opens again at" is earlier than "closes at", stores stay closed overnight and reopen the next morning.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Save bar */}
        <div className="sticky bottom-0 z-10 -mx-4 flex items-center gap-3 border-t bg-background/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
          <p className="flex-1 text-xs text-muted-foreground">
            {draftBlock
              ? <span className="flex items-center gap-1.5"><AlertTriangle className="h-3.5 w-3.5 text-warning" /> With these settings, orders are paused right now.</span>
              : 'With these settings, orders are open right now.'}
          </p>
          <Button onClick={() => save()} disabled={saving || !dirty} className="gap-2">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save changes
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
