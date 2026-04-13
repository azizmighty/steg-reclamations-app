import { useState } from 'react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts'

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const MOCK_STATS = {
  total: 1284,
  enCours: 342,
  resolues: 789,
  enAttente: 153,
}

const MOCK_BY_TYPE = [
  { type: "Coupure élec.", count: 412 },
  { type: "Facture", count: 298 },
  { type: "Fuite gaz", count: 187 },
  { type: "Compteur", count: 156 },
  { type: "Connexion", count: 143 },
  { type: "Autre", count: 88 },
]

const MOCK_TREND = [
  { date: "01 Jan", count: 38 },
  { date: "05 Jan", count: 52 },
  { date: "10 Jan", count: 45 },
  { date: "15 Jan", count: 67 },
  { date: "20 Jan", count: 71 },
  { date: "25 Jan", count: 58 },
  { date: "30 Jan", count: 84 },
]

const MOCK_BY_REGION = [
  { region: "Tunis",    count: 354, color: "#1a56a0" },
  { region: "Sfax",    count: 198, color: "#0ea5e9" },
  { region: "Sousse",  count: 167, color: "#f59e0b" },
  { region: "Bizerte", count: 132, color: "#22c55e" },
  { region: "Nabeul",  count: 118, color: "#ef4444" },
  { region: "Autres",  count: 315, color: "#8b5cf6" },
]

const MOCK_RECLAMATIONS = [
  { id: 1, ref: "REC-2025-001", compteur: "STG-4521789", type: "Coupure d'électricité", region: "Tunis",    statut: "EN_COURS",   date: "08 Jan 2025", client: "Mohamed Ben Ali",    priorite: "Urgente" },
  { id: 2, ref: "REC-2025-002", compteur: "STG-7832541", type: "Facture incorrecte",    region: "Sfax",     statut: "RESOLU",     date: "07 Jan 2025", client: "Sonia Hamdi",        priorite: "Normale" },
  { id: 3, ref: "REC-2025-003", compteur: "STG-1290034", type: "Fuite de gaz",          region: "Sousse",   statut: "EN_ATTENTE", date: "07 Jan 2025", client: "Khaled Trabelsi",    priorite: "Critique" },
  { id: 4, ref: "REC-2025-004", compteur: "STG-6543210", type: "Problème de compteur",  region: "Bizerte",  statut: "SOUMIS",     date: "06 Jan 2025", client: "Amira Belhaj",       priorite: "Normale" },
  { id: 5, ref: "REC-2025-005", compteur: "STG-9871234", type: "Coupure de gaz",        region: "Nabeul",   statut: "EN_COURS",   date: "06 Jan 2025", client: "Youssef Mansouri",   priorite: "Urgente" },
  { id: 6, ref: "REC-2025-006", compteur: "STG-3345678", type: "Nouvelle connexion",    region: "Tunis",    statut: "RESOLU",     date: "05 Jan 2025", client: "Fatma Chaabane",     priorite: "Normale" },
  { id: 7, ref: "REC-2025-007", compteur: "STG-7712309", type: "Facture incorrecte",    region: "Sfax",     statut: "EN_COURS",   date: "05 Jan 2025", client: "Rim Bouazizi",       priorite: "Normale" },
  { id: 8, ref: "REC-2025-008", compteur: "STG-4490012", type: "Coupure d'électricité", region: "Gabès",    statut: "EN_ATTENTE", date: "04 Jan 2025", client: "Nabil Ferchichi",    priorite: "Urgente" },
  { id: 9, ref: "REC-2025-009", compteur: "STG-8823451", type: "Problème de compteur",  region: "Ariana",   statut: "SOUMIS",     date: "04 Jan 2025", client: "Ines Dridi",         priorite: "Normale" },
  { id: 10,ref: "REC-2025-010", compteur: "STG-5561230", type: "Fuite de gaz",          region: "Tunis",    statut: "RESOLU",     date: "03 Jan 2025", client: "Tarek Ben Salah",    priorite: "Critique" },
]

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const STATUT_STYLE: Record<string, { label: string; bg: string; color: string }> = {
  EN_COURS:   { label: "En cours",   bg: "#FEF3C7", color: "#92400E" },
  RESOLU:     { label: "Résolu",     bg: "#D1FAE5", color: "#065F46" },
  EN_ATTENTE: { label: "En attente", bg: "#DBEAFE", color: "#1E40AF" },
  SOUMIS:     { label: "Soumis",     bg: "#F3F4F6", color: "#374151" },
  CRITIQUE:   { label: "Critique",   bg: "#FEE2E2", color: "#991B1B" },
}

const PRIORITE_STYLE: Record<string, { bg: string; color: string }> = {
  Normale:   { bg: "#F3F4F6", color: "#374151" },
  Urgente:   { bg: "#FEF3C7", color: "#92400E" },
  Critique:  { bg: "#FEE2E2", color: "#991B1B" },
}

function Badge({ value, map }: { value: string; map: Record<string, { label?: string; bg: string; color: string }> }) {
  const s = map[value] || { bg: "#F3F4F6", color: "#374151" }
  return (
    <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: s.bg, color: s.color }}>
      {(s as any).label || value}
    </span>
  )
}

// ─── KPI CARD ─────────────────────────────────────────────────────────────────

function KpiCard({ title, value, sub, icon, accent }: { title: string; value: number; sub: string; icon: string; accent: string }) {
  return (
    <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E5E7EB", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div>
        <div style={{ fontSize: 13, color: "#6B7280", fontWeight: 500, marginBottom: 6 }}>{title}</div>
        <div style={{ fontSize: 32, fontWeight: 700, color: "#111827", lineHeight: 1 }}>{value.toLocaleString()}</div>
        <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 6 }}>{sub}</div>
      </div>
      <div style={{ width: 44, height: 44, borderRadius: 10, background: accent + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
        {icon}
      </div>
    </div>
  )
}

// ─── MODAL DÉTAIL ─────────────────────────────────────────────────────────────

function DetailModal({ rec, onClose }: { rec: typeof MOCK_RECLAMATIONS[0]; onClose: () => void }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 14, width: 520, padding: 28, boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}
        onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 4 }}>{rec.ref}</div>
            <div style={{ fontSize: 17, fontWeight: 600 }}>{rec.type}</div>
          </div>
          <button onClick={onClose} style={{ border: "none", background: "none", fontSize: 20, color: "#9CA3AF", cursor: "pointer" }}>✕</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px", marginBottom: 20 }}>
          {[
            ["Client",    rec.client],
            ["Compteur",  rec.compteur],
            ["Région",    rec.region],
            ["Date",      rec.date],
            ["Priorité",  rec.priorite],
            ["Statut",    rec.statut],
          ].map(([label, val]) => (
            <div key={label}>
              <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 3 }}>{label}</div>
              {label === "Statut" ? <Badge value={val} map={STATUT_STYLE} /> :
               label === "Priorité" ? <Badge value={val} map={PRIORITE_STYLE} /> :
               <div style={{ fontSize: 14, color: "#111827", fontWeight: 500 }}>{val}</div>}
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Historique</div>
          {[
            { dot: "#22c55e", title: "Réclamation reçue",       date: rec.date + ", 09:15" },
            { dot: "#1a56a0", title: "Assignée à un technicien",date: rec.date + ", 10:30" },
            { dot: "#f59e0b", title: "Intervention planifiée",  date: rec.date + ", 14:00" },
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 10, paddingBottom: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: t.dot, marginTop: 4, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{t.title}</div>
                <div style={{ fontSize: 12, color: "#9CA3AF" }}>{t.date}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <select style={{ flex: 1, padding: "8px 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 13 }}>
            <option>Changer le statut...</option>
            <option>EN_COURS</option>
            <option>EN_ATTENTE</option>
            <option>RESOLU</option>
          </select>
          <button style={{ padding: "8px 16px", background: "#1a56a0", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            Mettre à jour
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── MAIN DASHBOARD ───────────────────────────────────────────────────────────

export default function STEGDashboard() {
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterPriorite, setFilterPriorite] = useState("all")
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<typeof MOCK_RECLAMATIONS[0] | null>(null)
  const [activeChart, setActiveChart] = useState<"bar" | "line" | "pie">("bar")

  const filtered = MOCK_RECLAMATIONS.filter(r => {
    const matchStatus   = filterStatus   === "all" || r.statut   === filterStatus
    const matchPriorite = filterPriorite === "all" || r.priorite === filterPriorite
    const matchSearch   = search === "" ||
      r.ref.toLowerCase().includes(search.toLowerCase()) ||
      r.client.toLowerCase().includes(search.toLowerCase()) ||
      r.compteur.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchPriorite && matchSearch
  })

  return (
    <div style={{ minHeight: "100vh", background: "#F3F4F6", fontFamily: "'Segoe UI', sans-serif" }}>

      {/* TOP BAR */}
      <div style={{ background: "#1a56a0", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "rgba(255,255,255,0.2)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 }}>ST</div>
          <span style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>STEG — Gestion des réclamations</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>Agent: Karim Sellami</span>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 600, fontSize: 13 }}>KS</div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 20px" }}>

        {/* PAGE TITLE */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Dashboard</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Janvier 2025 · Région Tunis</div>
        </div>

        {/* KPI GRID */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
          <KpiCard title="Total réclamations" value={MOCK_STATS.total}    sub="Ce mois-ci"         icon="📋" accent="#1a56a0" />
          <KpiCard title="En cours"           value={MOCK_STATS.enCours}  sub="Traitement actif"   icon="⏳" accent="#f59e0b" />
          <KpiCard title="Résolues"           value={MOCK_STATS.resolues} sub="Taux: 61.4%"        icon="✅" accent="#22c55e" />
          <KpiCard title="En attente"         value={MOCK_STATS.enAttente}sub="Nécessitent action" icon="⚠️" accent="#ef4444" />
        </div>

        {/* CHARTS */}
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E5E7EB", padding: 24, marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#111827" }}>Analyse des réclamations</div>
            <div style={{ display: "flex", gap: 8 }}>
              {([["bar","Par type"],["line","Tendance"],["pie","Régions"]] as const).map(([k, label]) => (
                <button key={k} onClick={() => setActiveChart(k)}
                  style={{ padding: "6px 14px", borderRadius: 8, border: "1px solid #D1D5DB", fontSize: 13, cursor: "pointer",
                    background: activeChart === k ? "#1a56a0" : "transparent",
                    color: activeChart === k ? "#fff" : "#6B7280", fontWeight: activeChart === k ? 600 : 400 }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {activeChart === "bar" && (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={MOCK_BY_TYPE} margin={{ bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="type" style={{ fontSize: 12 }} />
                <YAxis style={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13 }} />
                <Bar dataKey="count" fill="#1a56a0" radius={[6, 6, 0, 0]} name="Réclamations" />
              </BarChart>
            </ResponsiveContainer>
          )}

          {activeChart === "line" && (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={MOCK_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="date" style={{ fontSize: 12 }} />
                <YAxis style={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13 }} />
                <Line type="monotone" dataKey="count" stroke="#1a56a0" strokeWidth={2} dot={{ fill: "#1a56a0", r: 4 }} name="Réclamations" />
              </LineChart>
            </ResponsiveContainer>
          )}

          {activeChart === "pie" && (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={MOCK_BY_REGION} cx="50%" cy="50%" outerRadius={110}
                  dataKey="count" nameKey="region"
                  label={({ region, percent }) => `${region} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}>
                  {MOCK_BY_REGION.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13 }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* TABLE */}
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E5E7EB", padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#111827" }}>
              Réclamations récentes
              <span style={{ marginLeft: 8, background: "#EFF6FF", color: "#1a56a0", borderRadius: 20, padding: "2px 10px", fontSize: 12, fontWeight: 600 }}>
                {filtered.length}
              </span>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Rechercher..."
                style={{ padding: "7px 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 13, width: 180 }} />
              <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
                style={{ padding: "7px 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 13, background: "#fff" }}>
                <option value="all">Tous statuts</option>
                <option value="SOUMIS">Soumis</option>
                <option value="EN_COURS">En cours</option>
                <option value="EN_ATTENTE">En attente</option>
                <option value="RESOLU">Résolu</option>
              </select>
              <select value={filterPriorite} onChange={e => setFilterPriorite(e.target.value)}
                style={{ padding: "7px 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 13, background: "#fff" }}>
                <option value="all">Toutes priorités</option>
                <option value="Normale">Normale</option>
                <option value="Urgente">Urgente</option>
                <option value="Critique">Critique</option>
              </select>
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #E5E7EB" }}>
                  {["Référence","Client","Compteur","Type","Région","Priorité","Statut","Date","Action"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: "#6B7280", fontWeight: 600, fontSize: 12, whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={9} style={{ textAlign: "center", padding: "40px 0", color: "#9CA3AF" }}>Aucune réclamation trouvée</td></tr>
                ) : filtered.map(r => (
                  <tr key={r.id} style={{ borderBottom: "1px solid #F9FAFB", cursor: "pointer" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#F9FAFB")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                    <td style={{ padding: "11px 12px", fontWeight: 600, color: "#1a56a0" }}>{r.ref}</td>
                    <td style={{ padding: "11px 12px", color: "#374151" }}>{r.client}</td>
                    <td style={{ padding: "11px 12px", color: "#6B7280" }}>{r.compteur}</td>
                    <td style={{ padding: "11px 12px", color: "#374151" }}>{r.type}</td>
                    <td style={{ padding: "11px 12px", color: "#6B7280" }}>{r.region}</td>
                    <td style={{ padding: "11px 12px" }}><Badge value={r.priorite} map={PRIORITE_STYLE} /></td>
                    <td style={{ padding: "11px 12px" }}><Badge value={r.statut} map={STATUT_STYLE} /></td>
                    <td style={{ padding: "11px 12px", color: "#9CA3AF", whiteSpace: "nowrap" }}>{r.date}</td>
                    <td style={{ padding: "11px 12px" }}>
                      <button onClick={() => setSelected(r)}
                        style={{ padding: "5px 12px", border: "1px solid #BFDBFE", borderRadius: 6, background: "#EFF6FF", color: "#1a56a0", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                        Voir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* DETAIL MODAL */}
      {selected && <DetailModal rec={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}