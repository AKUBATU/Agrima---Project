import React from 'react'

export function TemplateDownload({ compact = false }) {
  return <a download href={import.meta.env.BASE_URL + 'Agrima-Manuscript-Template.docx'}
    className={compact ? 'hover:underline' : 'action dark rounded-lg min-h-14 px-4 py-3 justify-self-start text-center text-sm'}>
    {compact ? 'Manuscript Template' : 'Download Manuscript Template'}
  </a>
}
