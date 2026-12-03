"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Header } from "@/components/layout/header";
import { StickySaveBar } from "@/components/ui/sticky-save-bar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ServiceMultiSelect } from "@/components/forms/service-multi-select";
import { AddressAutocomplete } from "@/components/forms/address-autocomplete";
import { CreateClientModal } from "@/components/admin/create-client-modal";
import { PROJECT_STATUSES } from "@/lib/constants";
import type { Client as FullClient } from "@/lib/types";

interface ClientOption {
  id: string;
  name: string;
  company: string | null;
}

export default function NewProjectPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [clients, setClients] = useState<ClientOption[]>([]);
  const [clientId, setClientId] = useState("");
  const [createClientOpen, setCreateClientOpen] = useState(false);
  // Property address: Google suggestions on Street Address fill City and ZIP, and the state is
  // sent as a hidden field (like the request form) so the saved address includes it. Editing the
  // street or city by hand drops that state, since it may no longer match.
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [addressState, setAddressState] = useState("");
  // "+ Add Project" from a pipeline column (New interface) → ?status=<stage>
  const [status, setStatus] = useState<string>(PROJECT_STATUSES[0].value);
  useEffect(() => {
    const preset = new URLSearchParams(window.location.search).get("status");
    if (preset && PROJECT_STATUSES.some((s) => s.value === preset)) setStatus(preset);
  }, []);

  useEffect(() => {
    fetch("/api/clients")
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        setClients(data);
        // "New Project" from a client (Client View, Clients table) → ?client=<id>
        const preset = new URLSearchParams(window.location.search).get("client");
        if (preset && data.some((c: ClientOption) => c.id === preset)) setClientId(preset);
      });
  }, []);

  function handleClientCreated(client: FullClient) {
    const option: ClientOption = {
      id: client.id,
      name: client.name,
      company: client.company ?? null,
    };
    setClients((prev) => {
      if (prev.some((c) => c.id === option.id)) return prev;
      return [...prev, option].sort((a, b) => a.name.localeCompare(b.name));
    });
    setClientId(option.id);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error || "Failed to create project");
      }

      const project = await res.json();
      router.push(`/admin/projects/${project.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header variant="dashboard" userRole="admin" />
      <main className="app-page mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8 pb-6 md:pb-24">
        <Card>
          <CardHeader>
            <CardTitle>Create Project</CardTitle>
            <p className="text-sm text-muted">
              Project name is generated automatically from the client, address, and service. Pick several
              services to create one project with one combined preliminary estimate.
            </p>
          </CardHeader>
          <CardContent>
            <form id="new-project-form" onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="client_id">Client *</Label>
                <div className="flex gap-2">
                  <div className="min-w-0 flex-1">
                    <Select
                      id="client_id"
                      name="client_id"
                      required
                      value={clientId}
                      onChange={(e) => setClientId(e.target.value)}
                      placeholder="Select a client"
                      options={clients.map((c) => ({
                        value: c.id,
                        label: c.company ? `${c.name} (${c.company})` : c.name,
                      }))}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    className="shrink-0 px-3"
                    aria-label="Create new client"
                    title="Create new client"
                    onClick={() => setCreateClientOpen(true)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="street_address">Street Address *</Label>
                <AddressAutocomplete
                  id="street_address"
                  name="street_address"
                  required
                  placeholder="Start typing the property address"
                  value={street}
                  onChange={(v) => {
                    setStreet(v);
                    setAddressState("");
                  }}
                  onPick={(a) => {
                    setStreet(a.street || a.formatted);
                    setCity(a.city);
                    setZip(a.zip);
                    setAddressState(a.state);
                  }}
                />
                {addressState ? <input type="hidden" name="state" value={addressState} /> : null}
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    name="city"
                    required
                    placeholder="Orange Beach"
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      setAddressState("");
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">ZIP *</Label>
                  <Input
                    id="zip"
                    name="zip"
                    required
                    placeholder="36561"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="service_type">Services *</Label>
                  <ServiceMultiSelect id="service_type" name="service_type" required placeholder="Select services" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    id="status"
                    name="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    options={PROJECT_STATUSES.map((s) => ({ value: s.value, label: s.label }))}
                  />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="proposed_shoot_at">Proposed Shoot Date and Time</Label>
                  <Input id="proposed_shoot_at" name="proposed_shoot_at" type="datetime-local" className="min-h-11" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="delivery_date">Delivery Date</Label>
                  <Input id="delivery_date" name="delivery_date" type="date" className="min-h-11" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" name="notes" rows={3} />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}
            </form>
          </CardContent>
        </Card>
      </main>
      <StickySaveBar
        onSave={() => (document.getElementById("new-project-form") as HTMLFormElement)?.requestSubmit()}
        saving={loading}
        label="Create Project"
      />
      <CreateClientModal
        open={createClientOpen}
        onClose={() => setCreateClientOpen(false)}
        onCreated={handleClientCreated}
      />
    </div>
  );
}
