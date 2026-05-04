import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Btn from '../components/Btn';
import BackLink from '../components/BackLink';
import FieldLabel from '../components/FieldLabel';
import TextInput from '../components/TextInput';
import ChipGroup from '../components/ChipGroup';
import {
  BLUE, ORANGE, INK, INK_2, INK_3,
  HAIR, BG,
} from '../lib/theme';

export default function NewContactPage({ onNav }: { onNav: (k: string) => void }) {
  const [mode, setMode] = useState('cbu');
  const [tag, setTag] = useState('Amigos');
  const [fav, setFav] = useState(false);

  return (
    <>
      <BackLink onNav={onNav} to="transfers" label="Volver a transferencias" />
      <PageHeader title="Añadir contacto" subtitle="Guardá un destinatario para enviar dinero con un clic."
        actions={<><Btn onClick={() => onNav('transfers')}>Cancelar</Btn><Btn primary>Guardar contacto</Btn></>} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20 }}>
        <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 28 }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 20, background: BG, padding: 4, borderRadius: 12, width: 'fit-content' }}>
            {[
              { k: 'cbu', l: 'Por CBU / CVU' },
              { k: 'phone', l: 'Por teléfono' },
              { k: 'email', l: 'Por email' },
              { k: 'qr', l: 'Escanear QR' },
            ].map(t => (
              <div key={t.k} onClick={() => setMode(t.k)} style={{
                padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                background: mode === t.k ? '#fff' : 'transparent',
                color: mode === t.k ? INK : INK_3,
                boxShadow: mode === t.k ? '0 1px 2px rgba(0,0,0,0.04)' : 'none',
              }}>{t.l}</div>
            ))}
          </div>

          <div style={{ display: 'grid', gap: 18 }}>
            <div>
              <FieldLabel>Nombre completo</FieldLabel>
              <TextInput placeholder="Nombre y apellido" />
            </div>
            <div>
              <FieldLabel>Alias (opcional)</FieldLabel>
              <TextInput placeholder="Cómo querés verlo en tu lista" />
            </div>

            {mode === 'cbu' && (
              <>
                <div>
                  <FieldLabel>CBU / CVU / Alias</FieldLabel>
                  <TextInput placeholder="0000000000000000000000" mono />
                </div>
                <div>
                  <FieldLabel>BIC / SWIFT (opcional)</FieldLabel>
                  <TextInput placeholder="Opcional · solo internacional" mono />
                </div>
              </>
            )}
            {mode === 'phone' && (
              <div>
                <FieldLabel>Teléfono móvil</FieldLabel>
                <TextInput placeholder="+54 11 0000 0000" />
                <div style={{ fontSize: 11, color: INK_3, marginTop: 6 }}>Usaremos transferencia inmediata si está disponible.</div>
              </div>
            )}
            {mode === 'email' && (
              <div>
                <FieldLabel>Email</FieldLabel>
                <TextInput placeholder="correo@ejemplo.com" />
                <div style={{ fontSize: 11, color: INK_3, marginTop: 6 }}>Le enviaremos un enlace para compartir sus datos bancarios.</div>
              </div>
            )}
            {mode === 'qr' && (
              <div style={{ padding: 30, borderRadius: 16, border: `1.5px dashed ${HAIR}`, background: BG, textAlign: 'center' }}>
                <div style={{ width: 140, height: 140, borderRadius: 12, background: '#fff', border: `1px solid ${HAIR}`, margin: '0 auto 14px', display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gridTemplateRows: 'repeat(8, 1fr)', gap: 2, padding: 10 }}>
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div key={i} style={{ background: i % 3 === 0 ? INK : 'transparent', borderRadius: 1 }} />
                  ))}
                </div>
                <div style={{ fontSize: 13, color: INK_2, fontWeight: 600 }}>Apuntá con la cámara al código</div>
                <div style={{ fontSize: 11, color: INK_3, marginTop: 4 }}>El contacto compartirá sus datos automáticamente.</div>
              </div>
            )}

            <div>
              <FieldLabel>Etiqueta</FieldLabel>
              <ChipGroup value={tag} onChange={setTag} options={['Familia', 'Amigos', 'Trabajo', 'Servicios', 'Otros']} />
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: INK_2, cursor: 'pointer' }}>
              <input type="checkbox" checked={fav} onChange={(e) => setFav(e.target.checked)} style={{ accentColor: ORANGE, width: 16, height: 16 }} />
              Marcar como favorito
            </label>
          </div>
        </div>

        <div>
          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 20, position: 'sticky', top: 0 }}>
            <FieldLabel>Vista previa</FieldLabel>
            <div style={{ padding: 16, borderRadius: 14, border: `1px solid ${HAIR}`, background: '#fff', position: 'relative' }}>
              {fav && (
                <div style={{ position: 'absolute', top: 10, right: 10 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 3l2.8 6 6.2.6-4.7 4.3 1.4 6.1L12 17l-5.7 3 1.4-6.1L3 9.6 9.2 9z" fill={ORANGE} /></svg>
                </div>
              )}
              <div style={{ width: 48, height: 48, borderRadius: 24, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>
                ??
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: INK }}>Nuevo contacto</div>
              <div style={{ fontSize: 11, color: INK_3, fontFamily: '"SF Mono", Menlo, monospace', marginTop: 2 }}>Sin datos aún</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                <div style={{ padding: '3px 8px', borderRadius: 6, background: BG, fontSize: 10, color: INK_2, fontWeight: 600 }}>{tag}</div>
                <div style={{ padding: '4px 10px', borderRadius: 8, background: BLUE, color: '#fff', fontSize: 11, fontWeight: 600 }}>Enviar</div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: INK_3, marginTop: 12, lineHeight: 1.5 }}>
              Podrás editar este contacto en cualquier momento desde la pantalla de Transferencias.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
