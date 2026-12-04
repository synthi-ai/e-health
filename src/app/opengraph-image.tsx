import { ImageResponse } from 'next/og'

export const alt = 'NHDB — National Health Digital Backbone'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F6F7F5',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: '#0B7A66',
            }}
          />
          <div style={{ fontSize: 40, fontWeight: 700, color: '#0B7A66', letterSpacing: -1 }}>
            NHDB
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 72, fontWeight: 700, color: '#141514', lineHeight: 1.05, letterSpacing: -2 }}>
            <span>National Health</span>
            <span>Digital Backbone</span>
          </div>
          <div style={{ fontSize: 30, color: '#4b4f4b', maxWidth: 900 }}>
            Un dossier de santé. Pour tout un pays.
          </div>
        </div>

        <div style={{ fontSize: 24, color: '#6b706b' }}>
          Édité par SYNTHI-AI · Hyperledger Fabric · HL7 FHIR
        </div>
      </div>
    ),
    { ...size },
  )
}
