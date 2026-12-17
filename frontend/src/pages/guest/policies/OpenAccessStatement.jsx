import React from 'react'
import StatementPage from '../../../components/policies/StatementPage'

export default function OpenAccessStatement() {
  return <StatementPage title="Open Access Statement">
    <p><strong>Sample policy for the Agrima demo.</strong> Readers can browse issues, read abstracts and download sample articles without creating an account or paying a subscription fee. Open the <a className="underline" href="#archives">Archives</a> to explore an issue or <a className="underline" href="#search">Search</a> to find a specific article.</p>
    <p>To share a paper with a colleague or student, send a link to the article and include its title, authors and publication year. Before distributing copies or translating a paper, check the terms of the licence attached to that article.</p>
    <p>For example, a teacher adapting a figure for a field guide should check the credit line as well as the article licence. The <a className="underline" href="#copyright-statement">Copyright Statement</a> illustrates how to credit an adapted figure. The badge below is a placeholder and grants no permissions.</p>
  </StatementPage>
}
