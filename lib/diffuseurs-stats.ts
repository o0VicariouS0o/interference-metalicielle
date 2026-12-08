import { supabase } from '@/lib/supabase';

type Emission = { id: string; duree: string | null };
type Morceau = { id: number; emission_id: string; artiste_id: number | null; album_id: number | null; titre: string };
type Artiste = { id: number; pays_id: number | null };

async function allRows<T>(table: string, columns: string): Promise<T[]> {
  const rows: T[] = [];
  const size = 500;
  for (let offset = 0; ; offset += size) {
    const { data, error } = await supabase.from(table).select(columns).order('id').range(offset, offset + size - 1);
    if (error) throw new Error(`${table}: ${error.message}`);
    rows.push(...((data ?? []) as unknown as T[]));
    if (!data || data.length < size) return rows;
  }
}

function seconds(value: string | null): number | null {
  const match = value?.trim().match(/^(\d+):(\d{2}):(\d{2})(?:\.\d+)?$/);
  if (!match) return null;
  const [, h, m, s] = match.map(Number);
  return m < 60 && s < 60 ? h * 3600 + m * 60 + s : null;
}

export async function loadDiffuseursStats() {
  const [emissions, morceaux, artistes] = await Promise.all([
    allRows<Emission>('emissions', 'id,duree'),
    allRows<Morceau>('morceaux', 'id,emission_id,artiste_id,album_id,titre'),
    allRows<Artiste>('artistes', 'id,pays_id'),
  ]);
  const ids = new Set(emissions.map(e => e.id));
  const tracks = morceaux.filter(m => ids.has(m.emission_id));
  const artistIds = new Set(tracks.flatMap(m => m.artiste_id === null ? [] : [m.artiste_id]));
  const durations = emissions.map(e => seconds(e.duree));
  return {
    emissions: emissions.length,
    heures: durations.every(d => d !== null) ? Math.floor(durations.reduce<number>((sum, d) => sum + (d ?? 0), 0) / 3600) : null,
    artistes: artistIds.size,
    pays: new Set(artistes.filter(a => artistIds.has(a.id) && a.pays_id !== null).map(a => a.pays_id)).size,
    titres: new Set(tracks.filter(m => m.artiste_id !== null && m.titre.trim()).map(m => JSON.stringify([m.artiste_id, m.titre.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('fr')]))).size,
    albums: new Set(tracks.flatMap(m => m.album_id === null ? [] : [m.album_id])).size,
  };
}
