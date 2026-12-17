import React from 'react'
import StatementPage from '../../../components/policies/StatementPage'

export default function CopyrightStatement() {
  return <StatementPage title="Copyright Statement">
    <p><strong>Sample statement for the Agrima demo.</strong> In this example, authors retain copyright in their original work. They give Agrima permission to publish and archive the article. The article identifies its authors, publication year and any material credited to other contributors.</p>
    <p>A published article would display its licence below this statement. Readers could follow the licence link to check whether they may share, translate or adapt the work and under what conditions. The badge shown here is a placeholder and grants no permissions.</p>
    <p>For example, a reader adapting a chart for a field guide would check the chart’s credit line and the article’s licence. If the licence permits that use, the reader would credit the authors, link to the source and describe any changes to the chart.</p>
  </StatementPage>
}
