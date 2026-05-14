import { readFileSync, writeFileSync } from 'fs'

const content = readFileSync('src/lib/appkit.ts', 'utf8')
if (!content.includes('import { InformalMessenger }')) {
  let newContent = content.replace(
    'import { DefaultSIWX, SIWXSession } from "@reown/appkit-siwx"',
    'import { DefaultSIWX, SIWXSession, InformalMessenger } from "@reown/appkit-siwx"'
  )
  
  newContent = newContent.replace(
    'class CustomSIWX extends DefaultSIWX {',
    `class CustomSIWX extends DefaultSIWX {
  constructor(params?: any) {
    const domain = typeof window !== 'undefined' ? window.location.host : new URL(env.appUrl).host
    const uri = typeof window !== 'undefined' ? window.location.origin : env.appUrl
    
    super({
      ...params,
      messenger: new InformalMessenger({
        domain,
        uri,
        getNonce: async () => {
          return Math.round(Math.random() * 100000000).toString().padStart(8, '0')
        }
      })
    })
  }`
  )
  writeFileSync('src/lib/appkit.ts', newContent)
}
